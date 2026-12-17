// Node 20+; for the creator's trusted local/CI environment, never browser code.
// No wallet access, automatic approval, key rotation or real-money test payments.
import {readFile,stat} from "node:fs/promises";
import {createServer} from "node:http";
import {createHash,randomBytes} from "node:crypto";

export function createPublisher({platform="https://game.cenaca.com",authorization=""}={}){
 const url=new URL(platform);
 if(url.protocol!=="https:"&&!(url.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(url.hostname)))throw Error("Use HTTPS for Cenaca; HTTP is only allowed for loopback tests");
 const origin=url.origin,version="2025-11-25";let sequence=0,token=authorization;
 const headers=()=>({"Content-Type":"application/json",Accept:"application/json, text/event-stream","MCP-Protocol-Version":version,...(token?{Authorization:"Bearer "+token}:{})});
 const problem=(message,extra={})=>Object.assign(new Error(message),extra);
 async function rpc(method,params={},notification=false){
  const id=++sequence;
  const r=await fetch(origin+"/developer/mcp",{method:"POST",headers:headers(),body:JSON.stringify({jsonrpc:"2.0",...(notification?{}:{id}),method,params}),redirect:"error",signal:AbortSignal.timeout(30000)});
  if(notification&&r.status===202)return;
  const data=await r.json().catch(()=>null);
  if(!r.ok)throw problem(data?.error||"Cenaca HTTP request failed",{status:r.status});
  if(data?.error)throw problem(data.error.message,{code:data.error.code});
  if(data?.id!==id||!data.result)throw problem("Invalid MCP response");
  return data.result;
 }
 async function call(name,args={}){
  const r=await rpc("tools/call",{name,arguments:args});
  if(r.isError)throw problem(r.structuredContent?.error?.message||r.content?.[0]?.text||"Cenaca tool failed",{status:r.structuredContent?.error?.status});
  if(r.structuredContent)return r.structuredContent;
  const text=r.content?.find(c=>c.type==="text")?.text;
  if(name==="get_integration_guide")return text;
  return JSON.parse(text);
 }
 return Object.freeze({
  async initialize(){const result=await rpc("initialize",{protocolVersion:version,capabilities:{},clientInfo:{name:"cenaca-publisher-example",version:"1.0.0"}});await rpc("notifications/initialized",{},true);return result;},
  tools:()=>rpc("tools/list"),
  guide:(section,language)=>call("get_integration_guide",{...(section?{section}:{}),...(language?{language}:{})}),
  setAuthorization(value){if(!/^cat_[a-f0-9]{64}$/.test(value))throw Error("Expected a creator cat_ token");token=value;},
  begin:input=>call("begin_creator_authorization",input),
  finish:(device_code,browser_receipt)=>call("finish_creator_authorization",{device_code,...(browser_receipt?{browser_receipt}:{})}),
  async waitForAuthorization(grant,{open,signal}={}){
   const task=new URL(grant.verification_url);
   if(task.origin!==origin||!open)throw Error("Open the returned task URL in the creator's browser on this computer");
   const receipt=await localBrowserReceipt(task,open,Math.min(grant.expires_in,600)*1000,signal);
   const result=await call("finish_creator_authorization",{device_code:grant.device_code,browser_receipt:receipt});
   if(result.status!=="approved")throw Error("Browser publishing session is unavailable");
   token=result.access_token;return result;
  },
  prepareDomainRegistration:()=>call("prepare_domain_registration"),
  registerDomain:(confirmation={})=>call("register_game_domain",confirmation),
  preparePublication:input=>call("prepare_game_publication",input),
  prepareSitesBinding:input=>call("prepare_sites_binding",input),
  bindDomain:(input={})=>call("bind_game_domain",input),
  selectDomain:()=>call("select_game_domain"),
  domainStatus:()=>call("get_game_domain_status"),
  context:()=>call("get_publishing_context"),
  status:()=>call("get_integration_status"),
  issueServerKey:({rotate=false}={})=>call("issue_game_server_key",{rotate}),
  async uploadMedia(kind,file){
   if(!["logo","cover","promotion"].includes(kind))throw Error("Use logo, cover or promotion");
   const limit=kind==="logo"?512*1024:1024*1024,s=await stat(file);
   if(!s.isFile()||s.size===0||s.size>limit)throw Error("Resize/compress this image to the documented limit before uploading");
   const bytes=await readFile(file);
   if(bytes.length>limit)throw Error("Image changed during upload preparation");
   return call("upload_game_media",{kind,data:bytes.toString("base64")});
  },
  async uploadVideo(file){
   const max=64*1024*1024,chunk=512*1024,s=await stat(file);
   if(!s.isFile()||!s.size||s.size>max)throw Error("Choose one MP4 up to 64 MiB.");
   const bytes=await readFile(file);if(bytes.length!==s.size)throw Error("Video changed during upload.");
   const sha256=createHash("sha256").update(bytes).digest("hex");
   for(let offset=0;offset<bytes.length;){
    const result=await call("upload_game_video_chunk",{sha256,total:bytes.length,offset,data:bytes.subarray(offset,offset+chunk).toString("base64")});
    if(result.ready)return result;
    if(result.next_offset<=offset||result.next_offset>=bytes.length)throw Error("Invalid video upload response.");
    offset=result.next_offset;
   }
  },
  publish:input=>call("publish_game",input),

 });
}

// The private device code stays with the CLI. A remote visitor cannot complete
// its exchange by merely sending a signed-in creator the task URL.
async function localBrowserReceipt(task,open,timeout,signal){
 const state=randomBytes(24).toString("hex"),path="/cenaca-publish/"+state;
 let received,fail;
 const receipt=new Promise((resolve,reject)=>{received=resolve;fail=reject;});
 const server=createServer((req,res)=>{
  const local="127.0.0.1:"+server.address().port;
  res.setHeader("Cache-Control","no-store");
  res.setHeader("Referrer-Policy","no-referrer");
  res.setHeader("X-Content-Type-Options","nosniff");
  if(req.headers.host!==local||req.url!==path){res.writeHead(404).end();return;}
  if(req.method==="GET"){
   const nonce=randomBytes(16).toString("hex");
   res.setHeader("Content-Security-Policy","default-src 'none'; script-src 'nonce-"+nonce+"'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'");
   res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}).end('<!doctype html><meta charset=utf-8><title>Cenaca Game</title><body>Cenaca Game<script nonce="'+nonce+'">(async()=>{const receipt=location.hash.slice(1);history.replaceState(null,"",location.pathname);const r=await fetch(location.pathname,{method:"POST",headers:{"Content-Type":"text/plain"},body:receipt});if(r.ok)location.replace('+JSON.stringify(task.origin+"/account#games")+');else document.body.textContent="Cenaca Game · Connection expired";})()</script>');
   return;
  }
  if(req.method!=="POST"||req.headers.origin!=="http://"+local||req.headers["content-type"]!=="text/plain"){res.writeHead(403).end();return;}
  let body="";
  req.on("data",chunk=>{body+=chunk;if(body.length>80)req.destroy();});
  req.on("error",()=>{});
  req.on("end",()=>{
   if(!/^cbr_[a-f0-9]{64}$/.test(body)){res.writeHead(400).end();return;}
   res.writeHead(204).end();received(body);
  });
 });
 await new Promise((resolve,reject)=>{server.once("error",reject);server.listen(0,"127.0.0.1",resolve);});
 const timer=setTimeout(()=>fail(Error("Browser sign-in expired; start a new publishing task")),timeout);
 const abort=()=>fail(Error("Browser sign-in cancelled"));
 try{
  signal?.addEventListener("abort",abort,{once:true});
  task.searchParams.set("local_port",server.address().port);
  task.searchParams.set("local_state",state);
  if(signal?.aborted)throw Error("Browser sign-in cancelled");
  return await Promise.all([receipt,open(task.href)]).then(([value])=>value);
 }finally{clearTimeout(timer);signal?.removeEventListener("abort",abort);server.close();}
}
