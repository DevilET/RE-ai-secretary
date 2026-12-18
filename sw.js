self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const pushReceiptEndpoint='https://xejeocbxqbpppzgzcxvt.supabase.co/functions/v1/re-secretary-push';
function reminderURL(itemId,receipt){
 const url=new URL('./?page=tasks',self.registration.scope);
 if(typeof itemId==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(itemId))url.searchParams.set('item',itemId);
 if(typeof receipt==='string'&&/^[a-f0-9]{64}$/.test(receipt))url.hash='push-receipt='+receipt;
 return url.href;
}
self.addEventListener('push',e=>{
 let p={};try{p=e.data?.json()||{}}catch{}
 const n=p.notification||p;
 e.waitUntil((async()=>{
  // Showing the notification is the first action; telemetry must never prevent it.
  await self.registration.showNotification(String(n.title||p.title||'REminder').slice(0,100),{
   body:String(n.body||p.body||'你有一項提醒到期。').slice(0,250),
   tag:String(n.tag||p.tag||'secretary-reminder').slice(0,150),
   data:{itemId:typeof p.itemId==='string'?p.itemId:null,receipt:typeof p.receipt==='string'?p.receipt:null}
  });
  if(typeof p.receipt==='string'&&/^[a-f0-9]{64}$/.test(p.receipt)){
   try{await fetch(pushReceiptEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'receipt',receipt:p.receipt}),credentials:'omit',cache:'no-store'})}catch{}
  }
 })());
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();const url=reminderURL(e.notification.data?.itemId,e.notification.data?.receipt);
 e.waitUntil((async()=>{const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of cs){if(c.url.startsWith(self.registration.scope)){try{await c.navigate(url);return await c.focus()}catch{}}}return self.clients.openWindow(url)})());
});
