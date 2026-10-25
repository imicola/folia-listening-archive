import {useSessionState} from './session';
import React,{useEffect,useRef,useState} from 'react';
import {durationCandidates,selectDurationField,cloudGroups,type CloudGroup,type CloudKind,type CloudService,type CloudState,type CloudScope,type Metric,type CloudConfig} from '../core/netease';
import type {Theme} from './host';
import {Icon,Modal} from './detail';
import {durationText} from './charts';
import {ArchiveCanvas,type CanvasHandle} from './canvas';
import {ArtImage} from './artwork';
import type {Artwork} from '../core/model';
const metricLabels={total:'累计收听',week:'本周收听',month:'本月收听'};
export function CloudArchive({service,theme,sourceControl,preview,low}:{service:CloudService;theme:Theme;sourceControl:React.ReactNode;preview?:boolean;low?:boolean}){
 const [state,setState]=useState<CloudState|null>(null),[tab,setTab]=useSessionState<'rank'|'time'>('cloud.tab','rank'),[scope,setScope]=useSessionState<CloudScope>('cloud.scope','week'),[search,setSearch]=useSessionState('cloud.search',''),[page,setPage]=useState(0);
 const [settings,setSettings]=useState(false),[config,setConfig]=useState<CloudConfig|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const [kind,setKind]=useSessionState<CloudKind>('cloud.kind','songs'),[detail,setDetail]=useState<CloudGroup|null>(null);
 const canvas=useRef<CanvasHandle>(null);const reduced=low||theme.animationIntensity==='none'||(typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);const alive=useRef(true),generation=useRef(0);
 useEffect(()=>{
  alive.current=true;let accountKey:string|undefined;
  const receive=(s:CloudState)=>{if(alive.current){if(accountKey!==s.config.accountKey)setDetail(null);accountKey=s.config.accountKey;setState(s);setConfig(s.config)}};
  const off=service.subscribe?.(receive);
  service.state().then(receive).catch(e=>{if(alive.current)setError(e instanceof Error?e.message:'操作未完成，请重试')});
  return()=>{alive.current=false;generation.current++;off?.()};
 },[service]);
 const task=async(fn:()=>Promise<CloudState>)=>{const g=++generation.current;setBusy(true);setError('');try{const s=await fn();if(alive.current&&g===generation.current){setState(s);setConfig(s.config);setPage(0)}}catch(e){if(alive.current&&g===generation.current){setError(e instanceof Error?e.message:'操作未完成，请重试');try{const s=await service.state();if(alive.current&&g===generation.current){setState(s);setConfig(s.config)}}catch{}}}finally{if(alive.current&&g===generation.current)setBusy(false)}};

 const rank=state?.ranks[scope],groups=cloudGroups(rank?.songs||[],tab==='time'?'songs':kind).filter(s=>`${s.name} ${s.subtitle}`.toLocaleLowerCase().includes(search.toLocaleLowerCase())),shown=groups,plays=rank?.songs.reduce((n,s)=>n+s.plays,0)||0;
 const style={'--bg':theme.backgroundColor,'--ink':theme.primaryColor,'--muted':theme.secondaryColor,'--accent':theme.accentColor,'--folium-font':theme.fontStack||theme.fontFamily||"'Segoe UI','Microsoft YaHei',sans-serif"} as React.CSSProperties;
 const openSettings=()=>{setConfig(state?.config||null);setSettings(true)};
 const startCloud=async(id:string)=>{if(busy)return;setBusy(true);setError('');try{if(!service.play)throw new Error('当前环境不支持播放');const result=await service.play((rank?.songs||[]).filter(s=>groups.some(g=>g.songs.some(t=>t.id===s.id))),id);if(alive.current)setError(`${result.preview?'示例模式 · ':''}已播放并排队 ${result.added} 首${result.missing?`，${result.missing} 首不在当前会话中，未加入`:''}；原队列保留`)}catch(e){if(alive.current)setError(e instanceof Error?e.message:'操作未完成，请重试')}finally{if(alive.current)setBusy(false)}};
 const openSong=(id:string)=>{setDetail(null);void startCloud(id)};
 return <div className={`archive-root dense-mode cloud-mode ${theme.isDaylight?'daylight':'night'} ${reduced?'low-motion':''}`} style={style}>
  <ArchiveCanvas reduced={reduced} ref={canvas} count={shown.length} identity={scope+'-'+kind+'-'+search} label="网易云排行画布" render={(i,expanded,focus)=>{const g=shown[i];const s=g.songs[0],songMode=tab==='time'||kind==='songs',open=()=>setDetail(g);return <article key={g.key} className={`cover-window cover-window-${i} ${s.cover?'with-art':'missing-art'}`}><button className="window-primary" aria-label={`${expanded?'收起聚焦':'聚焦'} ${g.name}`} onClick={focus}><span className="window-art">{preview&&(s as typeof s&{previewArt?:Artwork}).previewArt?<ArtImage art={(s as typeof s&{previewArt?:Artwork}).previewArt}/>:s.cover?<img className="art-image" src={s.cover} alt="" loading="lazy" onError={e=>{e.currentTarget.style.display='none'}}/>:<span className="no-cover"><b>{g.name.slice(0,1)}</b><small>暂无封面</small></span>}</span><span className="window-shade"/><span className="window-rank">{String(page*25+i+1).padStart(2,'0')} · {g.plays}次播放</span><span className="window-copy"><strong>{g.name}</strong><span>{g.subtitle}</span><span className="window-facts">{songMode?s.album||'网易云音乐':'当前榜单内的歌曲贡献'} · {songMode?'点击封面聚焦':'查看贡献'} ↗</span></span><span className="window-inner-border"/></button><span className="window-actions"><button aria-label={`播放榜单，从 ${g.name} 开始`} onClick={()=>void startCloud(s.id)}>▷</button><button onClick={open} title="查看" aria-label={`查看 ${g.name}`}>↗</button></span></article>}}>
    <section className="info-ribbon" aria-label="网易云听歌档案">
     <header className="ribbon-header">{sourceControl}<nav aria-label="网易云档案板块"><button className={tab==='rank'?'active':''} onClick={()=>{setTab('rank');setPage(0)}}>听歌排行</button><button className={tab==='time'?'active':''} onClick={()=>{setTab('time');setPage(0)}}>听歌时长</button></nav><span className="ribbon-local">{preview?'示例数据':state?.nickname||'沿用 Folia 登录'}</span><button className="ribbon-settings" aria-label="网易云连接设置" onClick={openSettings}><Icon name="settings" size={18}/></button></header>
     <div className="ribbon-main"><div className="ribbon-title"><p>{tab==='rank'?(scope==='week'?'最近一周 · 网易云平台排行':'所有时间 · 网易云平台排行'):'网易云平台报告'}</p><h1>{tab==='rank'?'云端的偏爱':'听见的时间'}</h1></div><div className="ribbon-metrics"><span><strong>{rank?plays:'—'}</strong>榜内播放</span><span><strong>{rank?.songs.length??'—'}</strong>榜内歌曲</span><span><strong>{rank?cloudGroups(rank.songs,'artists').length:'—'}</strong>榜内歌手</span><span><strong>{state?.nickname||'待连接'}</strong>{state?.loggedIn?'最近已验证':'上次保存的账号'}</span></div><div className="ribbon-play"><button disabled={busy} onClick={()=>void task(()=>service.connect())}>刷新登录状态</button><button className="play-feature" disabled={busy||!state} onClick={()=>void task(()=>tab==='rank'?service.sync(scope):service.reports())}>{busy?'同步中…':tab==='rank'?'同步当前榜单':'同步时长报告'}</button></div></div>
     {tab==='rank'&&<div className="ribbon-controls"><div className="ribbon-period">{([['week','最近一周'],['all','所有时间']] as const).map(([id,label])=><button key={id} className={scope===id?'active':''} aria-pressed={scope===id} onClick={()=>{setScope(id);setPage(0)}}>{label}</button>)}</div><div className="ribbon-entities">{([["songs","歌曲"],["artists","歌手"],["albums","专辑"]] as const).map(([id,label])=><button key={id} className={kind===id?"active":""} onClick={()=>{setKind(id);setPage(0)}}>{label}</button>)}</div><label className="ribbon-search"><Icon name="search" size={13}/><input aria-label="搜索网易云排行" placeholder="寻找一个名字" value={search} onChange={e=>{setSearch(e.target.value);setPage(0)}}/></label><span className="cloud-sync-label">{rank?`同步于 ${new Date(rank.syncedAt).toLocaleString('zh-CN')}`:'尚未同步'}</span></div>}
     <p className="cloud-access-note" role="note">经 Folia 官方受控接口读取 · 需要 Folium 1.7。同步由你主动触发。</p>
     {busy&&service.cancel&&<button className="cloud-cancel" onClick={()=>service.cancel?.()}>取消同步</button>}
     {error&&<p className="ribbon-error" role="status">{error}</p>}
     {tab==='rank'&&!shown.length&&<div className="cloud-empty"><span className="cloud-glyph">♫</span><h2>{search?'没有找到这个名字':rank?'当前榜单没有歌曲':'把云端的偏爱带到这里'}</h2><p>{search?'试试歌名、歌手或专辑。':rank?'这是平台返回的空榜单；不代表从未听歌。':'在 Folia 首页登录网易云，再同步这里的听歌排行。'}</p>{!rank&&<button disabled={busy} onClick={()=>void task(()=>service.sync(scope))}>读取 Folia 登录并同步 ↗</button>}</div>}
     {tab==='time'&&<div className="cloud-reports">{(['total','week','month'] as Metric[]).map(metric=>{const r=state?.reports[metric];return <section key={metric}><p>{metricLabels[metric]}</p><h2>{r?.seconds!=null?durationText(r.seconds):r?.fields.length?'时长单位待确认':'尚未取得时长'}</h2><span>{r?.periodStart&&r?.periodEnd?`${new Date(r.periodStart).toLocaleDateString("zh-CN")}—${new Date(r.periodEnd).toLocaleDateString("zh-CN")} · `:""}{r?.seconds!=null?`同步于 ${new Date(r.syncedAt).toLocaleString('zh-CN')}`:r?.fields.length?'报告已取得，需确认时长字段及单位':'等待平台提供报告'}</span>{r?.error&&<p className="cloud-report-error">{r.seconds!=null?'本次同步失败，显示上次结果。 ':''}{r.error}</p>}{!!r?.fields.length&&<button onClick={openSettings}>确认报告字段 ↗</button>}</section>})}<p className="cloud-report-note">仅展示平台返回的汇总。周、月沿用网易云口径；本版未接入逐日明细图表，不生成逐次播放轨迹。</p></div>}
    </section>
   <footer className="dense-footer"><span>听歌档案 · 网易云{preview?' · 示例':''}</span><span>榜单为平台快照 · 与 Folia 本机记录分别保存</span></footer>
  </ArchiveCanvas>
  {detail&&<Modal title={detail.name+" · 榜内歌曲贡献"} onClose={()=>setDetail(null)}><p className="cloud-intro">仅汇总本次取得的网易云榜单歌曲；合唱分别归属各位歌手。</p><div className="cloud-contributions">{detail.songs.map(s=><button key={s.id} onClick={()=>openSong(s.id)}><span>{s.name}<small>{s.artists}</small></span><strong>{s.plays} 次 ↗</strong></button>)}</div></Modal>}
  {settings&&<Modal title="网易云连接与报告" className="settings-sheet cloud-settings" onClose={()=>setSettings(false)}>
   <div className="cloud-intro"><h3>沿用 Folia 的网易云登录</h3><p>先在 Folia 首页登录网易云，再点击下方按钮确认账号。无需额外服务或再次扫码。这里只读取当前会话，不更改 Folia 的登录状态。</p><p>当前账号：{state?.nickname||'尚未确认'}</p><button disabled={busy} onClick={()=>void task(()=>service.connect())}>{busy?'读取中…':'刷新 Folia 登录状态'}</button></div>
   {error&&<p role="alert" className="ribbon-error">{error}</p>}
   <details className="cloud-help"><summary>连接方式与兼容性</summary><p>通过官方账号接口和实验性平台读取接口接入，仅申请网易云读取权限。凭据由宿主管理；模组不接触 Cookie、Token 或本机端口。本包需要 Folium 1.7，旧稳定版请继续使用听歌档案 v1.2.4。请求支持超时和取消；换号会清除旧账号云端快照。实验接口返回结构可能随 Folia 更新变化。</p></details>
   {service.clear&&<div className="cloud-help"><button disabled={busy} onClick={()=>void task(()=>service.clear!())}>清除网易云快照（不影响本机档案）</button><p>仅清除模组保存的云端榜单、报告和单位映射，不会退出 Folia 的网易云登录。</p></div>}
   {config&&(['total','week','month'] as Metric[]).some(m=>state?.reports[m]?.fields.length)&&<details className="cloud-help"><summary>时长报告字段与单位</summary>
    <p>已核对的主时长字段默认采用累计“秒”、周／月“分钟”。手动设置优先；切换字段需重新选择单位。时间戳、天数、次数和睡眠分项不代替总时长，未知字段不猜单位。</p>
    {(['total','week','month'] as Metric[]).map(m=>{
     const r=state?.reports[m];if(!r?.fields.length)return null;
     const fields=durationCandidates(m,r.fields),mapping=config.mappings[m];
     if(!fields.length)return <div className="cloud-mapping" key={m}><strong>{metricLabels[m]}</strong><p>平台未返回可识别的听歌时长字段；保持未知，不用时间戳、天数或次数代替。</p></div>;
     const selected=fields.some(f=>f.path===mapping?.path)?mapping!.path:'';
     return <div className="cloud-mapping" key={m}><strong>{metricLabels[m]}</strong>
      <label>时长字段<select aria-label={metricLabels[m]+'字段'} value={selected} onChange={e=>setConfig({...config,mappings:{...config.mappings,[m]:selectDurationField(mapping,e.target.value)}})}><option value="">未选择</option>{fields.map(f=><option key={f.path} value={f.path}>{f.path} = {f.value}</option>)}</select></label>
      <label>单位<select aria-label={metricLabels[m]+'单位'} disabled={!selected} value={mapping?.unit||''} onChange={e=>{if(mapping)setConfig({...config,mappings:{...config.mappings,[m]:{...mapping,unit:e.target.value?e.target.value as 'seconds'|'minutes'|'milliseconds':null}}})}}><option value="">请选择单位</option><option value="seconds">秒</option><option value="minutes">分钟</option><option value="milliseconds">毫秒</option></select></label>
     </div>;
    })}
    <div className="cloud-mapping-actions"><button className="primary-button" disabled={busy||(['total','week','month'] as Metric[]).some(m=>!!config.mappings[m]&&!config.mappings[m]?.unit)} onClick={()=>void task(()=>service.configure(config))}>保存确认的字段与单位</button></div>
   </details>}
  </Modal>}
 </div>;
}
