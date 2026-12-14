import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import canvasStyles from './canvas.css';
import { bentoTileRect, visibleBentoTiles, type BentoExpandedTarget, type BentoTile } from '../core/canvas';

export type CanvasHandle = {
  collapse(): Promise<void>;
  restore(): void;
  resetCamera(): void;
};

type Camera = { x: number; y: number };
type FocusedTile = BentoExpandedTarget & { key: string };

const TILT_DEG = -4;
const GAP = 8;
const REVEAL_PAD_X = 24;
const REVEAL_PAD_TOP = 24;
const REVEAL_PAD_BOTTOM = 96; // Clears Folia's floating mini-player cleanly.

function rotateAround(x: number, y: number, pivotX: number, pivotY: number, deg: number) {
  if (Math.abs(deg) < 0.001) return { x, y };
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const dx = x - pivotX;
  const dy = y - pivotY;
  return { x: pivotX + dx * cos - dy * sin, y: pivotY + dx * sin + dy * cos };
}

// Near-critical damped spring matching Folia's motion feel.
const spring = Array.from({ length: 61 }, (_, i) => {
  const t = (i / 60) * 0.8;
  const w = Math.sqrt(300 - 17 * 17);
  return i === 60 ? 1 : 1 - Math.exp(-17 * t) * (Math.cos(w * t) + (17 / w) * Math.sin(w * t));
});
const curve = `linear(${spring.map(x => x.toFixed(5)).join(',')})`;

export const ArchiveCanvas = forwardRef<
  CanvasHandle,
  {
    count: number;
    identity: string;
    reduced?: boolean;
    label: string;
    seamTitle?: string;
    seamSubtitle?: string;
    collapsed?: boolean;
    onCollapsedChange?(collapsed: boolean): void;
    children: React.ReactNode;
    render(index: number, expanded: boolean, focus: () => void, tile: BentoTile): React.ReactNode;
  }
>(function ArchiveCanvas(
  { count, identity, reduced = false, label, seamTitle = '听歌档案', seamSubtitle = '', collapsed = false, onCollapsedChange, children, render },
  ref
) {
  const root = useRef<HTMLDivElement>(null);
  const tilesLayer = useRef<HTMLDivElement>(null);
  const seamLayer = useRef<HTMLDivElement>(null);
  const tiltPlane = useRef<HTMLDivElement>(null);
  const camera = useRef<Camera>({ x: 0, y: 0 });
  const published = useRef<Camera>({ x: 0, y: 0 });
  const frame = useRef(0);
  const dragged = useRef(false);

  const [view, setView] = useState({ width: 1280, height: 800 });
  const [bounds, setBounds] = useState<Camera>({ x: 0, y: 0 });
  const [closed, setClosed] = useState(false);
  const [focusedTile, setFocusedTile] = useState<FocusedTile | null>(null);
  const [seamOffscreen, setSeamOffscreen] = useState<'left' | 'right' | null>(null);

  const narrow = view.width < 780;
  const tiltDeg = reduced || narrow ? 0 : TILT_DEG;
  const tiltRad = (tiltDeg * Math.PI) / 180;

  // Responsive bento unit matching Folia Bravais density, capped by viewport height so a 6x6 expanded card always clears the mini-player.
  const cellSize = useMemo(() => {
    const byWidth = view.width < 640 ? 54 : view.width < 1100 ? 64 : view.width < 1480 ? 74 : view.width < 1760 ? 80 : 86;
    const byHeight = Math.floor((view.height - 150) / 6) - GAP;
    return Math.max(52, Math.min(byWidth, byHeight));
  }, [view.width, view.height]);

  // Generous Tempera editorial poster seam width (enlarged so the dot-matrix tapestry breathes cleanly alongside both cover walls).
  const seamWidth = useMemo(() => {
    if (narrow) return collapsed ? 0 : view.width;
    if (collapsed) return 56;
    return Math.min(540, Math.max(416, Math.round(view.width * 0.372)));
  }, [narrow, collapsed, view.width]);

  // Anchor the tilted vertical seam with ~1-2 cover columns framing its left and generous room for a 6x6 expanded block on its right.
  const homeSeamX = useMemo(() => {
    if (narrow) return view.width / 2;
    if (collapsed) return 118;
    const minLeftCovers = Math.max(96, Math.min(188, Math.round(view.width * 0.115)));
    return Math.min(view.width * 0.44, minLeftCovers + seamWidth / 2);
  }, [narrow, collapsed, view.width, seamWidth]);

  const seamHalfGap = narrow ? 0 : seamWidth / 2 + GAP;
  const baseYOffset = useMemo(() => (narrow ? 0 : Math.round(view.height * 0.055)), [narrow, view.height]);
  const pivotX = Math.round(homeSeamX + seamWidth / 2);
  const pivotY = Math.round(view.height / 2);

  const toLocalDelta = (dx: number, dy: number) => {
    if (tiltRad === 0) return { dx, dy };
    const cos = Math.cos(tiltRad);
    const sin = Math.sin(tiltRad);
    return { dx: dx * cos + dy * sin, dy: -dx * sin + dy * cos };
  };

  const updateEdgeHint = (next: Camera) => {
    if (narrow) {
      setSeamOffscreen(null);
      return;
    }
    const screenX = homeSeamX + next.x;
    const nextOff = screenX < -seamWidth * 0.42 ? 'left' : screenX > view.width + seamWidth * 0.42 ? 'right' : null;
    setSeamOffscreen(prev => (prev === nextOff ? prev : nextOff));
  };

  const apply = (next: Camera) => {
    camera.current = next;
    const sx = Math.round(homeSeamX + next.x);
    const sy = Math.round(baseYOffset + next.y);
    if (tilesLayer.current) {
      tilesLayer.current.style.transform = `translate3d(${sx}px,${sy}px,0)`;
    }
    if (seamLayer.current && !narrow) {
      seamLayer.current.style.transform = `translate3d(${sx - seamWidth / 2}px,0,0)`;
    }
    updateEdgeHint(next);
    if (Math.abs(next.x - published.current.x) > cellSize * 0.7 || Math.abs(next.y - published.current.y) > cellSize * 0.7) {
      published.current = { ...next };
      setBounds({ ...next });
    }
  };

  const stop = () => cancelAnimationFrame(frame.current);

  const pan = (target: Camera) => {
    stop();
    if (reduced) {
      apply(target);
      published.current = { ...target };
      setBounds({ ...target });
      return;
    }
    const start = { ...camera.current };
    const at = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - at) / 560);
      const t = p * 60;
      const idx = Math.min(59, Math.floor(t));
      const s = spring[idx] + (spring[idx + 1] - spring[idx]) * (t - idx);
      apply({ x: start.x + (target.x - start.x) * s, y: start.y + (target.y - start.y) * s });
      if (p < 1) {
        frame.current = requestAnimationFrame(step);
      } else {
        published.current = { ...target };
        setBounds({ ...target });
      }
    };
    frame.current = requestAnimationFrame(step);
  };

  const resetCamera = () => {
    setFocusedTile(null);
    pan({ x: 0, y: 0 });
  };

  useImperativeHandle(
    ref,
    () => ({
      async collapse() {
        setFocusedTile(null);
        setClosed(true);
        await new Promise(r => setTimeout(r, reduced ? 160 : 360));
      },
      restore() {
        setClosed(false);
        resetCamera();
      },
      resetCamera,
    }),
    [reduced]
  );

  useLayoutEffect(() => {
    if (!root.current) return;
    const measure = () => {
      if (!root.current) return;
      const w = root.current.clientWidth || 1280;
      const h = root.current.clientHeight || 800;
      setView(prev => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    apply(camera.current);
  }, [homeSeamX, baseYOffset, seamWidth, narrow]);

  useEffect(() => {
    setFocusedTile(null);
    setClosed(false);
    stop();
    const zero = { x: 0, y: 0 };
    published.current = zero;
    apply(zero);
    setBounds(zero);
  }, [identity]);

  useEffect(() => () => stop(), []);

  useEffect(() => {
    if (!focusedTile) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('input,select,textarea,.sheet-backdrop')) return;
      event.preventDefault();
      setFocusedTile(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focusedTile]);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const wheel = (event: WheelEvent) => {
      if ((event.target as HTMLElement).closest('.canvas-seam,.sheet-backdrop')) return;
      event.preventDefault();
      setFocusedTile(null);
      stop();
      const factor = event.deltaMode === 1 ? 18 : 1;
      const dx = (event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX) * factor;
      const dy = (event.shiftKey && !event.deltaX ? 0 : event.deltaY) * factor;
      apply({ x: camera.current.x - dx, y: camera.current.y - dy });
    };
    node.addEventListener('wheel', wheel, { passive: false });
    return () => node.removeEventListener('wheel', wheel);
  }, [homeSeamX, baseYOffset, seamWidth, narrow, cellSize]);

  // Generous overscan accounts for the -4deg tilt corners so walls always fill edge-to-edge.
  const overscanX = Math.max(360, view.height * 0.22);
  const overscanY = Math.max(360, view.width * 0.2);

  const tiles = useMemo(
    () =>
      visibleBentoTiles({
        count,
        cellSize,
        gap: GAP,
        seamHalfGap,
        expanded: focusedTile,
        bounds: {
          left: -homeSeamX - bounds.x - overscanX,
          right: view.width - homeSeamX - bounds.x + overscanX,
          top: -baseYOffset - bounds.y - overscanY,
          bottom: view.height - baseYOffset - bounds.y + overscanY,
        },
      }),
    [count, cellSize, seamHalfGap, focusedTile, homeSeamX, baseYOffset, bounds.x, bounds.y, view.width, view.height, overscanX, overscanY]
  );

  const selectTile = (tile: BentoTile) => {
    if (tile.index < 0) return;
    if (focusedTile?.key === tile.key) {
      setFocusedTile(null);
      return;
    }
    const target: FocusedTile = {
      key: tile.key,
      side: tile.side,
      blockCol: tile.blockCol,
      blockRow: tile.blockRow,
      slotIndex: tile.slotIndex,
    };
    setFocusedTile(target);

    // Compute exact post-expansion 6x6 screen bounds (accounting for -4deg tilt corners) and apply
    // minimal camera reveal ONLY when the expanded card would clip screen edges or Folia's mini-player.
    const expandedRect = bentoTileRect({
      side: tile.side,
      blockCol: tile.blockCol,
      blockRow: tile.blockRow,
      slotIndex: tile.slotIndex,
      cellSize,
      gap: GAP,
      seamHalfGap,
      expandedSlotIndex: tile.slotIndex,
    });
    const ux0 = homeSeamX + camera.current.x + expandedRect.x;
    const uy0 = baseYOffset + camera.current.y + expandedRect.y;
    const ux1 = ux0 + expandedRect.width;
    const uy1 = uy0 + expandedRect.height;
    const corners = [
      rotateAround(ux0, uy0, pivotX, pivotY, tiltDeg),
      rotateAround(ux1, uy0, pivotX, pivotY, tiltDeg),
      rotateAround(ux0, uy1, pivotX, pivotY, tiltDeg),
      rotateAround(ux1, uy1, pivotX, pivotY, tiltDeg),
    ];
    const minSX = Math.min(...corners.map(c => c.x));
    const maxSX = Math.max(...corners.map(c => c.x));
    const minSY = Math.min(...corners.map(c => c.y));
    const maxSY = Math.max(...corners.map(c => c.y));

    const safeLeft = REVEAL_PAD_X;
    const safeRight = view.width - REVEAL_PAD_X;
    const safeTop = REVEAL_PAD_TOP;
    const safeBottom = Math.max(safeTop + 160, view.height - REVEAL_PAD_BOTTOM);

    let dxScreen = 0;
    if (maxSX - minSX > safeRight - safeLeft) {
      dxScreen = (safeLeft + safeRight) / 2 - (minSX + maxSX) / 2;
    } else if (minSX < safeLeft) {
      dxScreen = safeLeft - minSX;
    } else if (maxSX > safeRight) {
      dxScreen = safeRight - maxSX;
    }

    let dyScreen = 0;
    if (maxSY - minSY > safeBottom - safeTop) {
      dyScreen = (safeTop + safeBottom) / 2 - (minSY + maxSY) / 2;
    } else if (minSY < safeTop) {
      dyScreen = safeTop - minSY;
    } else if (maxSY > safeBottom) {
      dyScreen = safeBottom - maxSY;
    }

    if (Math.abs(dxScreen) > 0.5 || Math.abs(dyScreen) > 0.5) {
      const local = toLocalDelta(dxScreen, dyScreen);
      pan({ x: camera.current.x + local.dx, y: camera.current.y + local.dy });
    }
  };

  const pointer = useRef<{
    id: number;
    x: number;
    y: number;
    camera: Camera;
    lastX: number;
    lastY: number;
    time: number;
    vx: number;
    vy: number;
  } | null>(null);

  // Extra vertical inset inside the tilted seam so content stays safely within the viewport corners.
  const tiltInsetY = tiltRad === 0 ? 0 : Math.ceil((seamWidth / 2) * Math.abs(Math.tan(tiltRad)));

  return (
    <div
      ref={root}
      className={`archive-canvas ${reduced ? 'canvas-reduced' : ''} ${closed ? 'ribbon-closed' : ''} ${narrow ? 'is-narrow' : ''} ${collapsed ? 'is-collapsed' : ''}`}
      aria-label={label}
      tabIndex={0}
      data-testid="rank-canvas"
      style={{ '--reflow-curve': curve, '--seam-tilt-inset': `${tiltInsetY}px`, '--seam-width': `${seamWidth}px` } as React.CSSProperties}
      onPointerDown={event => {
        if (event.button !== 0 || (event.target as HTMLElement).closest('.canvas-seam,.window-actions,.bravais-focus-actions,input,select,.edge-return-tab')) return;
        stop();
        dragged.current = false;
        pointer.current = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          camera: { ...camera.current },
          lastX: event.clientX,
          lastY: event.clientY,
          time: performance.now(),
          vx: 0,
          vy: 0,
        };
      }}
      onPointerMove={event => {
        const p = pointer.current;
        if (!p || p.id !== event.pointerId) return;
        if (!dragged.current && Math.hypot(event.clientX - p.x, event.clientY - p.y) < 7) return;
        if (!dragged.current) {
          dragged.current = true;
          setFocusedTile(null);
          event.currentTarget.setPointerCapture(event.pointerId);
        }
        const now = performance.now();
        const dt = Math.max(1, now - p.time);
        const stepDelta = toLocalDelta(event.clientX - p.lastX, event.clientY - p.lastY);
        p.vx = stepDelta.dx / dt;
        p.vy = stepDelta.dy / dt;
        p.lastX = event.clientX;
        p.lastY = event.clientY;
        p.time = now;
        const totalDelta = toLocalDelta(event.clientX - p.x, event.clientY - p.y);
        apply({ x: p.camera.x + totalDelta.dx, y: p.camera.y + totalDelta.dy });
      }}
      onPointerUp={() => {
        const p = pointer.current;
        pointer.current = null;
        if (!p || !dragged.current || reduced || performance.now() - p.time > 85) return;
        const vx = Math.max(-3.6, Math.min(3.6, p.vx));
        const vy = Math.max(-3.6, Math.min(3.6, p.vy));
        const start = { ...camera.current };
        const at = performance.now();
        const coast = (now: number) => {
          const dt = now - at;
          const k = 280 * (1 - Math.exp(-dt / 280));
          apply({ x: start.x + vx * k * 0.28, y: start.y + vy * k * 0.28 });
          if (dt < 1100) frame.current = requestAnimationFrame(coast);
        };
        frame.current = requestAnimationFrame(coast);
      }}
      onPointerCancel={() => {
        pointer.current = null;
        dragged.current = false;
      }}
      onClickCapture={event => {
        if (dragged.current && event.detail !== 0) {
          event.preventDefault();
          event.stopPropagation();
          dragged.current = false;
        }
      }}
      onKeyDown={event => {
        if ((event.target as HTMLElement).closest('input,select,.canvas-seam')) return;
        if (event.key === 'Home') {
          event.preventDefault();
          setClosed(false);
          resetCamera();
          return;
        }
        if (event.key === 'Escape') {
          setFocusedTile(null);
          return;
        }
        const delta = { ArrowLeft: [160, 0], ArrowRight: [-160, 0], ArrowUp: [0, 160], ArrowDown: [0, -160] }[event.key];
        if (delta) {
          event.preventDefault();
          pan({ x: camera.current.x + delta[0], y: camera.current.y + delta[1] });
        }
      }}
    >
      <style>{canvasStyles}</style>

      {/* Collective tilted stage plane: left wall + vertical info seam + right wall share one -4deg plane */}
      <div
        ref={tiltPlane}
        className={`canvas-tilt-plane ${tiltDeg !== 0 ? 'is-tilted' : ''}`}
        style={
          tiltDeg !== 0
            ? { transformOrigin: `${pivotX}px ${pivotY}px`, transform: `rotate(${tiltDeg}deg)` }
            : undefined
        }
      >
        <div ref={tilesLayer} className="canvas-world" data-camera-x={bounds.x} data-camera-y={bounds.y}>
          {tiles.map(tile => {
            if (tile.index < 0) {
              return (
                <div
                  key={tile.key}
                  className="canvas-cell is-empty-frame"
                  aria-hidden="true"
                  style={{ left: tile.x, top: tile.y, width: tile.width, height: tile.height }}
                />
              );
            }
            const active = focusedTile?.key === tile.key;
            const compact = !active && tile.cols <= 2 && tile.rows <= 2;
            const popX = ((tile.width + GAP * 1.4) / Math.max(1, tile.width)).toFixed(4);
            const popY = ((tile.height + GAP * 1.4) / Math.max(1, tile.height)).toFixed(4);
            return (
              <div
                key={tile.key}
                className={`canvas-cell ${active ? 'is-focused' : ''} ${!active && tile.cols >= 4 && tile.rows >= 4 ? 'is-hero' : ''} ${tile.rows > tile.cols ? 'is-tall' : ''} ${compact ? 'is-compact' : ''}`}
                style={{
                  left: tile.x,
                  top: tile.y,
                  width: tile.width,
                  height: tile.height,
                  zIndex: active ? 20 : 1,
                  '--tile-pop-x': popX,
                  '--tile-pop-y': popY,
                } as React.CSSProperties}
                data-rank={tile.index + 1}
              >
                {render(tile.index, active, () => selectTile(tile), tile)}
              </div>
            );
          })}
        </div>

        {/* Vertical tilted seam embedded seamlessly between left and right bento walls */}
        {!narrow && (
          <aside
            ref={seamLayer}
            className={`canvas-seam ${collapsed ? 'is-spine' : 'is-full'}`}
            style={{ width: seamWidth }}
            aria-label={seamTitle}
            inert={closed ? true : undefined}
          >
            <div className="canvas-seam-inner">
              {collapsed ? (
                <button
                  type="button"
                  className="seam-spine-trigger"
                  onClick={() => onCollapsedChange?.(false)}
                  aria-label="展开听歌档案面板"
                  title="展开听歌档案面板"
                >
                  <span className="seam-spine-arrow" aria-hidden="true">›</span>
                  <span className="seam-spine-title">{seamTitle}</span>
                  {seamSubtitle && <span className="seam-spine-sub">{seamSubtitle}</span>}
                </button>
              ) : (
                children
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Narrow-viewport upright sheet (no tilt below 780px) */}
      {narrow && (
        <aside className={`canvas-seam is-narrow-sheet ${collapsed ? 'is-sheet-collapsed' : ''}`} aria-label={seamTitle}>
          {collapsed ? (
            <button type="button" className="narrow-expand-pill" onClick={() => onCollapsedChange?.(false)}>
              <span>{seamTitle}</span>
              {seamSubtitle && <small>{seamSubtitle}</small>}
              <span aria-hidden="true">展开 ▾</span>
            </button>
          ) : (
            <div className="canvas-seam-inner">{children}</div>
          )}
        </aside>
      )}

      {/* Subtle return handle when user pans horizontally away from the vertical seam */}
      {!narrow && seamOffscreen && (
        <button
          type="button"
          className={`edge-return-tab is-${seamOffscreen}`}
          onClick={resetCamera}
          aria-label="回到听歌档案信息栏"
        >
          <span>{seamOffscreen === 'left' ? '‹' : '›'}</span>
          <b>{seamTitle}</b>
        </button>
      )}

      {/* Ambient vignette & subtle grain matching Folia wall craft */}
      <div className="canvas-vignette" aria-hidden="true" />
      <div className="canvas-grain" aria-hidden="true" />
    </div>
  );
});
