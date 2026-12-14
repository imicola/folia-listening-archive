import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Bucket, Result, Range } from '../core/model';

export const durationText = (seconds: number) =>
  seconds >= 3600
    ? `${Math.floor(seconds / 3600)}小时${Math.floor((seconds % 3600) / 60)}分`
    : seconds >= 60
      ? `${Math.floor(seconds / 60)}分${Math.floor(seconds % 60)}秒`
      : `${Math.floor(seconds)}秒`;

export const shortTime = (seconds: number) =>
  seconds >= 3600 ? `${+(seconds / 3600).toFixed(1)}h` : `${Math.round(seconds / 60)}m`;

function heatLevel(seconds: number, max: number): number {
  if (seconds <= 0 || max <= 0) return 0;
  const ratio = seconds / max;
  if (ratio < 0.22) return 1;
  if (ratio < 0.48) return 2;
  if (ratio < 0.76) return 3;
  return 4;
}

function formatHeatDate(b: Bucket, period: Range['period']): string {
  const d = new Date(b.start);
  if (period === 'day') return `${String(d.getHours()).padStart(2, '0')}:00—${String((d.getHours() + 1) % 24).padStart(2, '0')}:00`;
  if (period === 'week') {
    const wd = '一二三四五六日'[(d.getDay() + 6) % 7];
    return `周${wd} ${String(d.getHours()).padStart(2, '0')}:00`;
  }
  return `${d.getMonth() + 1}月${d.getDate()}日 周${'一二三四五六日'[(d.getDay() + 6) % 7]}`;
}

export function River({ result, range, low, onSelect }: { result: Result; range: Range; low: boolean; onSelect(b: Bucket): void }) {
  const canvas = useRef<HTMLCanvasElement>(null), [hover, setHover] = useState(-1);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const context = el.getContext('2d');
    if (!context) return;
    let frame = 0, visible = !document.hidden, inView = true, phase = 0, previous = 0;
    const draw = (time = 0) => {
      const rect = el.getBoundingClientRect(), w = rect.width, h = rect.height, dpr = Math.min(devicePixelRatio || 1, low ? 1 : 2);
      if (w <= 0 || h <= 0) return;
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
        el.width = Math.round(w * dpr);
        el.height = Math.round(h * dpr);
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, w, h);
      const styles = getComputedStyle(el), accent = styles.getPropertyValue('--poster-dot-4').trim() || styles.getPropertyValue('--accent').trim() || '#b5a0e7';
      const max = Math.max(1, ...result.buckets.map(b => b.seconds)), bs = result.buckets;
      phase = low ? 0 : time * 0.00012;
      for (let layer = 0; layer < (low ? 9 : 20); layer++) {
        const depth = layer / (low ? 9 : 20), center = h * 0.52, amplitude = h * 0.34;
        context.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const index = Math.min(bs.length - 1, Math.floor((x / w) * bs.length)), bucket = bs[index];
          const f = ((x / w) * bs.length) % 1, position = (x / w) * bs.length - 0.5, left = Math.max(0, Math.floor(position)), right = Math.min(bs.length - 1, left + 1), mix = Math.max(0, position - left);
          const strength = Math.sqrt(((bs[left]?.seconds || 0) * (1 - mix) + (bs[right]?.seconds || 0) * mix) / max);
          const taper = !bs[index - 1]?.seconds && f < 0.2 ? Math.sin((f / 0.2) * Math.PI / 2) : !bs[index + 1]?.seconds && f > 0.8 ? Math.sin(((1 - f) / 0.2) * Math.PI / 2) : 1;
          const wave = Math.sin(x * 0.012 + phase + depth * 3) * 6 + Math.cos(x * 0.022 - phase * 1.5) * 3;
          const y = center + (depth - 0.5) * amplitude * 2 * strength * taper + wave * strength;
          if (!bucket?.seconds) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = accent;
        context.globalAlpha = 0.16 + 0.58 * Math.sin(depth * Math.PI);
        context.lineWidth = layer % 4 === 0 ? 2 : 0.85;
        if (!low && layer % 5 === 0) {
          context.shadowColor = accent;
          context.shadowBlur = 10;
        } else context.shadowBlur = 0;
        context.stroke();
      }
      context.shadowBlur = 0;
      context.globalAlpha = 1;
      if (!low && visible && inView) frame = requestAnimationFrame(t => { if (t - previous > 25) { previous = t; draw(t); } else frame = requestAnimationFrame(draw); });
    };
    const resize = new ResizeObserver(() => { cancelAnimationFrame(frame); draw(); });
    resize.observe(el);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; cancelAnimationFrame(frame); if (visible && inView) draw(); });
    observer.observe(el);
    const visibility = () => { visible = !document.hidden; cancelAnimationFrame(frame); if (visible && inView) draw(); };
    document.addEventListener('visibilitychange', visibility);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [result, low]);

  const active = hover >= 0 ? result.buckets[hover] : null;
  return (
    <div className="river-chart">
      <div className="heat-readout">
        <strong>{active ? `${active.label} · ${durationText(active.seconds)}` : range.period === 'day' ? '按小时声河汇流' : range.period === 'year' ? '按月声河汇流' : '按日声河汇流'}</strong>
        <span>{active ? '点击回看 ↗' : '移入查看时长'}</span>
      </div>
      <div className="river-stage">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="river-hit-grid" style={{ gridTemplateColumns: `repeat(${result.buckets.length},1fr)` }} onMouseLeave={() => setHover(-1)}>
          {result.buckets.map((b, i) => (
            <button
              type="button"
              key={b.key}
              className={hover === i ? 'hovered' : ''}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(-1)}
              onClick={() => onSelect(b)}
              aria-label={`${b.label}，${durationText(b.seconds)}，查看记录`}
            >
              <span className="river-time">{result.buckets.length <= 12 || i % Math.ceil(result.buckets.length / 6) === 0 ? b.label : ''}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LineChart({ result, onSelect }: { result: Result; onSelect(b: Bucket): void }) {
  const [hover, setHover] = useState(-1), bs = result.buckets, max = Math.max(60, ...bs.map(b => b.seconds)), W = 520, H = 220;
  const point = (b: Bucket, i: number) => [38 + (i * (W - 52)) / Math.max(1, bs.length - 1), H - 28 - (b.seconds / max) * (H - 46)];
  const points = bs.map(point), path = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const active = hover >= 0 ? bs[hover] : null;
  return (
    <div className="line-chart" onMouseLeave={() => setHover(-1)}>
      <div className="heat-readout">
        <strong>{active ? `${active.label} · ${durationText(active.seconds)}` : '听歌时长折线趋势'}</strong>
        <span>{active ? '点击回看 ↗' : `峰值 ${shortTime(max)}`}</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="听歌时长折线图，数据点可通过下方按钮查看">
        <defs>
          <linearGradient id="archive-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--poster-dot-4, var(--accent))" stopOpacity=".38" />
            <stop offset="100%" stopColor="var(--poster-dot-4, var(--accent))" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map(f => (
          <g key={f}>
            <line x1="38" x2={W - 10} y1={H - 28 - f * (H - 46)} y2={H - 28 - f * (H - 46)} stroke="currentColor" opacity=".12" />
            <text x="0" y={H - 24 - f * (H - 46)} fill="currentColor" opacity=".55" fontSize="10">{shortTime(max * f)}</text>
          </g>
        ))}
        <path className="line-area" d={`${path} L${points.at(-1)?.[0] ?? 38},${H - 28} L38,${H - 28}Z`} fill="url(#archive-fill)" />
        <path className="line-stroke" d={path} fill="none" stroke="var(--poster-dot-4, var(--accent))" strokeWidth="2.3" strokeLinejoin="round" />
        {points.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={hover === i ? 4.5 : 2.2} fill="var(--poster-dot-4, var(--accent))" />
            <rect x={x - 10} y="6" width="20" height={H - 30} fill="transparent" style={{ cursor: 'pointer' }} onMouseEnter={() => setHover(i)} onClick={() => onSelect(bs[i])} />
            {(bs.length <= 12 || i % Math.ceil(bs.length / 6) === 0) && (
              <text x={x} y={H - 8} textAnchor="middle" fill="currentColor" fontSize="10" opacity=".55">{bs[i].label}</text>
            )}
          </g>
        ))}
      </svg>
      <div className="sr-only">
        {bs.map(b => (
          <button key={b.key} onClick={() => onSelect(b)}>{b.label}，{durationText(b.seconds)}</button>
        ))}
      </div>
    </div>
  );
}

type HalfBlock = {
  id: string;
  label: string;
  offset: number;
  buckets: Bucket[];
  cols: number;
  months: { col: number; label: string }[];
};

function splitAnnualHalves(bs: Bucket[]): HalfBlock[] {
  const first: Bucket[] = [];
  const second: Bucket[] = [];
  for (const b of bs) {
    if (new Date(b.start).getMonth() < 6) first.push(b);
    else second.push(b);
  }
  const build = (id: string, label: string, list: Bucket[]): HalfBlock => {
    const offset = list.length ? (new Date(list[0].start).getDay() + 6) % 7 : 0;
    const cols = Math.max(1, Math.ceil((list.length + offset) / 7));
    const months: { col: number; label: string }[] = [];
    let lastM = -1;
    list.forEach((b, idx) => {
      const m = new Date(b.start).getMonth();
      if (m !== lastM) {
        lastM = m;
        months.push({ col: Math.floor((idx + offset) / 7), label: `${m + 1}月` });
      }
    });
    return { id, label, offset, buckets: list, cols, months };
  };
  return [build('h1', '上半年 · 1—6月', first), build('h2', '下半年 · 7—12月', second)];
}

export function HeatChart({ result, range, onSelect }: { result: Result; range: Range; onSelect(b: Bucket): void }) {
  const bs = result.heat;
  const [hovered, setHovered] = useState<Bucket | null>(null);

  const { max, peak, activeDays } = useMemo(() => {
    let m = 0, p: Bucket | null = null, active = 0;
    for (const b of bs) {
      if (b.seconds > 0) active++;
      if (b.seconds > m) {
        m = b.seconds;
        p = b;
      }
    }
    return { max: Math.max(1, m), peak: p, activeDays: active };
  }, [bs]);

  const annual = range.period === 'year', weekly = range.period === 'week', monthly = range.period === 'month', daily = range.period === 'day';
  const offset = monthly ? (new Date(range.start).getDay() + 6) % 7 : 0;
  const halves = useMemo(() => (annual ? splitAnnualHalves(bs) : []), [annual, bs]);
  const nowMs = Date.now();
  const weekdays = ['一', '二', '三', '四', '五', '六', '日'];

  const readoutLeft = hovered
    ? `${formatHeatDate(hovered, range.period)} · ${hovered.seconds > 0 ? durationText(hovered.seconds) : '暂无记录'}${hovered.plays > 0 ? ` · ${hovered.plays}次` : ''}`
    : peak && peak.seconds > 0
      ? `峰值 ${formatHeatDate(peak, range.period)} · ${durationText(peak.seconds)}`
      : annual
        ? `${new Date(range.start).getFullYear()} 全年点阵`
        : weekly
          ? '本周 7×24 节律点阵'
          : monthly
            ? '本月每日听歌点阵'
            : '今日 24 小时声波点阵';

  const readoutRight = hovered
    ? '点击回看 ↗'
    : activeDays > 0
      ? `${activeDays} ${daily || weekly ? '活跃时段' : '天有音乐'}`
      : '等待声音落下';

  return (
    <div className={`heat-chart dot-matrix ${annual ? 'annual' : weekly ? 'weekly' : range.period}`} onMouseLeave={() => setHovered(null)}>
      <div className="heat-readout">
        <strong>{readoutLeft}</strong>
        <span>{readoutRight}</span>
      </div>

      {annual ? (
        <div className="annual-halves">
          {halves.map(half => (
            <div className="annual-half" key={half.id}>
              <div className="annual-half-months" style={{ gridTemplateColumns: `repeat(${half.cols}, minmax(0, 1fr))` }} aria-hidden="true">
                {half.months.map(m => (
                  <span key={m.label} style={{ gridColumnStart: m.col + 1 }}>{m.label}</span>
                ))}
              </div>
              <div
                className="heat-cells annual-half-grid"
                style={{ gridTemplateRows: 'repeat(7, 1fr)', gridTemplateColumns: `repeat(${half.cols}, minmax(0, 1fr))`, gridAutoFlow: 'column' }}
              >
                {Array.from({ length: half.offset }, (_, i) => (
                  <span key={`pad${i}`} className="heat-pad" />
                ))}
                {half.buckets.map(b => {
                  const lv = heatLevel(b.seconds, max);
                  const isToday = nowMs >= b.start && nowMs < b.end;
                  return (
                    <button
                      type="button"
                      key={b.key}
                      className={`heat-cell is-dot ${isToday ? 'is-now' : ''}`}
                      data-level={lv}
                      style={{ '--strength': b.seconds > 0 ? 0.18 + 0.82 * (b.seconds / max) : 0 } as React.CSSProperties}
                      onMouseEnter={() => setHovered(b)}
                      onFocus={() => setHovered(b)}
                      title={`${formatHeatDate(b, 'year')} · ${durationText(b.seconds)}`}
                      aria-label={`${formatHeatDate(b, 'year')}，${durationText(b.seconds)}，查看记录`}
                      onClick={() => onSelect(b)}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : weekly ? (
        <>
          <div className="heat-week-axis" aria-hidden="true">
            <span />
            <span>00</span>
            <span>06</span>
            <span>12</span>
            <span>18</span>
            <span>23</span>
          </div>
          <div className="heat-weekly-matrix">
            {weekdays.map((wd, dayIdx) => (
              <div key={wd} className="heat-week-row">
                <span className="heat-week-label">{wd}</span>
                <div className="heat-week-hours">
                  {bs.slice(dayIdx * 24, dayIdx * 24 + 24).map(b => {
                    const lv = heatLevel(b.seconds, max);
                    return (
                      <button
                        type="button"
                        key={b.key}
                        className="heat-cell is-dot"
                        data-level={lv}
                        style={{ '--strength': b.seconds > 0 ? 0.18 + 0.82 * (b.seconds / max) : 0 } as React.CSSProperties}
                        onMouseEnter={() => setHovered(b)}
                        onFocus={() => setHovered(b)}
                        title={`${formatHeatDate(b, 'week')} · ${durationText(b.seconds)}`}
                        aria-label={`${formatHeatDate(b, 'week')}，${durationText(b.seconds)}，查看记录`}
                        onClick={() => onSelect(b)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {monthly && (
            <div className="heat-weekdays" aria-hidden="true">
              {weekdays.map(w => <span key={w}>{w}</span>)}
            </div>
          )}
          <div
            className="heat-cells"
            style={monthly ? { gridTemplateColumns: 'repeat(7, 1fr)' } : { gridTemplateColumns: 'repeat(6, 1fr)' }}
          >
            {Array.from({ length: offset }, (_, i) => (
              <span key={`pad${i}`} className="heat-pad" />
            ))}
            {bs.map(b => {
              const lv = heatLevel(b.seconds, max);
              const isToday = nowMs >= b.start && nowMs < b.end;
              return (
                <button
                  type="button"
                  key={b.key}
                  className={`heat-cell ${monthly ? 'is-day-dot' : 'is-hour-dot'} ${isToday ? 'is-now' : ''}`}
                  data-level={lv}
                  style={{ '--strength': b.seconds > 0 ? 0.18 + 0.82 * (b.seconds / max) : 0 } as React.CSSProperties}
                  onMouseEnter={() => setHovered(b)}
                  onFocus={() => setHovered(b)}
                  title={`${formatHeatDate(b, range.period)} · ${durationText(b.seconds)}`}
                  aria-label={`${formatHeatDate(b, range.period)}，${durationText(b.seconds)}，查看记录`}
                  onClick={() => onSelect(b)}
                >
                  <span>{monthly ? String(new Date(b.start).getDate()).padStart(2, '0') : `${String(new Date(b.start).getHours()).padStart(2, '0')}`}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="heat-footer">
        <span>{annual ? `${new Date(range.start).getFullYear()} 全年 365 日一览 · 点选任意点回看` : weekly ? '周一至周日 · 00—23 时' : monthly ? '点选任意日期回看轨迹' : '24 小时分布 · 点击回看'}</span>
        <span className="heat-legend">
          静 <i data-level="0" /><i data-level="1" /><i data-level="2" /><i data-level="3" /><i data-level="4" /> 浓
        </span>
      </div>
    </div>
  );
}

export function Habits({ values, onSelect }: { values: number[]; onSelect(day: number, hour: number): void }) {
  const max = Math.max(1, ...values);
  const weekdays = ['一', '二', '三', '四', '五', '六', '日'];
  const [hovered, setHovered] = useState<{ day: number; hour: number; seconds: number } | null>(null);

  const peak = useMemo(() => {
    let best = { day: 0, hour: 0, seconds: 0 };
    values.forEach((sec, idx) => {
      if (sec > best.seconds) best = { day: Math.floor(idx / 24), hour: idx % 24, seconds: sec };
    });
    return best;
  }, [values]);

  return (
    <div className="habits dot-matrix" onMouseLeave={() => setHovered(null)}>
      <div className="heat-readout">
        <strong>
          {hovered
            ? `周${weekdays[hovered.day]} ${String(hovered.hour).padStart(2, '0')}:00 · ${hovered.seconds > 0 ? durationText(hovered.seconds) : '暂无记录'}`
            : peak.seconds > 0
              ? `最常响起：周${weekdays[peak.day]} ${String(peak.hour).padStart(2, '0')}:00 · ${durationText(peak.seconds)}`
              : '7×24 收听节律点阵'}
        </strong>
        <span>{hovered ? '点击筛选 ↗' : '周一至周日'}</span>
      </div>
      <div className="habit-axis">
        <span />
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i}>{i * 3}h</span>
        ))}
      </div>
      {weekdays.map((d, di) => (
        <div className="habit-row" key={d}>
          <span>{d}</span>
          {Array.from({ length: 24 }, (_, hour) => {
            const seconds = values[di * 24 + hour];
            const lv = heatLevel(seconds, max);
            return (
              <button
                type="button"
                key={hour}
                className="is-dot"
                data-level={lv}
                style={{ '--strength': seconds > 0 ? 0.18 + 0.82 * (seconds / max) : 0 } as React.CSSProperties}
                onMouseEnter={() => setHovered({ day: di, hour, seconds })}
                onFocus={() => setHovered({ day: di, hour, seconds })}
                title={`周${d} ${hour}时 · ${durationText(seconds)}`}
                aria-label={`周${d} ${hour}时，${durationText(seconds)}，查看记录`}
                onClick={() => onSelect(di, hour)}
              />
            );
          })}
        </div>
      ))}
      <div className="heat-footer">
        <span>星期 × 小时收听习惯汇总</span>
        <span className="heat-legend">
          静 <i data-level="0" /><i data-level="1" /><i data-level="2" /><i data-level="3" /><i data-level="4" /> 浓
        </span>
      </div>
    </div>
  );
}
