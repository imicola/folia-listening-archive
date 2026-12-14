import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createFoliaCloud,type AccountState,type PlatformService} from '../src/client/netease-host';
import {supportsFoliumCloud} from '../src/client/host';
import {playCloudSongs} from '../src/client/cloud-playback';
import {NeteaseStore} from '../src/main/netease';
import type {CloudSong,CloudState} from '../src/core/netease';
import type {Song} from '../src/core/model';
const rank={code:200,weekData:[{playCount:7,song:{id:123,name:'Song',ar:[{id:1,name:'Artist'}],al:{id:1,name:'Album'}}}]};
function harness(options:{major?:number;minor?:number;timeoutMs?:number}={}){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'archive-platform-')),store=new NeteaseStore(dir);
 let profile:AccountState={providerId:'netease',status:'signed-in',accountKey:'opaque-A',user:{nickname:'Fixture'}};
 let reply:PlatformService['request']=async(_p,endpoint)=>({accountKey:profile.accountKey,body:endpoint==='user_record'?rank:{code:200,data:{listenTime:60000}}});
 const calls:{endpoint:string;params:unknown;signal:AbortSignal}[]=[],rpcCalls:{name:string;args:any[]}[]=[],events:CloudState[]=[];
 let listener:(event:any)=>void=()=>{},supported=true;
 const rpc={call:async<T>(name:string,...args:any[]):Promise<T>=>{
  rpcCalls.push({name,args});
  const actions:Record<string,()=>unknown>={'netease.state':()=>store.get(),'netease.account':()=>store.account(args[0]),'netease.invalidate':()=>store.invalidate(),'netease.rank':()=>store.rank(args[0],args[1],args[2]),'netease.report':()=>store.report(args[0],args[1],args[2],args[3]),'netease.configure':()=>store.configure(args[0])};
  return actions[name]() as T;
 }};
 const host={host:{folium:{major:options.major??2,minor:options.minor??2}},events:{on:(_name:string,fn:typeof listener)=>{listener=fn;return()=>{listener=()=>{}}}},rpc,account:{getState:()=>profile},experimental:{'platform.raw':{describe:()=>({supported}),request:async(p:string,e:string,params:Record<string,string|number>,o:{signal:AbortSignal})=>{calls.push({endpoint:e,params,signal:o.signal});return reply(p,e,params,o)}}}};
 const cloud=createFoliaCloud(host,{timeoutMs:options.timeoutMs??100});cloud.subscribe!(s=>events.push(s));
 return {dir,store,cloud,calls,rpcCalls,events,host,setAccount:(accountKey:string|null,status:AccountState['status']=accountKey?'signed-in':'signed-out',notify=true)=>{profile={...profile,accountKey,status};if(notify)listener(profile)},unsupported:()=>{supported=false},reply:(fn:typeof reply)=>{reply=fn},cleanup(){cloud.dispose();fs.rmSync(dir,{recursive:true,force:true})}};
}
const tick=()=>new Promise(resolve=>setTimeout(resolve,5));
test('official calls are limited to three read endpoints; never send uid, cookie or URL',async()=>{
 const h=harness();try{await h.cloud.sync('week');h.reply(async(_p,e)=>({accountKey:'opaque-A',body:e==='user_record'?{code:200,allData:rank.weekData}:{code:200,data:{listenTime:60000}}}));await h.cloud.sync('all');await h.cloud.reports();assert.deepEqual(h.calls.map(c=>[c.endpoint,c.params]),[['user_record',{type:1}],['user_record',{type:0}],['listen_data_total',{}],['listen_data_realtime_report',{type:'week'}],['listen_data_realtime_report',{type:'month'}]]);assert(!JSON.stringify(h.calls).includes('uid'));assert(!JSON.stringify(h.rpcCalls).includes('cookie'));assert.equal(h.store.get().config.accountKey,'opaque-A')}finally{h.cleanup()}
});
test('old Folium cloud service refuses requests without a private fallback',async()=>{const h=harness({major:1,minor:6});try{assert.deepEqual((await h.cloud.state()).ranks,{});await assert.rejects(()=>h.cloud.sync('week'),/Folium 1.7/);assert.equal(h.calls.length,0)}finally{h.cleanup()}});
test('Folium 2.0/2.2 and Folium 1.7–1.10 hosts are accepted consistently',async()=>{
 assert.equal(supportsFoliumCloud({major:1,minor:6}),false);
 assert.equal(supportsFoliumCloud({major:1,minor:7}),true);
 assert.equal(supportsFoliumCloud({major:1,minor:10}),true);
 assert.equal(supportsFoliumCloud({major:2,minor:0}),true);
 assert.equal(supportsFoliumCloud({major:2,minor:2}),true);
 for(const [major,minor] of [[1,7],[1,10],[2,0],[2,2]] as const){
  const h=harness({major,minor});try{await h.cloud.sync('week');assert.equal(h.store.get().ranks.week?.songs[0].plays,7)}finally{h.cleanup()}
 }
});
test('missing account or platform surface fails safely without network',async()=>{const h=harness();try{delete (h.host as any).account;await assert.rejects(()=>h.cloud.connect(),/Folium 1.7/);assert.equal(h.calls.length,0)}finally{h.cleanup()}const k=harness();try{k.unsupported();await assert.rejects(()=>k.cloud.sync('week'),/不支持/);assert.equal(k.calls.length,0)}finally{k.cleanup()}});
test('signed-out and unknown states never send anonymous requests',async()=>{for(const status of ['signed-out','unknown'] as const){const h=harness();try{h.setAccount(null,status);await assert.rejects(()=>h.cloud.sync('week'),/登录/);assert.equal(h.calls.length,0)}finally{h.cleanup()}}});
test('response accountKey must match even without an account.changed event',async()=>{const h=harness();try{h.reply(async()=>({accountKey:'opaque-B',body:rank}));await assert.rejects(()=>h.cloud.sync('week'),/更改/);assert.deepEqual(h.store.get().ranks,{})}finally{h.cleanup()}});
test('account event aborts a hung request, clears snapshots, and updates hidden-page state',async()=>{const h=harness();try{await h.cloud.sync('week');h.store.report('opaque-A','week',{code:200,data:{seconds:10}});let start!:()=>void;const ready=new Promise<void>(r=>start=r);h.reply(async()=>{start();return new Promise(()=>{})});const op=h.cloud.sync('week'),rejected=assert.rejects(op,/更改/);await ready;h.setAccount('opaque-B');await rejected;await h.cloud.state();assert.deepEqual(h.store.get().ranks,{});assert.deepEqual(h.store.get().reports,{});assert(!fs.existsSync(path.join(h.dir,'report-week.json')));assert(h.events.some(s=>s.config.accountKey===''));assert(h.calls.at(-1)!.signal.aborted)}finally{h.cleanup()}});
test('silent account change is rechecked before any response is saved',async()=>{const h=harness();try{h.reply(async()=>{h.setAccount('opaque-B','signed-in',false);return {accountKey:'opaque-A',body:rank}});await assert.rejects(()=>h.cloud.sync('week'),/更改/);await h.cloud.state();assert.deepEqual(h.store.get().ranks,{})}finally{h.cleanup()}});
test('first state read after restart does not expose another account snapshot',async()=>{const h=harness();try{h.store.account({accountKey:'opaque-B',nickname:'Other'});h.store.rank('opaque-B','week',rank);const state=await h.cloud.state();assert.deepEqual(state.ranks,{});assert.equal(state.nickname,'')}finally{h.cleanup()}});
test('same-account snapshot survives restart while legacy uid cache is discarded',async()=>{const h=harness();try{await h.cloud.sync('week');const next=new NeteaseStore(h.dir);assert.equal(next.get().ranks.week?.songs[0].plays,7);fs.writeFileSync(path.join(h.dir,'netease.json'),JSON.stringify({version:1,state:{config:{uid:'42'},nickname:'Legacy'}}));const legacy=new NeteaseStore(h.dir);assert.deepEqual(legacy.get().ranks,{});assert.equal(legacy.get().nickname,'')}finally{h.cleanup()}});
test('explicit cancel promptly releases busy lock and late response never writes',async()=>{const h=harness();try{let release!:(v:any)=>void,start!:()=>void;const ready=new Promise<void>(r=>start=r);h.reply(async()=>{start();return new Promise(r=>release=r)});const op=h.cloud.sync('week'),rejected=assert.rejects(op,/取消/);await ready;h.cloud.cancel!();await rejected;release({accountKey:'opaque-A',body:rank});await tick();assert.deepEqual(h.store.get().ranks,{});assert.equal((await h.cloud.connect()).loggedIn,true)}finally{h.cleanup()}});
test('non-cooperative host times out; signal aborts and busy lock releases',async()=>{const h=harness({timeoutMs:20});try{h.reply(()=>new Promise(()=>{}));await assert.rejects(()=>h.cloud.sync('week'),/超时/);assert(h.calls[0].signal.aborted);assert.equal((await h.cloud.connect()).loggedIn,true)}finally{h.cleanup()}});
test('raw errors and messages never echo into UI, RPC or disk',async()=>{const h=harness();try{h.reply(async()=>{throw Object.assign(new Error('MUSIC_U=do-not-echo'),{code:'network'})});await assert.rejects(()=>h.cloud.sync('week'),e=>e instanceof Error&&!e.message.includes('do-not-echo'));await h.cloud.reports();assert(!JSON.stringify(h.rpcCalls).includes('do-not-echo'));assert(!fs.readFileSync(path.join(h.dir,'netease.json'),'utf8').includes('do-not-echo'))}finally{h.cleanup()}});
test('known platform failures have safe, actionable messages',async()=>{for(const code of ['not-signed-in','session-expired','unsupported','vip-required','rate-limited','network','account-changed','aborted','endpoint-denied','permission-denied:platform.netease.read']){const h=harness();try{h.reply(async()=>{throw Object.assign(new Error('unsafe detail'),{code})});await assert.rejects(()=>h.cloud.sync('week'),e=>e instanceof Error&&!e.message.includes('unsafe detail'))}finally{h.cleanup()}}});
test('malformed, oversized and failed responses preserve last successful rank',async()=>{const h=harness();try{await h.cloud.sync('week');for(const body of [null,[],{code:429},{code:200},{code:200,padding:'中'.repeat(1500000)}]){h.reply(async()=>({accountKey:'opaque-A',body}));await assert.rejects(()=>h.cloud.sync('week'));assert.equal(h.store.get().ranks.week?.songs[0].plays,7)}}finally{h.cleanup()}});
test('report partial failures are independent; verified defaults apply only to the matching period',async()=>{const h=harness();try{h.reply(async(_p,e)=>({accountKey:'opaque-A',body:e==='listen_data_total'?{code:403}:{code:200,data:{type:'week',listenTimeDistributionBlock:{blockType:'LISTEN_TIME_DISTRIBUTION_BLOCK',playDuration:12}}}}));const state=await h.cloud.reports();assert(state.reports.total?.error);assert.equal(state.reports.week?.seconds,720);assert(state.reports.month?.error)}finally{h.cleanup()}});
test('clear on logout removes only cloud data; local listening is retained',async()=>{const h=harness();try{await h.cloud.sync('week');fs.writeFileSync(path.join(h.dir,'local-sentinel'),'keep');h.setAccount(null);await h.cloud.clear!();assert.deepEqual((await h.cloud.state()).ranks,{});assert.equal(fs.readFileSync(path.join(h.dir,'local-sentinel'),'utf8'),'keep')}finally{h.cleanup()}});
test('dispose cancels work and removes event listener; no late write',async()=>{const h=harness();try{let start!:()=>void;const ready=new Promise<void>(r=>start=r);h.reply(async()=>{start();return new Promise(()=>{})});const op=h.cloud.sync('week'),rejected=assert.rejects(op,/停用/);await ready;h.cloud.dispose();await rejected;assert.deepEqual(h.store.get().ranks,{})}finally{h.cleanup()}});
test('raw report drops arbitrary strings and credential-like keys recursively',()=>{const h=harness();try{h.store.account({accountKey:'opaque-A',nickname:'Fixture'});h.store.report('opaque-A','week',{code:200,data:{value:12,message:'MUSIC_U=do-not-persist',nested:{session:123,other:'secret',seconds:4}}});const disk=fs.readFileSync(path.join(h.dir,'report-week.json'),'utf8');assert(!disk.includes('MUSIC_U'));assert(!disk.includes('secret'));assert(!disk.includes('session'));assert(disk.includes('seconds'))}finally{h.cleanup()}});
const cloudSong=(id:string):CloudSong=>({id,name:'Title',artists:'Artist',album:'Album',cover:null,plays:3});
const dto=(id:string,source='netease'):Song=>({id,source,title:'Title',artist:'Artist',album:'Album',ref:'fixture'});
function playbackHarness(items:Song[]){let queue=items;const calls:string[]=[];return {calls,host:{getState:()=>({song:null}),getQueue:({offset,limit}:{offset:number;limit:number})=>({length:queue.length,items:queue.slice(offset,offset+limit).map(song=>({song:{...song,ref:Math.random().toString()}}))}),playSong:async(song:Song)=>{calls.push('play:'+song.id);queue=[...queue].reverse();return true},enqueue:(song:Song)=>{calls.push('queue:'+song.id);return true}}}}
test('cloud playback matches source + id and refreshes public handles',async()=>{const h=playbackHarness([dto('1','local'),dto('2'),dto('1')]);assert.deepEqual(await playCloudSongs(h.host,[cloudSong('1'),cloudSong('2'),cloudSong('3')],'2'),{added:2,missing:1});assert.deepEqual(h.calls,['play:2','queue:1'])});
test('missing selected song and external Stage do not mutate playback',async()=>{const h=playbackHarness([dto('1','local'),dto('2')]);await assert.rejects(()=>playCloudSongs(h.host,[cloudSong('1')],'1'),/原队列未更改/);const host={...h.host,getQueue:(o:{offset:number;limit:number})=>({...h.host.getQueue(o),kind:'stage'})};await assert.rejects(()=>playCloudSongs(host,[cloudSong('2')],'2'),/退出外部 Stage/);assert.equal(h.calls.length,0)});

test('old RPC write completes before account invalidation, never after it',async()=>{
 const h=harness();let release!:()=>void,start!:()=>void;const ready=new Promise<void>(r=>start=r);const original=h.host.rpc.call;
 h.host.rpc.call=async<T>(name:string,...args:any[]):Promise<T>=>{if(name==='netease.rank'){start();await new Promise<void>(r=>release=r)}return original<T>(name,...args)};
 try{const op=h.cloud.sync('week'),rejected=assert.rejects(op,/更改/);await ready;h.setAccount('opaque-B');release();await rejected;await h.cloud.state();assert.deepEqual(h.store.get().ranks,{});await h.cloud.connect();assert.equal(h.store.get().config.accountKey,'opaque-B')}finally{h.cleanup()}
});
test('config from previous account cannot overwrite a new account mapping',async()=>{
 const h=harness();try{await h.cloud.connect();const previous=h.store.get().config;h.setAccount('opaque-B');await assert.rejects(()=>h.cloud.configure(previous),/更改/);assert.deepEqual(h.store.get().config.mappings,{})}finally{h.cleanup()}
});
test('account event clears cache even before page first asks for state',async()=>{
 const h=harness();try{h.store.account({accountKey:'opaque-A',nickname:'Old'});h.store.rank('opaque-A','week',rank);h.setAccount(null);await h.cloud.state();assert.deepEqual(h.store.get().ranks,{})}finally{h.cleanup()}
});
test('capability errors are redacted rather than exposing host exception text',async()=>{const h=harness();try{(h.host.experimental['platform.raw'] as any).describe=()=>{throw new Error('MUSIC_U=hidden')};await assert.rejects(()=>h.cloud.sync('week'),e=>e instanceof Error&&!e.message.includes('hidden'));assert.equal(h.calls.length,0)}finally{h.cleanup()}});
test('disposed service rejects clear without issuing new RPC',async()=>{const h=harness();try{h.cloud.dispose();const count=h.rpcCalls.length;await assert.rejects(()=>h.cloud.clear!(),/停用/);assert.equal(h.rpcCalls.length,count)}finally{h.cleanup()}});
