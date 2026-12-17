// Node 20+. Download publisher.mjs beside this file. Read /developer/llms.txt first.
// Usage: node publish-example.mjs check|authorize|domain|key|submit|status ./listing.json
// Private state directory is required and must be OUTSIDE your repository/webroot.
// Set CENACA_PUBLISH_STATE_DIR to that private directory; never print its contents.
import {readFile,writeFile,mkdir,stat} from "node:fs/promises";
import path from "node:path";
import {spawn} from "node:child_process";
import {createPublisher} from "./publisher.mjs";

const [action,configFile,confirmedCID]=process.argv.slice(2);
if(!["check","authorize","domain","key","submit","status"].includes(action)||!configFile)throw Error("Usage: node publish-example.mjs check|authorize|domain|key|submit|status listing.json");
const listing=JSON.parse(await readFile(configFile,"utf8")),dir=path.dirname(path.resolve(configFile));
if(!listing||typeof listing!=="object"||Array.isArray(listing))throw Error("listing.json must contain one JSON object");
listing.game_type??="online";
if(listing.game_type==="online"&&listing.prefix){
 if(typeof listing.prefix!=="string"||!/^[a-z]{5,63}$/.test(listing.prefix)||/(.)\1{3}/.test(listing.prefix)||[...listing.prefix].some((_,i)=>{const s=listing.prefix.slice(i,i+4);return s.length===4&&["abcdefghijklmnopqrstuvwxyz","zyxwvutsrqponmlkjihgfedcba"].some(alphabet=>alphabet.includes(s));}))throw Error("Choose a valid, non-reserved lowercase prefix");
 const port=listing.port??443;
 if(!Number.isInteger(port)||port<1||port>65535||!["new","existing"].includes(listing.domain_mode))throw Error("Specify a valid port and domain_mode (new or existing)");
 if(listing.hosting==="sites" && (!listing.site_url||listing.server_ip||port!==443))throw Error("For Sites, supply site_url and use standard HTTPS without server_ip");
 if(listing.domain_mode==="new"&&listing.hosting!=="sites"&&!listing.server_ip)throw Error("Specify your own server's public IP");
 const url="https://"+listing.prefix+".play.cenaca.com"+(port===443?"":":"+port)+"/";
 if(listing.game_url&&listing.game_url!==url)throw Error("game_url differs from the chosen domain and port");
 listing.game_url=url;
}else if(listing.game_type==="online"&&!listing.game_id)throw Error("New web games require prefix and domain_mode. Supply server_ip to configure a new or unbound domain.");
const platform=new URL(process.env.CENACA_PUBLISH_PLATFORM||"https://game.cenaca.com").origin;
const publisher=createPublisher({platform});await publisher.initialize();
if(action==="check"){
 const {tools}=await publisher.tools();
 const schema=tools.find(tool=>tool.name==="publish_game")?.inputSchema;
 if(!schema)throw Error("publish_game is unavailable at the configured MCP endpoint");
 const issues=await checkListing(listing,dir,schema);
 if(issues.length){console.error(issues.join("\n"));process.exitCode=1;}
 else console.log(JSON.stringify({status:"ready_for_authorization",game_type:listing.game_type,uploaded:false}));
}else await runAuthorizedCommand();

async function runAuthorizedCommand(){
if(!process.env.CENACA_PUBLISH_STATE_DIR)throw Error("Set CENACA_PUBLISH_STATE_DIR to a private directory outside the repository/webroot");
const stateDir=path.resolve(process.env.CENACA_PUBLISH_STATE_DIR),stateFile=path.join(stateDir,"creator-authorization.json");
await mkdir(stateDir,{recursive:true,mode:0o700});
if(action==="authorize"){
 // Reuse an existing game's ID during reauthorization; do not make a duplicate draft.
 let prior;try{prior=JSON.parse(await readFile(stateFile,"utf8"));}catch(e){if(e.code!=="ENOENT")throw e;}
 if(prior&&prior.platform!==platform)throw Error("This private state directory belongs to another platform; use a separate directory");
 const grant=await publisher.begin({game_name:listing.game_name,game_type:listing.game_type,...(listing.game_type==="online"?{game_url:listing.game_url,prefix:listing.prefix,domain_mode:listing.domain_mode,server_ip:listing.server_ip,port:listing.port,hosting:listing.hosting,site_url:listing.site_url}:{}),...(listing.game_id||prior?.game_id?{game_id:listing.game_id||prior.game_id}:{})});
 const approved=await publisher.waitForAuthorization(grant,{open:url=>{
  console.log("Publishing session. Use the signed-in browser on this computer:\\n"+url);
  if(process.env.CENACA_PUBLISH_BROWSER==="manual")return;
  const command=process.platform==="win32"?"rundll32.exe":process.platform==="darwin"?"open":"xdg-open";
  const args=process.platform==="win32"?["url.dll,FileProtocolHandler",url]:[url];
  const browser=spawn(command,args,{stdio:"ignore",windowsHide:true});
  browser.on("error",()=>console.error("Open the full URL above in your local browser."));
  browser.unref();
 }});
 await writeFile(stateFile,JSON.stringify({...approved,platform,expires_at:Date.now()+approved.expires_in*1000})+"\n",{mode:0o600});
 console.log(JSON.stringify({owner_cid:approved.owner_cid,game_id:approved.game_id,status:"authorized",next:listing.game_id?"Run status and verify the owner CID, game ID and URL. For an ownership handover follow section=ownership-transfer; no submission is needed.":"Run domain; configure and test the backend; then submit. No credentials are printed."}));
}else{
 const session=JSON.parse(await readFile(stateFile,"utf8"));
 if(session.platform!==platform)throw Error("Private credentials belong to another platform; refusing to send them");
 if(session.expires_at<=Date.now())throw Error("Creator authorization expired; run authorize again for the same game_id");
 if(listing.game_id&&listing.game_id!==session.game_id)throw Error("This state belongs to another game");
 publisher.setAuthorization(session.access_token);
 const context=await publisher.context();
 if(context.game_type!==listing.game_type||(listing.game_type==="online"&&context.game_url!==new URL(listing.game_url).href))throw Error("Listing type/URL does not match this approved game");
 if(action==="status")console.log(JSON.stringify(context,null,2));
 else if(action==="domain"){
  if(!context.domain)throw Error("No managed game domain in this grant");
  if(context.domain.state==="unregistered"){
   const proof=await confirmAction("register_domain",()=>publisher.prepareDomainRegistration());
   if(!proof)return;
   await publisher.registerDomain(proof);
  }
  const input=listing.hosting==="sites" && listing.validation_records?{validation_records:listing.validation_records}:{};
  if(listing.hosting==="sites" && context.domain.occupied && input.validation_records){
   const pending=confirmedCID?null:await publisher.prepareSitesBinding(input);
   if(confirmedCID||pending.status==="awaiting_user_confirmation"){
    const proof=await confirmAction("bind_sites",()=>pending);
    if(!proof)return;
    Object.assign(input,proof);
   }
  }
  console.log(JSON.stringify(await prepareDomain(input),null,2));
 }
 else if(action==="key"){
  const destination=path.join(stateDir,"game-server.env");
  try{await stat(destination);throw Error("game-server.env already exists; preserve the existing key");}catch(e){if(e.code!=="ENOENT")throw e;}
  if(context.server_key_configured)throw Error("A server key already exists. Reuse it securely; do not rotate automatically");
  const issued=await publisher.issueServerKey();
  await writeFile(destination,"CENACA_GAME_ID="+issued.game_id+"\nCENACA_GAME_KEY="+issued.server_key+"\n",{flag:"wx",mode:0o600});
  console.log("Server credentials saved to the private state directory. Install them only on the trusted game backend, then test integration.");
 }else{
  if(context.domain&&(context.domain.state!=="ready"||context.domain.game!==context.game_id))throw Error("Run domain first. Confirm a new registration separately before publishing.");
  if(listing.integration_confirmed!==true)throw Error("Implement and test Cenaca login/payment before setting integration_confirmed:true");
  const input={};
  for(const key of ["game_name","description","categories","game_type","game_url","prefix","free","price","original_price","integration_confirmed"])if(listing[key]!==undefined)input[key]=listing[key];
  if(!Array.isArray(listing.promotional_files)||listing.promotional_files.length<1||listing.promotional_files.length>5)throw Error("Supply 1 to 5 promotional_files");
  if(!listing.cover_file&&!context.main_image)throw Error("Supply cover_file for the main cover");
  if(listing.cover_file)input.cover_upload=(await publisher.uploadMedia("cover",path.resolve(dir,listing.cover_file))).upload_id;
  if(listing.video_file)input.trailer_upload=(await publisher.uploadVideo(path.resolve(dir,listing.video_file))).upload_id;
  input.logo_upload=(await publisher.uploadMedia("logo",path.resolve(dir,listing.logo_file))).upload_id;
  input.promotional_images=[];
  for(const file of listing.promotional_files)input.promotional_images.push({upload_id:(await publisher.uploadMedia("promotion",path.resolve(dir,file))).upload_id});
  const proof=await confirmAction("publish_game",()=>publisher.preparePublication(input));
  if(!proof)return;
  const result=await publisher.publish({...input,...proof});
  console.log(JSON.stringify(result,null,2));
 }
}
 async function confirmAction(name,prepare){
  const pendingFile=path.join(stateDir,name+"-confirmation.json");
  if(!confirmedCID){
   const pending=await prepare();
   if(pending.status!=="awaiting_user_confirmation")throw Error("Task state changed. Check its status and retry.");
   await writeFile(pendingFile,JSON.stringify(pending),{mode:0o600});
   console.log(JSON.stringify({status:pending.status,action:name,owner_cid:pending.owner_cid,hostname:pending.hostname,previous_target:pending.previous_target,site_url:pending.site_url,game_name:pending.game_name,game_url:pending.game_url,instruction:"Send the complete CID and target to the user in chat. Wait for an explicit yes. Only then rerun this command with that CID as the last argument."}));
   return;
  }
  const pending=JSON.parse(await readFile(pendingFile,"utf8"));
  if(pending.owner_cid!==confirmedCID||pending.action!==name||pending.expires_at<=Date.now()/1000)throw Error("CID or confirmation expired/changed. Run again without a CID and ask the user again.");
  return {confirmed_cid:confirmedCID,confirmation_id:pending.confirmation_id};
 }
}

async function prepareDomain(input){
 let domain=await publisher.bindDomain(input),reported=false;
 const deadline=Date.now()+600000;
 while(domain.state!=="ready"){
  if(domain.hosting==="sites"&&domain.dns_ready&&!reported){console.error("DNS is ready. Refresh the custom domain in Sites so it can verify ownership and issue HTTPS.");reported=true;}
  if(Date.now()>=deadline)throw Error("DNS is still pending. Run domain again for the same game after propagation.");
  await new Promise(resolve=>setTimeout(resolve,5000));
  domain=await publisher.domainStatus();
 }
 return publisher.selectDomain();
}

// Preflight the CLI's local listing format using the live category schema. No game, token or upload is created.
async function checkListing(input,dir,schema){
 const issues=[];
 for(const [name,max] of [["game_name",80],["description",4000]]){
  const value=input[name];
  if(typeof value!=="string"||!value.trim()||value.trim().length>max)issues.push(name+" must be a nonempty string of at most "+max+" characters.");
 }
 const tags=input.categories,allowed=schema.properties.categories.items.enum;
 if(!Array.isArray(tags)||tags.length<1||tags.length>3||new Set(tags).size!==tags.length||!tags.every(t=>allowed.includes(t)))issues.push("categories: choose 1–3 different values from "+allowed.join(", "));
 if(typeof input.integration_confirmed!=="boolean")issues.push("integration_confirmed must be a JSON boolean. Keep it false until integration is tested.");
 if(input.free!==undefined&&typeof input.free!=="boolean")issues.push("free must be a JSON boolean when supplied by a legacy client.");
 const money=v=>typeof v==="string"&&/^(0|[1-9]\d{0,6})(?:\.\d{1,6})?$/.test(v)?BigInt(v.split(".")[0])*1000000n+BigInt((v.split(".")[1]||"").padEnd(6,"0")):null;
 if(input.free!==true||money(input.price)===0n){
  const price=money(input.price),original=money(input.original_price??input.price);
   if(price===null||(price>0n&&price<10000n)||price>1000000000000n)issues.push('price must be "0" or a decimal string from "0.01" to "1000000" with up to six decimals.');
   if(original===null||(price!==null&&original<price)||original>1000000000000n)issues.push("original_price must be a decimal string between the current price and 1000000.");
 }
 if(input.game_type==="online"){
  try{
   const url=new URL(input.game_url);
   if(url.protocol!=="https:"||url.username||url.password||!(/^[a-z0-9.-]+\.[a-z]{2,63}$/i.test(url.hostname))||/(?:^|\.)(localhost|local|internal)$/i.test(url.hostname)||url.hostname==="game.cenaca.com"||input.game_url.length>2048)throw Error();
  }catch{issues.push("game_url: supply the deployed game's own public HTTPS URL.");}
 }else issues.push("All games require game_type online and a website.");
 if(input.installer_file||input.installer_id)issues.push("Host optional downloads on the game website.");
 await checkFile("cover_file",input.cover_file,1024*1024,true);
 if(input.video_file)await checkFile("video_file",input.video_file,64*1024*1024,false);
 await checkFile("logo_file",input.logo_file,512*1024,true);
 if(!Array.isArray(input.promotional_files)||input.promotional_files.length<1||input.promotional_files.length>5)issues.push("promotional_files must contain 1–5 local paths.");
 else for(const [i,name] of input.promotional_files.entries())await checkFile("promotional_files["+i+"]",name,1024*1024,true);
 return issues;
 async function checkFile(field,name,limit,image){
  if(typeof name!=="string"||!name.trim()){issues.push(field+": missing local file path.");return;}
  const filename=path.resolve(dir,name);
  try{
   const info=await stat(filename);
   if(!info.isFile()||!info.size||info.size>limit){issues.push(field+": expected a nonempty file up to "+limit+" bytes.");return;}
   if(image){
    const bytes=await readFile(filename);
    const png=bytes.subarray(0,8).toString("hex")==="89504e470d0a1a0a",jpg=bytes[0]===255&&bytes[1]===216&&bytes[2]===255,webp=bytes.toString("ascii",0,4)==="RIFF"&&bytes.toString("ascii",8,12)==="WEBP";
    if(bytes.length<=8||!(png||jpg||webp))issues.push(field+": supply PNG, JPEG or WebP image bytes.");
   }else if(path.basename(filename).length>160||!(/\.(zip|exe|msi|dmg|pkg|apk|aab|deb|rpm|appimage|tar\.gz)$/i.test(filename)))issues.push(field+": check the filename and supported package extension.");
  }catch{issues.push(field+": cannot read the file relative to listing.json.");}
 }
}
