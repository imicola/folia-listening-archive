import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {durationCandidates,selectDurationField,cloudGroups,knownReportMapping,normalizeRank,numericFields,mappedSeconds} from '../src/core/netease';
import {NeteaseStore,reportData} from '../src/main/netease';
const raw=(plays=7)=>({code:200,weekData:[{playCount:plays,song:{id:123,name:'曲目',ar:[{name:'歌手'}],al:{name:'专辑',picUrl:'http://p1.music.126.net/cover.jpg'}}}]});
function fixture(){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'netease-'));const store=new NeteaseStore(dir);store.account({accountKey:'42',nickname:'测试账号'});return {dir,store,cleanup:()=>fs.rmSync(dir,{recursive:true,force:true})}}
test('榜单按平台次数保存，封面仅接同源音乐 CDN；歌曲长度不变成听歌时长',()=>{const r=normalizeRank(raw(),'42','week');assert.equal(r.songs[0].plays,7);assert.equal(r.songs[0].cover,'https://p1.music.126.net/cover.jpg');assert.equal('seconds' in r.songs[0],false);const bad=raw();bad.weekData[0].song.al.picUrl='https://unrelated.example/cover';assert.equal(normalizeRank(bad,'42','week').songs[0].cover,null)});
test('错误、缺失结构和异常次数不被解释为空榜',()=>{assert.throws(()=>normalizeRank({code:403},'42','week'));assert.throws(()=>normalizeRank({code:200},'42','week'));assert.throws(()=>normalizeRank(raw(-1),'42','week'));assert.deepEqual(normalizeRank({code:200,weekData:[]},'42','week').songs,[])});
test('歌手和专辑仅汇总榜内歌曲，合唱分别归属且同名不同 ID 不合并',()=>{const a=normalizeRank(raw(),'42','week').songs[0];const b={...a,id:'124',plays:3,artistItems:[{id:'B',name:'同名歌手'}],albumId:'B'};a.artistItems=[{id:'A',name:'同名歌手'},{id:'C',name:'合唱歌手'}];a.albumId='A';const artists=cloudGroups([a,b],'artists');assert.equal(artists.length,3);assert.deepEqual(artists.map(g=>g.plays),[7,7,3]);assert.equal(cloudGroups([a,b],'albums').length,2);assert.equal(cloudGroups([a,b],'songs')[0].songs[0].id,a.id)});
test('报告单位必须明确选择，缺字段不补零',()=>{const f=numericFields({listenTime:60000,other:{count:10}});assert.equal(mappedSeconds(f),null);assert.equal(mappedSeconds(f,{path:'data.listenTime',unit:'milliseconds'}),60);assert.equal(mappedSeconds(f,{path:'data.listenTime',unit:'seconds'}),60000);assert.equal(mappedSeconds(f,{path:'data.missing',unit:'seconds'}),null)});
test('已核对的主时长字段采用累计秒、周月分钟，错周期仍拒绝',()=>{const data={type:'week',listenTimeDistributionBlock:{blockType:'LISTEN_TIME_DISTRIBUTION_BLOCK',playDuration:120}};const m=knownReportMapping('week',data);assert.equal(m?.unit,'minutes');assert.equal(mappedSeconds(numericFields(data),m),7200);assert.deepEqual(knownReportMapping('total',{totalDuration:600}),{path:'data.totalDuration',unit:'seconds'});assert.throws(()=>knownReportMapping('month',data),/周期/)});
test('主进程拒绝错配的月报，不写入周数据',()=>{const f=fixture();try{assert.throws(()=>f.store.report('42','month',{code:200,data:{type:'week',listenTimeDistributionBlock:{playDuration:120}}}),/周期/);assert.equal(f.store.get().reports.month,undefined)}finally{f.cleanup()}});
test('原始报告保存前递归移除凭据字段',()=>{assert.deepEqual(reportData({listenTime:5,cookie:'secret',nested:{accessToken:'secret',seconds:2},rows:[{authorization:'secret',value:1}]}),{listenTime:5,nested:{seconds:2},rows:[{value:1}]})});
test('成功快照可重启恢复，失败同步不覆盖；账号切换不混合',()=>{const f=fixture();try{f.store.rank('42','week',raw());assert.throws(()=>f.store.rank('42','week',{code:403}));const restarted=new NeteaseStore(f.dir);assert.equal(restarted.get().ranks.week?.songs[0].plays,7);assert.equal(restarted.get().loggedIn,false);f.store.account({accountKey:'99',nickname:'另一账号'});assert.deepEqual(f.store.get().ranks,{});assert.throws(()=>f.store.rank('42','week',raw()))}finally{f.cleanup()}});
test('时长映射保存、报告失败保留结果，响应变更后退回未识别状态',()=>{const f=fixture();try{f.store.report('42','week',{code:200,data:{listenTime:60000}});assert.equal(f.store.get().reports.week?.seconds,null);f.store.configure({...f.store.get().config,mappings:{week:{path:'data.listenTime',unit:'milliseconds'}}});assert.equal(f.store.get().reports.week?.seconds,60);f.store.report('42','week',null,'暂不可用');assert.equal(f.store.get().reports.week?.seconds,60);assert.equal(f.store.get().reports.week?.error,'暂不可用');f.store.report('42','week',{code:200,data:{renamed:4}});assert.equal(f.store.get().reports.week?.seconds,null)}finally{f.cleanup()}});


test('时长候选排除时间戳、天数、次数和睡眠分项，仅选当前周期主时长',()=>{
 const fields=numericFields({startTime:1700000000000,endTime:1700600000000,totalDuration:1000,listenTimeDistributionBlock:{playDuration:20,listenDays:3,sleepTdBlock:{sleepPlayDuration:5}},weekTodayListenBlock:{songCount:8,redCount:2}});
 assert.deepEqual(durationCandidates('total',fields),[{path:'data.totalDuration',value:1000}]);
 for(const metric of ['week','month'] as const)assert.deepEqual(durationCandidates(metric,fields),[{path:'data.listenTimeDistributionBlock.playDuration',value:20}]);
 assert.deepEqual(durationCandidates('week',numericFields({startTime:1700000000000,listenDays:2,songCount:5,listenTimeDistributionBlock:{sleepTdBlock:{sleepPlayDuration:5}}})),[]);
});
test('零时长仍可选，未知结构和无效值不伪装为时长',()=>{
 assert.deepEqual(durationCandidates('total',[{path:'data.totalDuration',value:0}]),[{path:'data.totalDuration',value:0}]);
 assert.deepEqual(durationCandidates('total',[{path:'data.totalDuration',value:NaN},{path:'data.totalDuration',value:-1},{path:'data.totalDuration',value:Infinity},{path:'data.count',value:4}]),[]);
 assert.deepEqual(durationCandidates('week',[{path:'data.listenTime',value:10}]),[{path:'data.listenTime',value:10}]);
});
test('新字段必须确认单位，切换字段不能继承原单位',()=>{
 const selected=selectDurationField(undefined,'data.totalDuration');assert.equal(selected?.unit,null);
 assert.equal(mappedSeconds([{path:'data.totalDuration',value:100}],selected),null);
 assert.deepEqual(selectDurationField({path:'data.totalDuration',unit:'seconds'},'data.totalDuration'),{path:'data.totalDuration',unit:'seconds'});
 assert.equal(selectDurationField({path:'data.duration',unit:'milliseconds'},'data.totalDuration')?.unit,null);
 assert.equal(selectDurationField({path:'data.duration',unit:'seconds'},''),undefined);
});
test('主进程拒绝时间戳、天数、次数和未确认单位的映射',()=>{
 const f=fixture();try{
  f.store.report('42','week',{code:200,data:{startTime:1700000000000,listenDays:2,songCount:7,listenTimeDistributionBlock:{playDuration:10}}});
  for(const path of ['data.startTime','data.listenDays','data.songCount'])assert.throws(()=>f.store.configure({...f.store.get().config,mappings:{week:{path,unit:'seconds'}}}),/时长字段/);
  assert.throws(()=>f.store.configure({...f.store.get().config,mappings:{week:{path:'data.listenTimeDistributionBlock.playDuration',unit:null}}}),/单位/);
  assert.equal(f.store.get().reports.week?.seconds,600);
  const configured=f.store.configure({...f.store.get().config,mappings:{week:{path:'data.listenTimeDistributionBlock.playDuration',unit:'minutes'}}});assert.equal(configured.reports.week?.seconds,600);
 }finally{f.cleanup()}
});
test('旧缓存误选时间戳时不显示巨额听歌时长，历史原始字段保留',()=>{
 const f=fixture();try{
  f.store.report('42','total',{code:200,data:{startTime:1700000000000,totalDuration:100}});
  const file=path.join(f.dir,'netease.json'),saved=JSON.parse(fs.readFileSync(file,'utf8'));
  saved.state.config.mappings.total={path:'data.startTime',unit:'seconds'};saved.state.reports.total.seconds=1700000000000;
  fs.writeFileSync(file,JSON.stringify(saved));const reopened=new NeteaseStore(f.dir);
  assert.equal(reopened.get().reports.total?.seconds,null);assert(reopened.get().reports.total?.fields.some(field=>field.path==='data.startTime'));
 }finally{f.cleanup()}
});


test('仅匹配已确认主字段，未知字段/字符串/负数/非有限值不采用默认单位',()=>{
 for(const value of ['60',-1,NaN,Infinity,null,undefined]){
  assert.equal(knownReportMapping('total',{totalDuration:value}),undefined);
  assert.equal(knownReportMapping('week',{listenTimeDistributionBlock:{playDuration:value}}),undefined);
 }
 assert.equal(knownReportMapping('total',{duration:60}),undefined);
 assert.equal(knownReportMapping('month',{listenTimeDistributionBlock:{sleepTdBlock:{sleepPlayDuration:60}}}),undefined);
 assert.equal(knownReportMapping('week',{listenTime:60}),undefined);
 assert.equal(knownReportMapping('month',[]),undefined);
 assert.throws(()=>knownReportMapping('week',{listenTimeDistributionBlock:{blockType:'OTHER',playDuration:10}}),/结构/);
});
test('新同步自动应用已确认默认单位，零值有效，报告字段变化保持未知',()=>{
 const f=fixture();try{
  f.store.report('42','total',{code:200,data:{totalDuration:600}});assert.equal(f.store.get().reports.total?.seconds,600);
  f.store.report('42','week',{code:200,data:{type:'week',listenTimeDistributionBlock:{playDuration:3}}});assert.equal(f.store.get().reports.week?.seconds,180);
  f.store.report('42','month',{code:200,data:{type:'month',listenTimeDistributionBlock:{playDuration:0}}});assert.equal(f.store.get().reports.month?.seconds,0);
  f.store.report('42','week',{code:200,data:{type:'week',renamedDuration:3}});assert.equal(f.store.get().reports.week?.seconds,null);
 }finally{f.cleanup()}
});
test('已有手动单位优先于默认映射，不因再次同步被覆盖',()=>{
 const f=fixture();try{
  f.store.report('42','total',{code:200,data:{totalDuration:60}});
  f.store.configure({...f.store.get().config,mappings:{total:{path:'data.totalDuration',unit:'milliseconds'}}});
  f.store.report('42','total',{code:200,data:{totalDuration:120}});
  assert.equal(f.store.get().config.mappings.total?.unit,'milliseconds');assert.equal(f.store.get().reports.total?.seconds,.12);
 }finally{f.cleanup()}
});
