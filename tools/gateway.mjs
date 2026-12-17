// Run beside the game backend, behind the supplied Nginx auth_request configuration.
// Node 24+. Required: GAME_URL (exact registered entry URL), CENACA_GAME_ID, CENACA_GAME_KEY.
// Never expose this loopback service or the game's backend port to the public network.
import http from "node:http";
import {randomBytes,createHash} from "node:crypto";
const entry=new URL(process.env.GAME_URL||process.env.GAME_ORIGIN).href;
const origin=new URL(entry).origin,platform=new URL(process.env.CENACA_PLATFORM||"https://game.cenaca.com").origin;
const game=process.env.CENACA_GAME_ID,key=process.env.CENACA_GAME_KEY;
if(!game||!key||(!origin.startsWith("https:")&&process.env.NODE_ENV!=="test"))throw Error("Set the game ID, server key and HTTPS game origin");
const secure=origin.startsWith("https:"),prefix=secure?"__Host-":"";
const cookie=(name,value,age)=>prefix+name+"="+value+"; Path=/; HttpOnly; SameSite=Lax; Max-Age="+age+(secure?"; Secure":"");
const read=(req,name)=>(req.headers.cookie||"").split(";").map(s=>s.trim()).find(s=>s.startsWith(prefix+name+"="))?.slice((prefix+name+"=").length)||"";
async function call(route,body){
 const r=await fetch(platform+"/developer/v1/access/"+route,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},body:JSON.stringify(body),redirect:"error",signal:AbortSignal.timeout(6000)});
 if(!r.ok)throw Object.assign(Error("Access denied"),{status:[401,402,403,409].includes(r.status)?401:503});
 return r.json();
}
http.createServer(async(req,res)=>{
 res.setHeader("Cache-Control","no-store");res.setHeader("Referrer-Policy","no-referrer");res.setHeader("X-Content-Type-Options","nosniff");
 const url=new URL(req.url,origin),send=status=>{res.writeHead(status);res.end();};
 try{
  if(req.method!=="GET"&&req.method!=="HEAD")return send(405);
  if(url.pathname==="/__cenaca/start"){
   const state=randomBytes(24).toString("base64url"),verifier=randomBytes(32).toString("base64url");
   const target=platform+"/authorize?"+new URLSearchParams({game,state,challenge:createHash("sha256").update(verifier).digest("base64url")});
   res.writeHead(302,{Location:target,"Set-Cookie":cookie("cenaca_pending",state+"."+verifier,120)});return res.end();
  }
  if(url.pathname==="/__cenaca/callback"){
   const [state,verifier]=read(req,"cenaca_pending").split(".");
   if(!state||state!==url.searchParams.get("state")||!verifier)return send(401);
   const result=await call("exchange",{code:url.searchParams.get("code"),verifier});
   if(typeof result?.access_token!=="string"||!/^[a-f0-9]{64}$/.test(result.access_token)||!Number.isSafeInteger(result.expires_in)||result.expires_in<=0)return send(503);
   res.writeHead(303,{Location:entry,"Set-Cookie":[cookie("cenaca_access",result.access_token,result.expires_in),cookie("cenaca_pending","",0)]});return res.end();
  }
  if(url.pathname==="/verify"){
   const token=read(req,"cenaca_access");if(!/^[a-f0-9]{64}$/.test(token))return send(401);
   const result=await call("verify",{access_token:token});
   if(result?.allowed!==true||result.game!==game||typeof result.player?.cid!=="string"||!/^C[A-Z0-9]{9}$/.test(result.player.cid))return send(403);
   res.writeHead(204,{"X-Cenaca-CID":result.player.cid,"X-Cenaca-Session":token});return res.end();
  }
  return send(404);
 }catch(e){return send(e.status||503);}
}).listen(Number(process.env.PORT||3021),"127.0.0.1");
