// Node 24+. Run behind the authenticated gateway, on loopback only.
// GAME_URL, CENACA_GAME_ID, CENACA_GAME_KEY and CENACA_ORDERS_DB (absolute path on persistent private storage).
import http from "node:http";
import path from "node:path";
import {randomUUID} from "node:crypto";
import {DatabaseSync} from "node:sqlite";
import {createCenaca} from "./sdk.mjs";

const origin=new URL(process.env.GAME_URL).origin;
const game=process.env.CENACA_GAME_ID;
const api=createCenaca({gameId:game,serverKey:process.env.CENACA_GAME_KEY,platform:process.env.CENACA_PLATFORM});
if(!path.isAbsolute(process.env.CENACA_ORDERS_DB||""))throw Error("Set CENACA_ORDERS_DB to an absolute, private, persistent file path");
const db=new DatabaseSync(process.env.CENACA_ORDERS_DB);
db.exec(`
 PRAGMA journal_mode=WAL;
 PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS purchases(
  ref TEXT PRIMARY KEY, game TEXT NOT NULL, cid TEXT NOT NULL, sku TEXT NOT NULL,
  item TEXT NOT NULL, units TEXT NOT NULL, platform_id TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'open', test INTEGER, checked INTEGER NOT NULL DEFAULT 0);
 CREATE UNIQUE INDEX IF NOT EXISTS open_purchase ON purchases(game,cid,sku) WHERE status='open';
 CREATE TABLE IF NOT EXISTS owned_items(
  game TEXT NOT NULL, cid TEXT NOT NULL, sku TEXT NOT NULL, order_id TEXT NOT NULL UNIQUE,
  PRIMARY KEY(game,cid,sku));
`);
const sku="map-pack",item="Map pack",units="1500000";
const findOwned=cid=>db.prepare("SELECT 1 FROM owned_items WHERE game=? AND cid=? AND sku=?").get(game,cid,sku);
const getRef=ref=>db.prepare("SELECT * FROM purchases WHERE ref=?").get(ref);
const fail=(status,message)=>Object.assign(Error(message),{status});
function reconcile(purchase,receipt){
 const test=Number(receipt.test_mode);
 if(typeof receipt.test_mode!=="boolean"||!/^ord_[a-f0-9]{40}$/.test(receipt.id)||receipt.game!==purchase.game||
    receipt.buyer_cid!==purchase.cid||receipt.order_ref!==purchase.ref||receipt.item!==purchase.item||
    receipt.amount_micros!==purchase.units||receipt.currency!=="USD"||receipt.purpose!=="item"||
    !["pending","processing","paid","expired","cancelled"].includes(receipt.status))throw fail(409,"Receipt mismatch");
 db.exec("BEGIN IMMEDIATE");
 try{
  const latest=getRef(purchase.ref);
  if((latest.platform_id&&latest.platform_id!==receipt.id)||(latest.test!==null&&latest.test!==test))throw fail(409,"Receipt identity changed");
  if(latest.status==="open"){
   const terminal=["paid","expired","cancelled"].includes(receipt.status);
   db.prepare("UPDATE purchases SET platform_id=?,test=?,status=?,checked=? WHERE ref=?").run(receipt.id,test,terminal?receipt.status:"open",Date.now(),purchase.ref);
   // This table IS the inventory for the sample's permanent map unlock.
   if(receipt.status==="paid"&&!receipt.test_mode)db.prepare("INSERT INTO owned_items VALUES(?,?,?,?)").run(game,purchase.cid,purchase.sku,receipt.id);
  }
  db.exec("COMMIT");
 }catch(e){db.exec("ROLLBACK");throw e;}
 const saved=getRef(purchase.ref);
 return {status:saved.status==="open"?receipt.status:saved.status,test_mode:receipt.test_mode,owned:!!findOwned(purchase.cid)};
}
// Reconcile even when the purchaser has closed the browser. Rotate through open orders.
let reconciling=false;
async function reconcileOpen(){
 if(reconciling)return;
 reconciling=true;
 try{
  for(const purchase of db.prepare("SELECT * FROM purchases WHERE game=? AND status='open' AND platform_id IS NOT NULL ORDER BY checked LIMIT 10").all(game)){
   db.prepare("UPDATE purchases SET checked=? WHERE ref=?").run(Date.now(),purchase.ref);
   try{reconcile(purchase,await api.getOrder(purchase.platform_id));}
   catch(e){console.error("Receipt check deferred",purchase.ref,e.status||503);}
  }
 }finally{reconciling=false;}
}
setInterval(()=>void reconcileOpen().catch(()=>console.error("Order store unavailable")),30000).unref();
http.createServer(async(req,res)=>{
 const json=(status,value)=>{res.writeHead(status,{"Content-Type":"application/json","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});res.end(JSON.stringify(value));};
 try{
  const token=req.headers["x-cenaca-session"];
  if(typeof token!=="string")return json(401,{error:"Enter through the authenticated game gateway"});
  const access=await api.verifyAccess(token);
  if(access.allowed!==true||access.game!==game||!access.player?.cid)return json(403,{error:"Game access unavailable"});
  const cid=access.player.cid,route=new URL(req.url,origin).pathname;
  if(req.method==="GET"&&route==="/player")return json(200,{player:access.player,owns_map_pack:!!findOwned(cid)});
  if(req.method!=="POST"||req.headers.origin!==origin)return json(403,{error:"Same-origin POST required"});
  const chunks=[];let size=0;
  for await(const chunk of req){size+=chunk.length;if(size>8192)return json(413,{error:"Body too large"});chunks.push(chunk);}
  let input;try{input=JSON.parse(Buffer.concat(chunks).toString("utf8")||"{}");}catch{return json(400,{error:"Invalid JSON"});}
  if(route==="/shop/status"){
   const purchase=db.prepare("SELECT * FROM purchases WHERE game=? AND cid=? AND sku=? ORDER BY rowid DESC LIMIT 1").get(game,cid,sku);
   if(!purchase)return json(404,{error:"No order for this player"});
   if(!purchase.platform_id)return json(200,{status:"awaiting_order",owned:false});
   return json(200,reconcile(purchase,await api.getOrder(purchase.platform_id)));
  }
  if(route!=="/shop/checkout")return json(404,{error:"Not found"});
  if(input?.sku!==sku)return json(400,{error:"Unknown SKU"});
  if(findOwned(cid))return json(200,{status:"paid",owned:true});
  // Persist the merchant reference before the network call. Retrying reuses it.
  db.prepare("INSERT OR IGNORE INTO purchases(ref,game,cid,sku,item,units) SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM owned_items WHERE game=? AND cid=? AND sku=?)").run(randomUUID(),game,cid,sku,item,units,game,cid,sku);
  const purchase=db.prepare("SELECT * FROM purchases WHERE game=? AND cid=? AND sku=? AND status='open'").get(game,cid,sku);
  if(!purchase&&findOwned(cid))return json(200,{status:"paid",owned:true});
  const order=await api.createOrder({playerSession:token,orderRef:purchase.ref,item:purchase.item,amount:"1.50"});
  const state=reconcile(purchase,order);
  return json(200,{...state,...(state.status==="pending"?{checkout_url:order.checkout_url}:{})});
 }catch(e){return json(e.status||503,{error:"Could not complete request. Check the session and existing order before retrying."});}
}).listen(Number(process.env.PORT||3020),"127.0.0.1");
