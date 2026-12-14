import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BLOCK_COLS,
  BLOCK_ROWS,
  ORIENTED_REFLOWS,
  ORIENTED_TEMPLATES,
  SLOTS_PER_BLOCK,
  bentoTileRect,
  rankCell,
  visibleBentoTiles,
} from '../src/core/canvas';

test('二维重复画布每格有归属，负坐标合法且可到达完整 100 首', () => {
  const reached = new Set<number>();
  for (let row = -30; row < 30; row++) {
    for (let col = -10; col < 10; col++) {
      const c = rankCell(row, col, 100);
      assert(c.index >= 0 && c.index < 100);
      assert(c.column <= col && c.column + c.span > col);
      reached.add(c.index);
    }
  }
  assert.equal(reached.size, 100);
});

test('倾斜密铺 16 组 12x8 块模板无重叠且完整覆盖 96 格', () => {
  assert.equal(ORIENTED_TEMPLATES.length, 16);
  for (const template of ORIENTED_TEMPLATES) {
    const grid = Array.from({ length: BLOCK_ROWS }, () => Array<number>(BLOCK_COLS).fill(0));
    for (const s of template) {
      assert(s.cols > 0 && s.rows > 0);
      for (let r = s.y; r < s.y + s.rows; r++) {
        for (let c = s.x; c < s.x + s.cols; c++) {
          assert(r >= 0 && r < BLOCK_ROWS && c >= 0 && c < BLOCK_COLS, 'slot out of block bounds');
          grid[r][c] += 1;
        }
      }
    }
    for (let r = 0; r < BLOCK_ROWS; r++) {
      for (let c = 0; c < BLOCK_COLS; c++) {
        assert.equal(grid[r][c], 1, `cell (${c},${r}) covered ${grid[r][c]} times`);
      }
    }
  }
});

test('左右分墙密铺绝不侵占竖向信息缝，且可覆盖完整 100 首与空状态画框', () => {
  const seamHalfGap = 190;
  const tiles = visibleBentoTiles({
    count: 100,
    cellSize: 80,
    gap: 8,
    seamHalfGap,
    bounds: { left: -2400, right: 4800, top: -2400, bottom: 4800 },
    maxTiles: 4000,
  });
  const reached = new Set<number>();
  for (const t of tiles) {
    assert(t.index >= 0 && t.index < 100);
    if (t.side === 'left') assert(t.x + t.width <= -seamHalfGap + 0.01);
    else assert(t.x >= seamHalfGap - 0.01);
    reached.add(t.index);
  }
  assert.equal(reached.size, 100);

  const emptyFrames = visibleBentoTiles({
    count: 0,
    cellSize: 80,
    gap: 8,
    seamHalfGap,
    bounds: { left: -600, right: 1200, top: -400, bottom: 800 },
  });
  assert(emptyFrames.length > 0);
  assert(emptyFrames.every(f => f.index === -1));
});

test('16 组朝向 × 12 槽位全部 192 种块内 6x6 展开让位零重叠零空洞', () => {
  assert.equal(ORIENTED_REFLOWS.length, 16);
  for (let o = 0; o < ORIENTED_REFLOWS.length; o++) {
    assert.equal(ORIENTED_REFLOWS[o].length, SLOTS_PER_BLOCK);
    for (let expandedSlot = 0; expandedSlot < SLOTS_PER_BLOCK; expandedSlot++) {
      const layout = ORIENTED_REFLOWS[o][expandedSlot];
      assert.equal(layout.length, SLOTS_PER_BLOCK);
      const grid = Array.from({ length: BLOCK_ROWS }, () => Array<number>(BLOCK_COLS).fill(0));
      for (let i = 0; i < layout.length; i++) {
        const s = layout[i];
        if (i === expandedSlot) {
          assert.equal(s.cols, 6, `orient ${o} slot ${expandedSlot} expanded cols`);
          assert.equal(s.rows, 6, `orient ${o} slot ${expandedSlot} expanded rows`);
        } else {
          assert(s.cols >= 2 && s.rows >= 2, `orient ${o} slot ${expandedSlot} sibling ${i} too small: ${s.cols}x${s.rows}`);
        }
        for (let r = s.y; r < s.y + s.rows; r++) {
          for (let c = s.x; c < s.x + s.cols; c++) {
            assert(r >= 0 && r < BLOCK_ROWS && c >= 0 && c < BLOCK_COLS, 'reflow slot out of bounds');
            grid[r][c] += 1;
          }
        }
      }
      for (let r = 0; r < BLOCK_ROWS; r++) {
        for (let c = 0; c < BLOCK_COLS; c++) {
          assert.equal(grid[r][c], 1, `orient ${o} slot ${expandedSlot} cell (${c},${r}) covered ${grid[r][c]} times`);
        }
      }
    }
  }
});

test('展开任意卡片时全墙零碰撞、不挤压相邻块且不侵占信息缝', () => {
  const seamHalfGap = 248;
  const cellSize = 74;
  const gap = 8;
  const targets = [
    ...Array.from({ length: SLOTS_PER_BLOCK }, (_, slotIndex) => ({ side: 'right' as const, blockCol: 0, blockRow: 0, slotIndex })),
    { side: 'left' as const, blockCol: -1, blockRow: 0, slotIndex: 5 },
    { side: 'right' as const, blockCol: 1, blockRow: 1, slotIndex: 9 },
  ];
  for (const expanded of targets) {
    const tiles = visibleBentoTiles({
      count: 60,
      cellSize,
      gap,
      seamHalfGap,
      expanded,
      bounds: { left: -1200, right: 2400, top: -900, bottom: 1600 },
      maxTiles: 600,
    });
    const active = tiles.find(
      t => t.side === expanded.side && t.blockCol === expanded.blockCol && t.blockRow === expanded.blockRow && t.slotIndex === expanded.slotIndex
    );
    assert(active, 'expanded tile must be present');
    assert.equal(active.cols, 6);
    assert.equal(active.rows, 6);
    const predicted = bentoTileRect({ ...expanded, cellSize, gap, seamHalfGap, expandedSlotIndex: expanded.slotIndex });
    assert(Math.abs(active.x - predicted.x) < 0.001 && Math.abs(active.y - predicted.y) < 0.001);
    assert(Math.abs(active.width - predicted.width) < 0.001 && Math.abs(active.height - predicted.height) < 0.001);

    // Pairwise non-overlap check across all visible tiles and strict seam corridor respect.
    for (let i = 0; i < tiles.length; i++) {
      const a = tiles[i];
      if (a.side === 'left') assert(a.x + a.width <= -seamHalfGap + 0.01);
      else assert(a.x >= seamHalfGap - 0.01);
      for (let j = i + 1; j < tiles.length; j++) {
        const b = tiles[j];
        const overlaps = a.x < b.x + b.width - 0.01 && a.x + a.width > b.x + 0.01 && a.y < b.y + b.height - 0.01 && a.y + a.height > b.y + 0.01;
        assert(!overlaps, `overlap between ${a.key} and ${b.key} when expanding ${expanded.side}:${expanded.blockCol}:${expanded.blockRow}:${expanded.slotIndex}`);
      }
    }
  }
});
