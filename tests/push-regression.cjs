const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const h=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
const fn=h.slice(h.indexOf('function dashboardAlerts('),h.indexOf('\n',h.indexOf('function dashboardAlerts(')));
const alerts=new Function('const validDate=s=>/^\\d{4}-\\d{2}-\\d{2}$/.test(s);'+fn+';return dashboardAlerts')();
const task=(due,time,done=false)=>({kind:'task',payload:{due,time,done}});
const record={kind:'record',payload:{due:'2026-12-18'}};
const now=Date.parse('2026-12-18T10:00:00+08:00');
assert.deepEqual(alerts([record],[task('2026-12-17','19:00'),task('2026-12-18','09:00'),task('2026-12-18','11:00'),task('2026-12-19','08:00',true)],now).map(x=>[x.kind,x.alertDate]),[['record','2026-12-18'],['task','2026-12-18']]);
assert(h.includes('openDashboardReminders(alerts)'));
assert(h.includes("openForm('task',notificationItem)"));
const edge=fs.readFileSync('supabase/functions/re-secretary-push/index.ts','utf8');
const start=edge.indexOf('function makePushPayload('),end=edge.indexOf('function providerInfo(',start);assert(start>=0&&end>start);
const makePushPayload=new Function(edge.slice(start,end)+'return makePushPayload')();
const handlers={},calls=[],id='01234567-1234-1234-1234-0123456789ab',token='a'.repeat(64);
const native=makePushPayload('REminder','匿名提醒 · 19:00',id,{itemId:id,receipt:token});
assert.equal(native.web_push,8030);assert.equal(native.mutable,false);assert.equal(native.notification.body,native.body);assert.equal(native.notification.title,native.title);assert.equal(native.notification.silent,false);const nativeURL=new URL(native.notification.navigate);assert.equal(nativeURL.origin,'https://devilet.github.io');assert.equal(nativeURL.pathname,'/RE-ai-secretary/');assert.equal(nativeURL.searchParams.get('item'),id);assert.equal(nativeURL.hash,'#push-receipt='+token);assert.equal(new URL(makePushPayload('REminder','診斷','test',{receipt:token}).notification.navigate).searchParams.get('page'),'settings');
const self={registration:{scope:'https://example.invalid/secretary/',showNotification:async(title,opts)=>{calls.push(['show',title,opts])}},clients:{matchAll:async()=>[],openWindow:async(url)=>calls.push(['open',url])},addEventListener:(name,fn)=>handlers[name]=fn};
vm.runInNewContext(sw,{self,URL,fetch:async(url,opts)=>{calls.push(['ack',JSON.parse(opts.body)]);return {ok:true}}});
(async()=>{
 let p;handlers.push({data:{json:()=>({title:'REminder',body:'測試事項 · 18/12 11:00',tag:id,itemId:id,receipt:token})},waitUntil:x=>p=x});await p;
 assert.equal(calls[0][0],'show');assert.equal(calls[0][2].body,'測試事項 · 18/12 11:00');assert.equal(calls[1][0],'ack');assert.equal(calls[1][1].receipt,token);
 calls.length=0;handlers.push({data:{json:()=>native},waitUntil:x=>p=x});await p;assert.equal(calls[0][2].body,native.body);assert.equal(calls[1][1].receipt,token);
 handlers.notificationclick({notification:{close(){},data:{itemId:id,receipt:token}},waitUntil:x=>p=x});await p;
 assert.equal(new URL(calls[2][1]).searchParams.get('item'),id);assert.equal(new URL(calls[2][1]).hash,'#push-receipt='+token);
 handlers.notificationclick({notification:{close(){},data:{itemId:'https://example.invalid'}} ,waitUntil:x=>p=x});await p;
 assert.equal(new URL(calls[3][1]).searchParams.get('item'),null);
 calls.length=0;handlers.push({data:{json:()=>({receipt:'invalid'})},waitUntil:x=>p=x});await p;assert.equal(calls.length,1);
 self.registration.showNotification=async()=>{throw Error('display denied')};handlers.push({data:{json:()=>({receipt:token})},waitUntil:x=>p=x});await assert.rejects(p);assert.equal(calls.length,1);
 assert(h.includes("action:'clicked',receipt:token"));assert(h.includes("pushReadyRegistration=reg"));console.log('Native immutable declarative push, legacy fallback, expiry, exact deep link and click receipt regression passed');
})().catch(e=>{console.error(e);process.exitCode=1});

/* Dashboard scopes do not lose data, and use the Hong Kong calendar date. */
const section=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)));
const dashboard=new Function("const byDate=(a,b)=>(a.payload.time||'').localeCompare(b.payload.time||'');const validDate=s=>/^\\d{4}-\\d{2}-\\d{2}$/.test(s);"+section('function annualOccur(','function calendarVerified(')+section('function hongKongToday(','function home(')+';return {dashboardTodayEvents,hongKongToday}')();
const day='2026-12-18',member={id:'fixture',name:'Emily'},event=(id,scope,owner_label,owner_id='fixture',participants=[])=>({id,kind:'event',scope,owner_label,owner_id,payload:{date:day,time:'18:30',participants}});
const fixtures=[event('a','private','Emily'),event('b','private','Ray'),event('other','private','Emily','unrelated')];
assert.equal(dashboard.hongKongToday(new Date('2026-12-17T16:01:00Z')),day);
let result=dashboard.dashboardTodayEvents(fixtures,member,'shared',day);
assert.equal(result.visible.length,0);assert.equal(result.hiddenCount,2);
assert.deepEqual(dashboard.dashboardTodayEvents(fixtures,member,'all',day).visible.map(x=>x.id),['a','b']);
assert.deepEqual(dashboard.dashboardTodayEvents(fixtures,member,'private',day).visible.map(x=>x.id),['a']);
fixtures.push(event('c','shared','Ray','fixture',['Emily','Ray']));
assert.deepEqual(dashboard.dashboardTodayEvents(fixtures,member,'shared',day).visible.map(x=>x.id),['c']);
assert.deepEqual(dashboard.dashboardTodayEvents(fixtures,member,'private',day).visible.map(x=>x.id),['a','c']);
assert(h.includes("page='home',scope='all'"));assert(h.includes("if(p==='home'&&page!=='home')scope='all'"));assert(h.includes('showAllToday'));assert(h.includes("director_audit_state:'queued',director_requested_at:"));
assert(h.includes("scope==='shared'?'shared':'private'"));console.log('Dashboard scope, Hong Kong day, owner isolation and inbox audit markers passed');

/* Synthetic finance-calendar data only. Real household data lives in the protected DB. */
const wc=new Function(section('function wealthCalendarData(','const wealthStatus=')+';return {wealthCalendarData,wealthDayMarks}')();
const syntheticDate='2027-01-01',syntheticPayload={feature:'wealth_calendar_2027',year:2027,days:{[syntheticDate]:{people:{E:{status:'優'},R:{status:'財'}}}}};
const synthetic={kind:'record',scope:'private',owner_id:member.id,payload:syntheticPayload};
assert.equal(wc.wealthCalendarData([synthetic],null),null);
assert.equal(wc.wealthCalendarData([{...synthetic,owner_id:'other'}],member),null);
assert.equal(wc.wealthCalendarData([{...synthetic,scope:'shared'}],member),null);
assert.deepEqual(wc.wealthDayMarks([synthetic],member,syntheticDate),[{k:'E',name:'Emily',status:'優'},{k:'R',name:'Ray',status:'財'}]);
assert.deepEqual(wc.wealthDayMarks([synthetic],member,syntheticDate,'Ray'),[{k:'R',name:'Ray',status:'財'}]);
assert.deepEqual(wc.wealthDayMarks([synthetic],member,syntheticDate,'Emily'),[{k:'E',name:'Emily',status:'優'}]);
assert.deepEqual(wc.wealthDayMarks([synthetic],member,syntheticDate,'shared'),[]);
assert.deepEqual(wc.wealthDayMarks([synthetic],member,'2028-01-01'),[]);
assert.deepEqual(wc.wealthDayMarks([{...synthetic,payload:{...syntheticPayload,days:{[syntheticDate]:{people:{E:{status:'藏'},R:{status:'沖'}}}}}}],member,syntheticDate),[]);
assert(h.includes("x.payload?.feature!=='wealth_calendar_2027'"));
console.log('Private finance-calendar isolation, date labels and profile filtering passed');

/* Deep labels are transparent refinements of the base 優 only; the website derives unique monthly status without trusting a forced ranking. */
const deepWC=new Function(section('function wealthCalendarData(','const wealthStatus=')+';return {wealthCalendarData,wealthDayMarks,wealthDeepLevel,wealthDay}')();
const dayA='2027-01-01',dayB='2027-01-02',dayC='2026-12-01';
const enhanced={...syntheticPayload,days:{[dayA]:{people:{E:{status:'優'},R:{status:'財'}}},[dayB]:{people:{E:{status:'優'},R:{status:'財'}}}},extra_days:{[dayC]:{people:{E:{status:'優'},R:{status:'財'}}}},deep:{days:{[dayA]:{E:{level:'special'}},[dayB]:{E:{level:'deep'},R:{level:'special'}},[dayC]:{E:{level:'deep'}}}}};
assert.equal(deepWC.wealthDeepLevel(enhanced,dayA,'E'),'deep');
assert.equal(deepWC.wealthDeepLevel(enhanced,dayB,'R'),'');
assert.equal(deepWC.wealthDeepLevel(enhanced,dayC,'E'),'special');
assert.equal(deepWC.wealthDayMarks([{...synthetic,payload:enhanced}],member,dayC,'Emily')[0].deep,'special');
assert.deepEqual(deepWC.wealthDayMarks([{...synthetic,payload:enhanced}],member,dayC,'shared'),[]);
assert.deepEqual(deepWC.wealthDayMarks([{...synthetic,payload:enhanced}],{id:'other'},dayC),[]);
console.log('Additional month, deeper classification, unique monthly highlight, and access scope passed');
