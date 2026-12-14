import { useSessionState } from './session';
import React, { useEffect, useRef, useState } from 'react';
import {
  durationCandidates,
  selectDurationField,
  cloudGroups,
  type CloudGroup,
  type CloudKind,
  type CloudService,
  type CloudState,
  type CloudScope,
  type Metric,
  type CloudConfig,
} from '../core/netease';
import type { Theme } from './host';
import { Icon, Modal } from './detail';
import { durationText } from './charts';
import { ArchiveCanvas, type CanvasHandle } from './canvas';
import { ArtImage } from './artwork';
import type { Artwork } from '../core/model';

const metricLabels: Record<Metric, string> = { total: '累计收听', week: '本周收听', month: '本月收听' };

export function CloudArchive({
  service,
  theme,
  sourceControl,
  preview,
  low,
  onBack,
}: {
  service: CloudService;
  theme: Theme;
  sourceControl: React.ReactNode;
  preview?: boolean;
  low?: boolean;
  onBack?: () => void;
}) {
  const [state, setState] = useState<CloudState | null>(null);
  const [scope, setScope] = useSessionState<CloudScope>('cloud.scope', 'week');
  const [search, setSearch] = useSessionState('cloud.search', '');
  const [kind, setKind] = useSessionState<CloudKind>('cloud.kind', 'songs');
  const [collapsed, setCollapsed] = useSessionState('cloud.seam.collapsed', false);

  const [settings, setSettings] = useState(false);
  const [config, setConfig] = useState<CloudConfig | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [detail, setDetail] = useState<CloudGroup | null>(null);

  const canvas = useRef<CanvasHandle>(null);
  const reduced =
    low ||
    theme.animationIntensity === 'none' ||
    (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const alive = useRef(true);
  const generation = useRef(0);

  useEffect(() => {
    alive.current = true;
    let accountKey: string | undefined;
    const receive = (s: CloudState) => {
      if (alive.current) {
        if (accountKey !== s.config.accountKey) setDetail(null);
        accountKey = s.config.accountKey;
        setState(s);
        setConfig(s.config);
      }
    };
    const off = service.subscribe?.(receive);
    service
      .state()
      .then(receive)
      .catch(e => {
        if (alive.current) setError(e instanceof Error ? e.message : '操作未完成，请重试');
      });
    return () => {
      alive.current = false;
      generation.current++;
      off?.();
    };
  }, [service]);

  const task = async (fn: () => Promise<CloudState>) => {
    const g = ++generation.current;
    setBusy(true);
    setError('');
    try {
      const s = await fn();
      if (alive.current && g === generation.current) {
        setState(s);
        setConfig(s.config);
      }
    } catch (e) {
      if (alive.current && g === generation.current) {
        setError(e instanceof Error ? e.message : '操作未完成，请重试');
        try {
          const s = await service.state();
          if (alive.current && g === generation.current) {
            setState(s);
            setConfig(s.config);
          }
        } catch {}
      }
    } finally {
      if (alive.current && g === generation.current) setBusy(false);
    }
  };

  const rank = state?.ranks[scope];
  const groups = cloudGroups(rank?.songs || [], kind).filter(s =>
    `${s.name} ${s.subtitle}`.toLocaleLowerCase().includes(search.toLocaleLowerCase())
  );
  const plays = rank?.songs.reduce((n, s) => n + s.plays, 0) || 0;
  const maxReportSec = Math.max(1, ...(['total', 'week', 'month'] as Metric[]).map(m => state?.reports[m]?.seconds || 0));

  const style = {
    '--bg': theme.backgroundColor,
    '--ink': theme.primaryColor,
    '--muted': theme.secondaryColor,
    '--accent': theme.accentColor,
    '--folium-accent': theme.accentColor,
    '--folium-font': theme.fontStack || theme.fontFamily || "'Segoe UI','Microsoft YaHei',sans-serif",
  } as React.CSSProperties;

  const openSettings = () => {
    setConfig(state?.config || null);
    setSettings(true);
  };

  const startCloud = async (id: string) => {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      if (!service.play) throw new Error('当前环境不支持播放');
      const result = await service.play(
        (rank?.songs || []).filter(s => groups.some(g => g.songs.some(t => t.id === s.id))),
        id
      );
      if (alive.current)
        setError(
          `${result.preview ? '示例模式 · ' : ''}已播放并排队 ${result.added} 首${result.missing ? `，${result.missing} 首不在当前会话中，未加入` : ''}；原队列保留`
        );
    } catch (e) {
      if (alive.current) setError(e instanceof Error ? e.message : '操作未完成，请重试');
    } finally {
      if (alive.current) setBusy(false);
    }
  };

  const openSong = (id: string) => {
    setDetail(null);
    void startCloud(id);
  };

  return (
    <div className={`archive-root dense-mode cloud-mode ${theme.isDaylight ? 'daylight' : 'night'} ${reduced ? 'low-motion' : ''}`} style={style}>
      <ArchiveCanvas
        reduced={reduced}
        ref={canvas}
        count={groups.length}
        identity={`${scope}-${kind}-${search}`}
        label="网易云听歌档案倾斜密铺封面墙"
        seamTitle="网易云档案"
        seamSubtitle={scope === 'week' ? '最近一周' : '所有时间'}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        render={(i, expanded, focus) => {
          const g = groups[i];
          const s = g.songs[0];
          const songMode = kind === 'songs';
          const rankNo = String(i + 1).padStart(2, '0');
          return (
            <article key={g.key} className={`cover-window cover-window-${i} ${s.cover ? 'with-art' : 'missing-art'} ${expanded ? 'is-expanded' : ''}`}>
              <button type="button" className="window-primary" aria-label={`${expanded ? '收起聚焦' : '聚焦'} ${g.name}`} onClick={focus}>
                <span className="window-art">
                  {preview && (s as typeof s & { previewArt?: Artwork }).previewArt ? (
                    <ArtImage art={(s as typeof s & { previewArt?: Artwork }).previewArt} />
                  ) : s.cover ? (
                    <img
                      className="art-image"
                      src={s.cover}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      onError={e => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <span className="no-cover">
                      <b>{g.name.slice(0, 1)}</b>
                      <small>暂无封面</small>
                    </span>
                  )}
                </span>
                <span className="window-tint" aria-hidden="true" />
                <span className="window-shade" aria-hidden="true" />
                <span className="window-rank">{expanded ? `${rankNo} · ${g.plays}次播放` : rankNo}</span>
                <span className="window-copy">
                  <strong>{g.name}</strong>
                  <span>{g.subtitle}</span>
                  <span className="window-facts">
                    <b>{g.plays}次</b>
                    <i />
                    <span>{songMode ? s.album || '网易云音乐' : `${g.songs.length}首入榜`}</span>
                  </span>
                </span>
              </button>
              <span className="window-actions">
                <button type="button" className="is-primary-action" aria-label={`播放榜单，从 ${g.name} 开始`} onClick={() => void startCloud(s.id)}>
                  <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 2.5 13 8l-9 5.5Z" fill="currentColor" />
                  </svg>
                  <span>播放</span>
                </button>
                <button type="button" onClick={() => setDetail(g)} title="查看详情" aria-label={`查看 ${g.name}`}>
                  <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>贡献</span>
                </button>
              </span>
            </article>
          );
        }}
      >
        <section className="archive-poster" aria-label="网易云听歌档案海报">
          <div className="poster-ground" aria-hidden="true">
            <div className="poster-paper" />
            <div className="poster-hatch" />
            <div className="poster-dots" />
            <div className="poster-ghost">{scope === 'week' ? '7D' : '∞'}</div>
          </div>

          <div className="poster-ui">
            <div className="poster-upper">
              <header className="poster-topbar">
                <div className="poster-top-left">
                  {onBack && (
                    <button
                      type="button"
                      className="poster-back-btn"
                      onClick={onBack}
                      aria-label="返回 Folia 书库"
                      title="返回书库"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                  )}
                  {sourceControl}
                </div>
                <div className="poster-top-right">
                  <div className="poster-period-tabs" role="group" aria-label="榜单范围">
                    {(
                      [
                        ['week', '本周'],
                        ['all', '总榜'],
                      ] as const
                    ).map(([id, label]) => (
                      <button type="button" key={id} className={scope === id ? 'active' : ''} aria-pressed={scope === id} onClick={() => setScope(id)}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="seam-topbar-actions">
                    <button
                      type="button"
                      className="seam-icon-btn"
                      disabled={busy}
                      onClick={() => void task(() => service.connect())}
                      aria-label="刷新 Folia 登录状态"
                      title="刷新登录状态"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                        <path d="M21 3v6h-6" />
                      </svg>
                    </button>
                    <button type="button" className="seam-icon-btn" aria-label="网易云连接设置" title="连接与字段设置" onClick={openSettings}>
                      <Icon name="settings" size={14} />
                    </button>
                    <button type="button" className="seam-icon-btn" aria-label="收起信息栏" title="收起为书脊" onClick={() => setCollapsed(true)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </header>

              {/* Mounted Cloud Duration Print Plate */}
              <div className="poster-matrix-stage">
                <span className="poster-corners" aria-hidden="true">
                  <i className="is-tl" />
                  <i className="is-tr" />
                  <i className="is-bl" />
                  <i className="is-br" />
                </span>
                <span className="poster-scrap" aria-hidden="true">
                  网易云 · {preview ? '示例快照' : state?.nickname || '待连接'}
                </span>

                <div className="poster-matrix-plate">
                  <span className="poster-tape" aria-hidden="true" />
                  <div className="poster-matrix-head">
                    <span className="poster-plate-title">云端时长报告</span>
                    <button
                      type="button"
                      className="poster-plate-action"
                      disabled={busy || !state}
                      onClick={() => void task(() => service.reports())}
                    >
                      {busy ? '同步中…' : '同步报告 ↻'}
                    </button>
                  </div>

                  <div className="cloud-report-list">
                    {(['total', 'week', 'month'] as Metric[]).map(metric => {
                      const r = state?.reports[metric];
                      const pct = r?.seconds ? Math.max(8, Math.round((Math.log1p(r.seconds) / Math.log1p(maxReportSec)) * 100)) : 0;
                      return (
                        <div className="cloud-report-item" key={metric}>
                          <div className="cloud-report-top">
                            <div>
                              <p>{metricLabels[metric]}</p>
                              <span>
                                {r?.periodStart && r?.periodEnd
                                  ? `${new Date(r.periodStart).toLocaleDateString('zh-CN')}—${new Date(r.periodEnd).toLocaleDateString('zh-CN')}`
                                  : r?.seconds != null
                                    ? `同步于 ${new Date(r.syncedAt).toLocaleDateString('zh-CN')}`
                                    : r?.fields.length
                                      ? '需核对时长字段'
                                      : '等待平台报告'}
                              </span>
                            </div>
                            <div className="cloud-report-val">
                              <strong>{r?.seconds != null ? durationText(r.seconds) : r?.fields.length ? '待确认' : '—'}</strong>
                              {!!r?.fields.length && (
                                <button type="button" onClick={openSettings}>
                                  核对字段
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="cloud-dot-meter" aria-hidden="true">
                            {Array.from({ length: 18 }, (_, idx) => (
                              <i key={idx} className={pct > (idx / 18) * 100 ? 'is-lit' : ''} />
                            ))}
                          </div>
                          {r?.error && <p className="cloud-report-error">{r.error}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="poster-lower">
              <div className="poster-kicker-row">
                <div className="poster-kicker is-static">
                  <span>{scope === 'week' ? '最近一周 · 网易云' : '所有时间 · 网易云'}</span>
                </div>
                <span className="poster-mode-badge">{preview ? 'SAMPLE' : state?.nickname || 'CLOUD'}</span>
              </div>

              <div className="poster-title-block">
                <h1 className="poster-hero-title">
                  <span className="poster-num-main">{rank ? plays : '—'}</span>
                  <small>榜内播放</small>
                </h1>
                <div className="poster-underline" aria-hidden="true" />
              </div>

              <div className="poster-facts">
                <div className="poster-facts-row">
                  <span><strong>{rank?.songs.length ?? '—'}</strong> 首入榜</span>
                  <span><strong>{rank ? cloudGroups(rank.songs, 'artists').length : '—'}</strong> 位歌手</span>
                </div>
                <div className="poster-facts-row">
                  <span>{state?.loggedIn ? '已验证登录' : '待同步验证'}</span>
                  {rank && <span>更新 {new Date(rank.syncedAt).toLocaleDateString('zh-CN')}</span>}
                </div>
              </div>

              {error && (
                <p className="ribbon-error" role="status">
                  {error}
                </p>
              )}
              {busy && service.cancel && (
                <button type="button" className="cloud-cancel" onClick={() => service.cancel?.()}>
                  取消同步
                </button>
              )}

              {!groups.length && (
                <div className="seam-empty-callout">
                  <p>
                    <strong>{search ? `未找到「${search}」` : rank ? '当前榜单暂无歌曲' : '尚未同步网易云榜单'}</strong>
                    {search ? ' 试试更换关键词。' : rank ? ' 平台返回空榜，不代表从未听歌。' : ' 在 Folia 登录网易云后点击下方同步。'}
                  </p>
                </div>
              )}

              <div className="poster-bottom-controls">
                <div className="seam-wall-row">
                  <div className="ribbon-entities" role="group" aria-label="云端封面墙维度">
                    {(
                      [
                        ['songs', '歌曲'],
                        ['artists', '歌手'],
                        ['albums', '专辑'],
                      ] as const
                    ).map(([id, label]) => (
                      <button type="button" key={id} className={kind === id ? 'active' : ''} onClick={() => setKind(id)}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <span className="cloud-sync-label">{rank ? `${groups.length} 项` : '未同步'}</span>
                </div>

                <label className="seam-search">
                  <Icon name="search" size={12} />
                  <input
                    aria-label="搜索网易云排行"
                    placeholder={`过滤云端封面墙（${groups.length} 项）`}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  {search && (
                    <button type="button" className="seam-search-clear" aria-label="清除搜索" onClick={() => setSearch('')}>
                      ×
                    </button>
                  )}
                </label>

                <div className="seam-play-row" lang="zh-CN">
                  <button
                    type="button"
                    className="seam-btn-primary"
                    disabled={busy || !state}
                    onClick={() => void task(() => service.sync(scope))}
                  >
                    <span>{busy ? '同步中…' : '同步当前榜单'}</span>
                  </button>
                  <button
                    type="button"
                    className="seam-btn-secondary"
                    disabled={busy || !groups.length}
                    onClick={() => void startCloud(groups[0].songs[0].id)}
                  >
                    <span>播放榜首</span>
                  </button>
                </div>

                <footer className="seam-foot">
                  <span>经 Folia 官方受控接口读取</span>
                  <span>与本机档案隔离保存</span>
                </footer>
              </div>
            </div>
          </div>
        </section>
      </ArchiveCanvas>

      {detail && (
        <Modal title={detail.name + ' · 榜内歌曲贡献'} onClose={() => setDetail(null)}>
          <p className="cloud-intro">仅汇总本次取得的网易云榜单歌曲；合唱分别归属各位歌手。</p>
          <div className="cloud-contributions">
            {detail.songs.map(s => (
              <button type="button" key={s.id} onClick={() => openSong(s.id)}>
                <span>
                  {s.name}
                  <small>{s.artists}</small>
                </span>
                <strong>{s.plays} 次 ↗</strong>
              </button>
            ))}
          </div>
        </Modal>
      )}

      {settings && (
        <Modal title="网易云连接与报告" className="settings-sheet cloud-settings" onClose={() => setSettings(false)}>
          <div className="cloud-intro">
            <h3>沿用 Folia 的网易云登录</h3>
            <p>先在 Folia 首页登录网易云，再点击下方按钮确认账号。无需额外服务或再次扫码。这里只读取当前会话，不更改 Folia 的登录状态。</p>
            <p>当前账号：{state?.nickname || '尚未确认'}</p>
            <button type="button" disabled={busy} onClick={() => void task(() => service.connect())}>
              {busy ? '读取中…' : '刷新 Folia 登录状态'}
            </button>
          </div>
          {error && (
            <p role="alert" className="ribbon-error">
              {error}
            </p>
          )}
          <details className="cloud-help">
            <summary>连接方式与兼容性</summary>
            <p>
              通过官方账号接口和实验性平台读取接口接入，仅申请网易云读取权限。凭据由宿主管理；模组不接触 Cookie、Token 或本机端口。本版支持 Folium 2（Folia &gt;=0.8.0）及 Folium 1.7+。请求支持超时和取消；换号会清除旧账号云端快照。实验接口返回结构可能随 Folia 更新变化。
            </p>
          </details>
          {service.clear && (
            <div className="cloud-help">
              <button type="button" disabled={busy} onClick={() => void task(() => service.clear!())}>
                清除网易云快照（不影响本机档案）
              </button>
              <p>仅清除模组保存的云端榜单、报告和单位映射，不会退出 Folia 的网易云登录。</p>
            </div>
          )}
          {config && (['total', 'week', 'month'] as Metric[]).some(m => state?.reports[m]?.fields.length) && (
            <details className="cloud-help" open>
              <summary>时长报告字段与单位</summary>
              <p>已核对的主时长字段默认采用累计“秒”、周／月“分钟”。手动设置优先；切换字段需重新选择单位。时间戳、天数、次数和睡眠分项不代替总时长，未知字段不猜单位。</p>
              {(['total', 'week', 'month'] as Metric[]).map(m => {
                const r = state?.reports[m];
                if (!r?.fields.length) return null;
                const fields = durationCandidates(m, r.fields),
                  mapping = config.mappings[m];
                if (!fields.length)
                  return (
                    <div className="cloud-mapping" key={m}>
                      <strong>{metricLabels[m]}</strong>
                      <p>平台未返回可识别的听歌时长字段；保持未知，不用时间戳、天数或次数代替。</p>
                    </div>
                  );
                const selected = fields.some(f => f.path === mapping?.path) ? mapping!.path : '';
                return (
                  <div className="cloud-mapping" key={m}>
                    <strong>{metricLabels[m]}</strong>
                    <label>
                      时长字段
                      <select
                        aria-label={metricLabels[m] + '字段'}
                        value={selected}
                        onChange={e => setConfig({ ...config, mappings: { ...config.mappings, [m]: selectDurationField(mapping, e.target.value) } })}
                      >
                        <option value="">未选择</option>
                        {fields.map(f => (
                          <option key={f.path} value={f.path}>
                            {f.path} = {f.value}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      单位
                      <select
                        aria-label={metricLabels[m] + '单位'}
                        disabled={!selected}
                        value={mapping?.unit || ''}
                        onChange={e => {
                          if (mapping)
                            setConfig({
                              ...config,
                              mappings: {
                                ...config.mappings,
                                [m]: { ...mapping, unit: e.target.value ? (e.target.value as 'seconds' | 'minutes' | 'milliseconds') : null },
                              },
                            });
                        }}
                      >
                        <option value="">请选择单位</option>
                        <option value="seconds">秒</option>
                        <option value="minutes">分钟</option>
                        <option value="milliseconds">毫秒</option>
                      </select>
                    </label>
                  </div>
                );
              })}
              <div className="cloud-mapping-actions">
                <button
                  type="button"
                  className="primary-button"
                  disabled={busy || (['total', 'week', 'month'] as Metric[]).some(m => !!config.mappings[m] && !config.mappings[m]?.unit)}
                  onClick={() => void task(() => service.configure(config))}
                >
                  保存确认的字段与单位
                </button>
              </div>
            </details>
          )}
        </Modal>
      )}
    </div>
  );
}
