import { createClient } from "npm:@supabase/supabase-js@2.49.4";
import webpush from "npm:web-push@3.6.7";
const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,{auth:{persistSession:false,autoRefreshToken:false}});
const origin="https://devilet.github.io";
const cors={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store","Content-Type":"application/json"};
const respond=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:cors});
const check=(r:any)=>{if(r.error)throw new Error("Database operation failed");return r.data;};
const table=(n:string)=>db.from("re_secretary_"+n);
async function config(){let c=check(await table("push_config").select("*").eq("id",1).single());if(!c.public_key||!c.private_key){const k=webpush.generateVAPIDKeys();check(await table("push_config").update({public_key:k.publicKey,private_key:k.privateKey}).eq("id",1).is("public_key",null));c=check(await table("push_config").select("*").eq("id",1).single());}return c;}
function endpointOK(value:unknown){try{if(typeof value!=="string"||value.length>3000)return false;const u=new URL(value);return u.protocol==="https:"&&!u.username&&!u.password&&!u.port&&(u.hostname==="web.push.apple.com"||u.hostname.endsWith(".push.apple.com")||u.hostname==="fcm.googleapis.com"||u.hostname==="updates.push.services.mozilla.com"||u.hostname==="push.services.mozilla.com"||u.hostname.endsWith(".notify.windows.com")||u.hostname.endsWith(".wns.windows.com"));}catch{return false;}}
function validKey(s:unknown,min:number,max:number){return typeof s==="string"&&s.length>=min&&s.length<=max&&/^[A-Za-z0-9_-]+={0,2}$/.test(s);}
const hashReceipt=async (value:string)=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value))),n=>n.toString(16).padStart(2,"0")).join("");
function makeReceipt(){return Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,"0")).join("");}
function reminderText(payload:any,at:string){
 const title=String(payload?.title||"你有一項提醒到期").trim().slice(0,200);
 const when=new Intl.DateTimeFormat("zh-HK",{timeZone:"Asia/Hong_Kong",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(at));
 return {title:"REminder",body:title+" · "+when};
}
// Immutable declarative Web Push lets current iOS display the notification
// without starting a cached or unavailable service worker. Legacy fields
// intentionally remain at the top level for older installed workers.
function makePushPayload(title,body,tag,extra){
 const url=new URL("https://devilet.github.io/RE-ai-secretary/?page="+(extra.itemId?"tasks":"settings"));
 if(typeof extra.itemId==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(extra.itemId))url.searchParams.set("item",extra.itemId);
 if(typeof extra.receipt==="string"&&/^[a-f0-9]{64}$/.test(extra.receipt))url.hash="push-receipt="+extra.receipt;
 return {web_push:8030,notification:{title,body,tag,lang:"zh-HK",dir:"ltr",silent:false,navigate:url.href},mutable:false,title,body,tag,...extra};
}
function providerInfo(response:any){return {status:Number(response.statusCode),id:typeof response.headers?.["apns-id"]==="string"?response.headers["apns-id"].slice(0,100):null};}
async function deliver(sub:any,c:any,title:string,body:string,tag:string,extra:Record<string,unknown>={},ttl=3600){
 const response=await webpush.sendNotification({endpoint:sub.endpoint,keys:{p256dh:sub.p256dh,auth:sub.auth}},JSON.stringify(makePushPayload(title,body,tag,extra)),{vapidDetails:{subject:"https://devilet.github.io/RE-ai-secretary/",publicKey:c.public_key,privateKey:c.private_key},contentEncoding:"aes128gcm",TTL:ttl,urgency:"high",timeout:8000});
 const info=providerInfo(response);if(info.status<200||info.status>=300)throw Error("Push provider did not accept notification");return info;
}
async function sendDiagnostic(sub:any,c:any){
 const receipt=makeReceipt(),stamp=new Date().toISOString(),cooldown=new Date(Date.now()-30000).toISOString();
 const claimed=check(await table("push_subscriptions").update({test_receipt_hash:await hashReceipt(receipt),test_requested_at:stamp,test_accepted_at:null,test_displayed_at:null,test_provider_status:null,test_provider_request_id:null,test_clicked_at:null}).eq("id",sub.id).or("test_requested_at.is.null,test_requested_at.lt."+cooldown).select("id"));
 if(!claimed.length)return {ok:true,queued:false};
 const provider=await deliver(sub,c,"REminder","通知測試 · iPhone 系統直接通知","secretary-test-"+stamp.slice(0,16),{receipt},300);
 check(await table("push_subscriptions").update({test_accepted_at:new Date().toISOString(),test_provider_status:provider.status,test_provider_request_id:provider.id}).eq("id",sub.id).eq("test_requested_at",stamp));
 return {ok:true,queued:true,providerStatus:provider.status};
}
async function dispatch(){
 const c=await config();const now=new Date().toISOString(),cutoff=new Date(Date.now()-3600000).toISOString(),retry=new Date(Date.now()-90000).toISOString();
 const jobs=check(await db.rpc("re_secretary_pending_push",{p_now:now,p_cutoff:cutoff,p_retry:retry}));let sent=0,failed=0;
 for(const j of jobs){
  const key={item_id:j.item_id,subscription_id:j.subscription_id,reminder_at:j.reminder_at};
  const stamp=new Date().toISOString();
  let claim=await table("push_deliveries").insert({...key,state:"sending",attempts:1,claimed_at:stamp}).select("attempts").maybeSingle();
  if(claim.error){
   if(claim.error.code!=="23505"){failed++;continue;}
   const old=check(await table("push_deliveries").select("state,attempts,claimed_at").match(key).maybeSingle());
   if(!old||old.state==="sent"||old.attempts>=5||old.claimed_at>=retry)continue;
   claim=await table("push_deliveries").update({state:"sending",attempts:old.attempts+1,claimed_at:stamp}).match(key).eq("claimed_at",old.claimed_at).select("attempts").maybeSingle();
   if(claim.error||!claim.data)continue;
  }
  if(!claim.data)continue;
  try {
   const current=check(await table("items").select("owner_id,payload").eq("id",j.item_id).maybeSingle());
   const sub=check(await table("push_subscriptions").select("*").eq("id",j.subscription_id).maybeSingle());
   if(!current||!sub||current.owner_id!==sub.owner_id||current.payload.done===true||current.payload.reminder_at!==j.reminder_at){await table("push_deliveries").update({state:"sent"}).match(key);continue;}
   const receipt=makeReceipt();
   check(await table("push_deliveries").update({receipt_hash:await hashReceipt(receipt)}).match(key).eq("claimed_at",stamp));
   const message=reminderText(current.payload,j.reminder_at);
   const ttl=Math.max(1,Math.ceil((Date.parse(j.reminder_at)+3600000-Date.now())/1000));
   const provider=await deliver(sub,c,message.title,message.body,j.item_id,{itemId:j.item_id,receipt},ttl);
   check(await table("push_deliveries").update({state:"sent",provider_accepted_at:new Date().toISOString(),provider_status:provider.status,provider_request_id:provider.id}).match(key).eq("claimed_at",stamp));sent++;
  }catch(e:any){failed++;if(e?.statusCode===404||e?.statusCode===410){await table("push_subscriptions").delete().eq("id",j.subscription_id);}else await table("push_deliveries").update({state:"failed"}).match(key).eq("claimed_at",stamp);}
 }
 return {ok:true,sent,failed,checked:jobs.length};
}
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(req.method!=="POST")return respond({error:"Method not allowed"},405);
 try{
  const b=await req.json().catch(()=>null);
  const cron=req.headers.get("x-re-secretary-cron");
  if(cron){
   const c=check(await table("push_config").select("cron_secret").eq("id",1).single());
   if(cron!==c.cron_secret)return respond({error:"Unauthorized"},401);
   if(b?.action==="diagnostic"){
    const subs=check(await table("push_subscriptions").select("*").limit(2));
    if(subs.length!==1)return respond({error:"Diagnostic requires exactly one registered device"},409);
    return respond(await sendDiagnostic(subs[0],await config()));
   }
   return respond(await dispatch());
  }
  // A device may acknowledge its own encrypted push without an app login.
  // Only an unguessable, short-lived receipt can update that single delivery; no data is returned.
  if(b?.action==="receipt"||b?.action==="clicked"){
   if(typeof b.receipt!=="string"||!/^([a-f0-9]{64})$/.test(b.receipt))return respond({ok:false},400);
   const receiptHash=await hashReceipt(b.receipt);
   const clicked=b.action==="clicked",field=clicked?"clicked_at":"displayed_at",testField=clicked?"test_clicked_at":"test_displayed_at",stamp=new Date().toISOString();
   const matches=check(await table("push_deliveries").update({[field]:stamp}).eq("receipt_hash",receiptHash).is(field,null).gte("claimed_at",new Date(Date.now()-(clicked?86400000:7200000)).toISOString()).select("item_id"));
   if(matches.length===1)return respond({ok:true,recorded:true});
   const tests=check(await table("push_subscriptions").update({[testField]:stamp}).eq("test_receipt_hash",receiptHash).is(testField,null).gte("test_requested_at",new Date(Date.now()-(clicked?86400000:900000)).toISOString()).select("id"));
   return respond({ok:true,recorded:tests.length===1});
  }
  const token=req.headers.get("authorization")?.replace(/^Bearer\s+/i,"");if(!token)return respond({error:"Unauthorized"},401);
  const {data,error}=await db.auth.getUser(token);if(error||!data.user)return respond({error:"Unauthorized"},401);
  const uid=data.user.id;
  if(!check(await table("members").select("user_id").eq("user_id",uid).not("login_email","is",null).maybeSingle()))return respond({error:"Not an authorized secretary member"},403);
  if(!b||typeof b!=="object")return respond({error:"Invalid request"},400);
  if(b.action==="key"){const c=await config();return respond({publicKey:c.public_key});}
  const endpoint=b.subscription?.endpoint??b.endpoint;
  if(!endpointOK(endpoint))return respond({error:"Invalid push endpoint"},400);
  if(b.action==="subscribe"){
   const keys=b.subscription?.keys;if(!validKey(keys?.p256dh,80,100)||!validKey(keys?.auth,20,30))return respond({error:"Invalid subscription keys"},400);
   const old=check(await table("push_subscriptions").select("id,owner_id,p256dh,auth").eq("endpoint",endpoint).maybeSingle());
   if(old&&old.owner_id!==uid&&(old.p256dh!==keys.p256dh||old.auth!==keys.auth))return respond({error:"Subscription mismatch"},409);
   if(old&&old.owner_id!==uid)check(await table("push_subscriptions").delete().eq("id",old.id));
   check(await table("push_subscriptions").upsert({owner_id:uid,endpoint,p256dh:keys.p256dh,auth:keys.auth,updated_at:new Date().toISOString()},{onConflict:"endpoint"}));
   return respond({ok:true});
  }
  const sub=check(await table("push_subscriptions").select("*").eq("owner_id",uid).eq("endpoint",endpoint).maybeSingle());
  if(b.action==="status"){
   if(!sub)return respond({enabled:false});
   const accepted=check(await table("push_deliveries").select("provider_accepted_at").eq("subscription_id",sub.id).not("provider_accepted_at","is",null).order("provider_accepted_at",{ascending:false}).limit(1));
   const displayed=check(await table("push_deliveries").select("displayed_at").eq("subscription_id",sub.id).not("displayed_at","is",null).order("displayed_at",{ascending:false}).limit(1));
   const clicked=check(await table("push_deliveries").select("clicked_at").eq("subscription_id",sub.id).not("clicked_at","is",null).order("clicked_at",{ascending:false}).limit(1));
   return respond({enabled:true,lastAccepted:accepted[0]?.provider_accepted_at||null,lastDisplayed:displayed[0]?.displayed_at||null,lastClicked:clicked[0]?.clicked_at||null,lastTestAccepted:sub.test_accepted_at||null,lastTestDisplayed:sub.test_displayed_at||null,lastTestClicked:sub.test_clicked_at||null,lastTestProviderStatus:sub.test_provider_status||null});
  }
  if(b.action==="unsubscribe"){if(sub)check(await table("push_subscriptions").delete().eq("id",sub.id));return respond({ok:true});}
  if(b.action==="test"){if(!sub)return respond({error:"Device not registered"},409);const c=await config();return respond(await sendDiagnostic(sub,c));}
  return respond({error:"Unknown action"},400);
 }catch(e){console.error("Secretary push operation failed",e instanceof Error?e.name:"error");return respond({error:"Notification service could not complete the request"},500);}
});