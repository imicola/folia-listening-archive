import { useSessionState } from './session';
import React, { useEffect, useRef, useState } from 'react';
import {
  makeRange,
  normalize,
  shiftRange,
  type ArchiveService,
  type Bucket,
  type Period,
  type Range,
  type Rank,
  type Result,
} from '../core/model';
import type { Theme } from './host';
import { CoverWindow } from './windows';
import { AcrylicSelect } from './select';
import { ArchiveCanvas, type CanvasHandle } from './canvas';
import { DetailPanel, Icon, Modal, type Detail } from './detail';
import { Habits, HeatChart, LineChart, River } from './charts';

const periods: [Period, string][] = [
  ['day', '日'],
  ['week', '周'],
  ['month', '月'],
  ['year', '年'],
];

type VizMode = 'heat' | 'habits' | 'river' | 'line';
const vizTabs: [VizMode, string][] = [
  ['heat', '点阵'],
  ['habits', '时段'],
  ['river', '声河'],
  ['line', '折线'],
];

function title(r: Range) {
  const d = new Date(r.start);
  return r.period === 'year'
    ? `${d.getFullYear()}年`
    : r.period === 'month'
      ? `${d.getFullYear()}年${d.getMonth() + 1}月`
      : r.period === 'week'
        ? `${d.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })}—${new Date(r.end - 1).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })}`
        : d.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' });
}

function ghostGlyph(r: Range): string {
  const d = new Date(r.start);
  if (r.period === 'year') return String(d.getFullYear()).slice(-2);
  if (r.period === 'month') return String(d.getMonth() + 1).padStart(2, '0');
  if (r.period === 'week') return 'W' + String(Math.ceil(d.getDate() / 7));
  return String(d.getDate()).padStart(2, '0');
}

function heroDuration(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  if (total >= 3600) {
    return (
      <>
        <span className="poster-num-main">{Math.floor(total / 3600)}</span>
        <small>小时</small>
        <span className="poster-num-sub">{String(Math.floor((total % 3600) / 60)).padStart(2, '0')}</span>
        <small>分</small>
      </>
    );
  }
  if (total >= 60) {
    return (
      <>
        <span className="poster-num-main">{Math.floor(total / 60)}</span>
        <small>分</small>
        <span className="poster-num-sub">{String(total % 60).padStart(2, '0')}</span>
        <small>秒</small>
      </>
    );
  }
  return (
    <>
      <span className="poster-num-main">{total}</span>
      <small>秒</small>
    </>
  );
}

export function DenseArchive({
  service,
  theme,
  preview = false,
  sourceControl,
  onBack,
}: {
  service: ArchiveService;
  theme: Theme;
  preview?: boolean;
  sourceControl?: React.ReactNode;
  onBack?: () => void;
}) {
  const [range, setRange] = useSessionState('local.range', () => makeRange('year', Date.now()));
  const [viz, setViz] = useSessionState<VizMode>('local.viz', 'heat');
  const [kind, setKind] = useSessionState<'songs' | 'artists' | 'albums'>('local.kind', 'songs');
  const [sort, setSort] = useSessionState<'plays' | 'seconds'>('local.sort', 'plays');
  const [search, setSearch] = useSessionState('local.search', '');
  const [collapsed, setCollapsed] = useSessionState('local.seam.collapsed', false);

  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [low, setLow] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [history, setHistory] = useState<Detail[]>([]);
  const [settings, setSettings] = useState(false);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [importText, setImportText] = useState<string | null>(null);

  const canvas = useRef<CanvasHandle>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const queryKey = useRef('');

  useEffect(() => {
    let live = true;
    setLoading(true);
    const key = `${range.start}-${range.period}`;
    if (queryKey.current !== key) setResult(null);
    queryKey.current = key;
    setError('');
    service
      .query(range)
      .then(r => {
        if (live) setResult(r);
      })
      .catch(e => {
        if (live) setError(String(e));
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [service, range.start, range.period, refresh]);

  useEffect(() => {
    service
      .settings()
      .then(s => setLow(s.lowPerformance))
      .catch(e => setNotice(String(e)));
    const media = matchMedia('(prefers-reduced-motion:reduce)');
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, [service]);

  const changeRange = (r: Range) => setRange(r);
  const rows = [...(result?.[kind] || [])]
    .sort((a, b) => (sort === 'plays' ? b.plays - a.plays || b.seconds - a.seconds : b.seconds - a.seconds || b.plays - a.plays))
    .filter(r => !search || normalize(r.name + ' ' + r.subtitle).includes(normalize(search)));

  const s = result?.summary;
  const nowMs = Date.now();
  const isCurrentPeriod = nowMs >= range.start && nowMs < range.end;
  const hasEarlierHistory = result?.firstRecorded != null && result.firstRecorded < range.start;
  const activeCount = result ? result.heat.filter(b => b.seconds > 0).length : 0;

  const open = (r: Rank) => {
    setHistory([]);
    setDetail({ kind: kind === 'songs' ? 'song' : kind === 'artists' ? 'artist' : 'album', key: r.key, title: r.name, query: range });
  };
  const openBucket = (b: Bucket) => {
    setHistory([]);
    setDetail({ kind: 'records', title: `${new Date(b.start).toLocaleDateString('zh-CN')} · ${b.label}`, query: { ...range, start: b.start, end: b.end } });
  };

  const play = async (keys: string[], mode: 'play' | 'queue') => {
    if (!keys.length) return;
    setBusy(true);
    try {
      const r = await service.play(keys, mode);
      setNotice(
        `${r.preview ? '示例模式 · ' : ''}${r.added ? `${mode === 'play' ? '已开始播放 / 排队' : '已加入队列'} ${r.added} 首` : ''}${r.missing ? `${r.added ? '；' : ''}${r.missing} 首当前会话无法解析。先在 Folia 中播放对应歌曲，或把其歌单加入队列。` : ''}${r.preview ? '，不会控制真实 Folia。' : ''}`
      );
    } catch (e) {
      setNotice(`播放未完成：${String(e)}`);
    } finally {
      setBusy(false);
    }
  };

  const playQueue = async (selected: string | undefined) => {
    if (!selected || busy) return;
    const keys = [...new Set(rows.flatMap(r => r.songKeys))];
    await play([selected, ...keys.filter(key => key !== selected)], 'play');
  };

  const exportBackup = async () => {
    setBusy(true);
    try {
      const r = await service.exportBackup();
      setNotice(`已导出${r.records}条记录：${r.path}`);
    } catch (e) {
      setNotice(String(e));
    } finally {
      setBusy(false);
    }
  };

  const importBackup = async () => {
    if (!importText) return;
    setBusy(true);
    try {
      const r = await service.importBackup(importText);
      setNotice(`已补充${r.added}条记录，共${r.total}条；重复记录已跳过。`);
      setRefresh(n => n + 1);
      setImportText(null);
    } catch (e) {
      setNotice(`导入失败：${String(e)}`);
    } finally {
      setBusy(false);
    }
  };

  const effectiveReduced = low || reduced || theme.animationIntensity === 'none';
  const style = {
    '--bg': theme.backgroundColor,
    '--ink': theme.primaryColor,
    '--muted': theme.secondaryColor,
    '--accent': theme.accentColor,
    '--folium-accent': theme.accentColor,
    '--folium-font': theme.fontStack || theme.fontFamily || "'Segoe UI','Microsoft YaHei',sans-serif",
  } as React.CSSProperties;

  return (
    <div
      className={`archive-root dense-mode ${theme.isDaylight ? 'daylight' : 'night'} ${effectiveReduced ? 'low-motion' : ''}`}
      style={style}
      data-testid="archive"
    >
      <ArchiveCanvas
        ref={canvas}
        count={rows.length}
        identity={`${range.start}-${range.period}-${kind}-${search}-${sort}`}
        reduced={effectiveReduced}
        label="Folia 听歌档案倾斜密铺封面墙"
        seamTitle="听歌档案"
        seamSubtitle={title(range)}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        render={(i, expanded, focus) => (
          <CoverWindow
            row={rows[i]}
            index={i}
            kind={kind}
            onClick={focus}
            onInspect={() => open(rows[i])}
            expanded={expanded}
            onEnqueue={() => void play(rows[i].songKeys, 'queue')}
            onPlay={() => void playQueue(rows[i].songKeys[0])}
          />
        )}
      >
        {/* Folia Tempera-inspired Editorial Dot-Matrix Poster */}
        <section className="archive-poster" aria-label="听歌档案海报与点阵热力图">
          {/* Decorative background ground extending seamlessly across the seam */}
          <div className="poster-ground" aria-hidden="true">
            <div className="poster-paper" />
            <div className="poster-hatch" />
            <div className="poster-dots" />
            <div className="poster-ghost">{ghostGlyph(range)}</div>
          </div>

          {/* Interactive Poster Content */}
          <div className="poster-ui">
            {/* Upper Paper Zone: Top Utility + Period Switch + Mounted Dot-Matrix Centerpiece */}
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
                  {sourceControl || (
                    <span className="ribbon-brand">
                      <Icon name="wave" size={16} />
                      听歌档案
                    </span>
                  )}
                </div>
                <div className="poster-top-right">
                  <div className="poster-period-tabs" role="group" aria-label="统计周期">
                    {periods.map(([id, label]) => (
                      <button
                        type="button"
                        key={id}
                        className={range.period === id ? 'active' : ''}
                        aria-pressed={range.period === id}
                        onClick={() => changeRange(makeRange(id, Date.now()))}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="seam-topbar-actions">
                    <button
                      type="button"
                      className="seam-icon-btn"
                      disabled={loading}
                      onClick={() => setRefresh(n => n + 1)}
                      aria-label="刷新统计"
                      title="刷新统计"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                        <path d="M21 3v6h-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="seam-icon-btn"
                      aria-label="设置与备份"
                      title="设置与备份"
                      onClick={() => setSettings(true)}
                    >
                      <Icon name="settings" size={14} />
                    </button>
                    <button
                      type="button"
                      className="seam-icon-btn"
                      aria-label="收起信息栏"
                      title="收起为书脊"
                      onClick={() => setCollapsed(true)}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </header>

              {/* CENTERPIECE STAGE: Mounted Dot-Matrix Print Plate (like Folia's taped Album Cover!) */}
              <div className="poster-matrix-stage" data-testid={`view-${viz}`}>
                <span className="poster-corners" aria-hidden="true">
                  <i className="is-tl" />
                  <i className="is-tr" />
                  <i className="is-bl" />
                  <i className="is-br" />
                </span>

                <span className="poster-scrap" aria-hidden="true">
                  {title(range)} · {activeCount > 0 ? `${activeCount} 活跃` : '本机档案'}
                </span>

                <div className="poster-matrix-plate">
                  <span className="poster-tape" aria-hidden="true" />
                  <div className="poster-matrix-head">
                    <div className="poster-viz-tabs" role="tablist" aria-label="可视化视图">
                      {vizTabs.map(([id, label]) => (
                        <button
                          type="button"
                          role="tab"
                          key={id}
                          className={viz === id ? 'active' : ''}
                          aria-selected={viz === id}
                          onClick={() => setViz(id)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <span className="poster-matrix-tag">
                      {loading ? 'SYNC…' : range.period === 'year' ? '365·DOT' : range.period === 'month' ? 'CAL·DOT' : range.period === 'week' ? '7×24' : '24H'}
                    </span>
                  </div>

                  {error && (
                    <p className="ribbon-error" role="alert">
                      {error}{' '}
                      <button type="button" onClick={() => setRefresh(n => n + 1)}>
                        重试
                      </button>
                    </p>
                  )}

                  {result && !error && (
                    <div className="poster-matrix-body" key={`${range.start}-${range.period}-${viz}`}>
                      {viz === 'heat' ? (
                        <HeatChart result={result} range={range} onSelect={openBucket} />
                      ) : viz === 'habits' ? (
                        <Habits
                          values={result.habits}
                          onSelect={(weekday, hour) => {
                            setHistory([]);
                            setDetail({
                              kind: 'records',
                              title: `周${'一二三四五六日'[weekday]} ${hour}时`,
                              query: { ...range, filter: { weekday, hour } },
                            });
                          }}
                        />
                      ) : viz === 'river' ? (
                        <River result={result} range={range} low={effectiveReduced} onSelect={openBucket} />
                      ) : (
                        <LineChart result={result} onSelect={openBucket} />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Lower Deep Color Block: Rotated Kicker + Extruded Hero Duration + Fact Line + Controls */}
            <div className="poster-lower">
              <div className="poster-kicker-row">
                <div className="poster-kicker">
                  <button type="button" aria-label="上一周期" onClick={() => changeRange(shiftRange(range, -1))}>
                    ‹
                  </button>
                  <label>
                    {title(range)}
                    <input
                      type="date"
                      aria-label="选择统计日期"
                      value={new Date(range.start - new Date(range.start).getTimezoneOffset() * 60000).toISOString().slice(0, 10)}
                      onChange={e => {
                        if (e.target.value) changeRange(makeRange(range.period, +new Date(e.target.value + 'T12:00:00')));
                      }}
                    />
                  </label>
                  <button type="button" aria-label="下一周期" onClick={() => changeRange(shiftRange(range, 1))}>
                    ›
                  </button>
                </div>
                {!isCurrentPeriod && (
                  <button type="button" className="poster-now-chip" onClick={() => changeRange(makeRange(range.period, Date.now()))}>
                    回到本期
                  </button>
                )}
                <span className="poster-mode-badge">{preview ? 'SAMPLE' : 'LOCAL'}</span>
              </div>

              <div className="poster-title-block">
                <h1 className="poster-hero-title">{heroDuration(s?.seconds || 0)}</h1>
                <div className="poster-underline" aria-hidden="true" />
              </div>

              {/* Clean Folia-style typographic fact lines (balanced 2 rows, zero orphan wrap dots) */}
              <div className="poster-facts">
                <div className="poster-facts-row">
                  <span><strong>{s?.plays || 0}</strong> 次播放</span>
                  <span><strong>{s?.songs || 0}</strong> 首曲目</span>
                  <span><strong>{s?.artists || 0}</strong> 位歌手</span>
                </div>
                <div className="poster-facts-row">
                  <span><strong>{s?.albums || 0}</strong> 张专辑</span>
                  <span title="本期首次被模组记录的歌曲占比">新遇见 <strong>{Math.round((s?.newShare || 0) * 100)}%</strong></span>
                  <span title="最常听歌曲占本期听歌时长的比例">头部 <strong>{Math.round((s?.topShare || 0) * 100)}%</strong></span>
                </div>
              </div>

              {/* Smart Empty State (Issue #1 fix) */}
              {!loading && !error && !rows.length && (
                <div className="seam-empty-callout">
                  {search ? (
                    <>
                      <p>未找到「{search}」</p>
                      <div className="seam-empty-actions">
                        <button type="button" onClick={() => setSearch('')}>清除筛选</button>
                      </div>
                    </>
                  ) : isCurrentPeriod ? (
                    <>
                      <p>
                        <strong>{title(range)}暂无新记录。</strong>
                        {hasEarlierHistory && result?.firstRecorded
                          ? `本机历史完好（始于 ${new Date(result.firstRecorded).toLocaleDateString('zh-CN')}）。`
                          : '播放音乐后自动开始记录。'}
                      </p>
                      {hasEarlierHistory && (
                        <div className="seam-empty-actions">
                          <button type="button" onClick={() => changeRange(shiftRange(range, -1))}>查看上一周期</button>
                          {range.period !== 'year' && (
                            <button type="button" onClick={() => changeRange(makeRange('year', Date.now()))}>查看全年</button>
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <p>{title(range)}暂无记录。</p>
                      <div className="seam-empty-actions">
                        <button type="button" onClick={() => changeRange(makeRange(range.period, Date.now()))}>回到本期</button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Bottom Wall Controls & Bravais Split Play Actions */}
              <div className="poster-bottom-controls">
                <div className="seam-wall-row">
                  <div className="ribbon-entities" role="group" aria-label="封面墙维度">
                    {(
                      [
                        ['songs', '歌曲'],
                        ['artists', '歌手'],
                        ['albums', '专辑'],
                      ] as const
                    ).map(([id, label]) => (
                      <button type="button" className={kind === id ? 'active' : ''} key={id} onClick={() => setKind(id)}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <AcrylicSelect<'plays' | 'seconds'>
                    label="排行榜排序"
                    value={sort}
                    onChange={setSort}
                    options={[
                      { value: 'plays', label: '按播放次数' },
                      { value: 'seconds', label: '按听歌时长' },
                    ]}
                  />
                </div>

                <label className="seam-search">
                  <Icon name="search" size={12} />
                  <input
                    value={search}
                    aria-label="搜索排行"
                    placeholder={`过滤封面墙（${rows.length} 项）`}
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
                    disabled={busy || !rows.length}
                    onClick={() => void playQueue(rows[0]?.songKeys[0])}
                    aria-label="播放当前榜单"
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 2.5 13 8l-9 5.5Z" fill="currentColor" />
                    </svg>
                    <span>播放全部</span>
                  </button>
                  <button
                    type="button"
                    className="seam-btn-secondary"
                    disabled={busy || !result?.songs.length}
                    onClick={() => void play(result!.songs.slice(0, 20).map(r => r.key), 'queue')}
                    aria-label="热门加入队列"
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                    <span>加入队列</span>
                  </button>
                </div>

                <footer className="seam-foot">
                  <span>{result?.firstRecorded ? `始于 ${new Date(result.firstRecorded).toLocaleDateString('zh-CN')}` : '从启用之日开始积累'}</span>
                  <span>点击点阵回看 · 拖动探索全墙</span>
                </footer>
              </div>
            </div>
          </div>
        </section>
      </ArchiveCanvas>

      {detail && (
        <DetailPanel
          key={`${detail.kind}-${detail.key || detail.title}`}
          detail={detail}
          service={service}
          onClose={() => {
            setDetail(null);
            setHistory([]);
          }}
          onBack={
            history.length
              ? () => {
                  setDetail(history.at(-1)!);
                  setHistory(old => old.slice(0, -1));
                }
              : undefined
          }
          onSong={r => {
            setHistory(old => [...old, detail]);
            setDetail({ kind: 'song', key: r.key, title: r.name, query: range });
          }}
        />
      )}

      {settings && (
        <Modal
          title="设置与备份"
          onClose={() => {
            setSettings(false);
            setImportText(null);
          }}
          className="settings-sheet"
        >
          <label className="setting-row">
            <span>
              <strong>低性能模式</strong>
              <small>关闭封面墙倾斜、持续流动与复杂过渡，保留完整点阵热力图数据与交互。</small>
            </span>
            <input
              type="checkbox"
              checked={low}
              onChange={async e => {
                try {
                  const next = await service.settings({ lowPerformance: e.target.checked });
                  setLow(next.lowPerformance);
                } catch (err) {
                  setNotice(String(err));
                }
              }}
            />
          </label>
          {reduced && <p className="muted">当前遵循系统减少动态设置。</p>}
          <div className="settings-group">
            <h3>备份与迁移</h3>
            <p>原始记录仅保存在本机。导入只补充新记录，不覆盖已有记录。</p>
            <div className="button-row">
              <button type="button" onClick={exportBackup} disabled={busy}>
                导出备份
              </button>
              <button type="button" onClick={() => fileInput.current?.click()} disabled={busy}>
                导入备份
              </button>
              <input
                ref={fileInput}
                type="file"
                accept=".json"
                hidden
                onChange={async e => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  if (f.size > 50 * 1024 * 1024) {
                    setNotice('备份不能超过50 MiB');
                    return;
                  }
                  setImportText(await f.text());
                  e.target.value = '';
                }}
              />
            </div>
            {importText && (
              <div className="import-confirm">
                <p>确认合并所选备份？重复记录会跳过。</p>
                <button type="button" onClick={importBackup} disabled={busy}>
                  确认合并
                </button>
                <button type="button" onClick={() => setImportText(null)}>
                  取消
                </button>
              </div>
            )}
          </div>
          <div className="settings-group">
            <h3>统计、封面与播放</h3>
            <p>实际听满30秒或歌曲一半时长中的较小值计一次；达到90%按整首计时。拖动不贡献时长，静音播放仍记录。</p>
            <p>封面在播放页可读取时自动缓存在本机，也可在单曲轨迹中补充。窗格播放使用本次 Folia 会话中可解析的歌曲；历史记录不会保存临时播放句柄。</p>
          </div>
        </Modal>
      )}

      {notice && (
        <div className="toast canvas-toast" role="status">
          <span>{notice}</span>
          <button type="button" aria-label="关闭提示" onClick={() => setNotice('')}>
            ×
          </button>
        </div>
      )}
    </div>
  );
}
