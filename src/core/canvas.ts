export type BentoSlot = { x: number; y: number; cols: number; rows: number };
export type BentoExpandedTarget = {
  side: 'left' | 'right';
  blockCol: number;
  blockRow: number;
  slotIndex: number;
};
export type BentoTile = {
  key: string;
  index: number;
  side: 'left' | 'right';
  blockCol: number;
  blockRow: number;
  slotIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  cols: number;
  rows: number;
};

export const BLOCK_COLS = 12;
export const BLOCK_ROWS = 8;
export const SLOTS_PER_BLOCK = 12;

type SlotTuple = readonly [number, number, number, number];

// Four exact 12x8 gap-free editorial bento templates mixing hero, tall portrait, wide and square cells.
const BASE_TEMPLATES: readonly BentoSlot[][] = [
  [
    { x: 0, y: 0, cols: 3, rows: 2 },
    { x: 3, y: 0, cols: 6, rows: 4 },
    { x: 9, y: 0, cols: 3, rows: 2 },
    { x: 0, y: 2, cols: 3, rows: 2 },
    { x: 9, y: 2, cols: 3, rows: 4 },
    { x: 0, y: 4, cols: 4, rows: 4 },
    { x: 4, y: 4, cols: 2, rows: 2 },
    { x: 6, y: 4, cols: 3, rows: 2 },
    { x: 4, y: 6, cols: 2, rows: 2 },
    { x: 6, y: 6, cols: 2, rows: 2 },
    { x: 8, y: 6, cols: 2, rows: 2 },
    { x: 10, y: 6, cols: 2, rows: 2 },
  ],
  [
    { x: 0, y: 0, cols: 2, rows: 3 },
    { x: 2, y: 0, cols: 2, rows: 3 },
    { x: 4, y: 0, cols: 2, rows: 3 },
    { x: 6, y: 0, cols: 6, rows: 4 },
    { x: 0, y: 3, cols: 6, rows: 2 },
    { x: 6, y: 4, cols: 2, rows: 4 },
    { x: 8, y: 4, cols: 2, rows: 4 },
    { x: 10, y: 4, cols: 2, rows: 2 },
    { x: 0, y: 5, cols: 2, rows: 3 },
    { x: 2, y: 5, cols: 2, rows: 3 },
    { x: 4, y: 5, cols: 2, rows: 3 },
    { x: 10, y: 6, cols: 2, rows: 2 },
  ],
  [
    { x: 0, y: 0, cols: 6, rows: 4 },
    { x: 6, y: 0, cols: 6, rows: 3 },
    { x: 6, y: 3, cols: 4, rows: 3 },
    { x: 10, y: 3, cols: 2, rows: 2 },
    { x: 0, y: 4, cols: 4, rows: 2 },
    { x: 4, y: 4, cols: 2, rows: 2 },
    { x: 10, y: 5, cols: 2, rows: 3 },
    { x: 0, y: 6, cols: 2, rows: 2 },
    { x: 2, y: 6, cols: 2, rows: 2 },
    { x: 4, y: 6, cols: 2, rows: 2 },
    { x: 6, y: 6, cols: 2, rows: 2 },
    { x: 8, y: 6, cols: 2, rows: 2 },
  ],
  [
    { x: 0, y: 0, cols: 2, rows: 2 },
    { x: 2, y: 0, cols: 2, rows: 2 },
    { x: 4, y: 0, cols: 4, rows: 3 },
    { x: 8, y: 0, cols: 2, rows: 4 },
    { x: 10, y: 0, cols: 2, rows: 4 },
    { x: 0, y: 2, cols: 2, rows: 3 },
    { x: 2, y: 2, cols: 2, rows: 2 },
    { x: 4, y: 3, cols: 4, rows: 3 },
    { x: 2, y: 4, cols: 2, rows: 2 },
    { x: 8, y: 4, cols: 4, rows: 4 },
    { x: 0, y: 5, cols: 2, rows: 3 },
    { x: 2, y: 6, cols: 6, rows: 2 },
  ],
];

// Precomputed optimal exact-cover in-block reflow tables (matching Folia's Bravais 12x8 re-gearing).
// For each base template (0..3) and each expanded slot (0..11), the expanded card grows to 6x6
// while the remaining 11 cards re-gear into the remaining 60 cells of the SAME 12x8 block with
// zero overlap, zero gaps, and zero displacement of neighboring blocks or the vertical seam.
const BASE_REFLOWS: readonly (readonly (readonly SlotTuple[])[])[] = [
  [
    [[0,0,6,6],[8,0,2,2],[10,0,2,2],[6,0,2,2],[8,2,4,2],[0,6,4,2],[6,2,2,2],[6,4,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,4,2,4]],
    [[0,0,3,2],[3,0,6,6],[9,0,3,2],[0,2,3,2],[9,2,3,2],[0,6,4,2],[0,4,3,2],[9,4,3,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[6,0,6,6],[0,2,2,2],[4,0,2,2],[0,4,4,4],[4,4,2,2],[2,2,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],
    [[6,0,2,2],[8,0,2,2],[10,0,2,2],[0,0,6,6],[8,2,4,2],[0,6,4,2],[6,2,2,2],[6,4,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,4,2,4]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[0,2,2,2],[6,0,6,6],[0,4,4,4],[4,4,2,2],[2,2,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],
    [[0,0,2,2],[6,0,2,2],[10,0,2,2],[2,0,2,2],[9,2,3,4],[0,2,6,6],[4,0,2,2],[6,2,3,4],[8,0,2,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],
    [[0,0,2,2],[8,0,2,2],[10,0,2,2],[0,2,2,2],[10,2,2,4],[0,4,2,4],[2,0,6,6],[8,2,2,4],[2,6,4,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],
    [[0,0,2,2],[4,0,2,2],[9,0,3,2],[0,2,4,2],[10,2,2,4],[0,4,2,4],[2,0,2,2],[4,2,6,6],[2,6,2,2],[2,4,2,2],[6,0,3,2],[10,6,2,2]],
    [[0,0,2,2],[4,0,2,2],[9,0,3,2],[0,2,2,2],[10,2,2,4],[0,4,2,4],[2,0,2,2],[6,0,3,2],[2,2,6,6],[8,2,2,4],[8,6,2,2],[10,6,2,2]],
    [[0,0,2,2],[6,0,3,2],[9,0,3,2],[0,2,2,2],[10,2,2,4],[0,4,2,4],[4,0,2,2],[8,2,2,4],[2,0,2,2],[2,2,6,6],[8,6,2,2],[10,6,2,2]],
    [[0,0,2,2],[4,0,2,2],[9,0,3,2],[0,2,4,2],[10,2,2,4],[0,4,2,4],[2,0,2,2],[6,0,3,2],[2,6,2,2],[2,4,2,2],[4,2,6,6],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[0,2,2,2],[10,6,2,2],[0,4,4,4],[4,4,2,2],[2,2,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[6,0,6,6]],
  ],
  [
    [[0,0,6,6],[6,0,2,2],[8,0,2,2],[8,2,4,2],[6,2,2,2],[6,4,2,4],[8,4,2,4],[10,0,2,2],[0,6,2,2],[2,6,2,2],[4,6,2,2],[10,4,2,4]],
    [[0,0,3,2],[3,0,6,6],[0,2,3,2],[9,0,3,4],[0,4,3,2],[6,6,2,2],[8,6,2,2],[9,4,3,2],[0,6,2,2],[2,6,2,2],[4,6,2,2],[10,6,2,2]],
    [[0,0,3,2],[0,2,3,2],[3,0,6,6],[9,0,3,4],[0,4,3,2],[6,6,2,2],[8,6,2,2],[9,4,3,2],[0,6,2,2],[2,6,2,2],[4,6,2,2],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[6,0,6,6],[0,2,2,2],[4,2,2,6],[6,6,2,2],[8,6,2,2],[0,4,2,4],[2,5,2,3],[2,2,2,3],[10,6,2,2]],
    [[0,0,2,2],[0,2,2,2],[8,0,2,2],[10,0,2,2],[2,0,6,6],[6,6,2,2],[8,2,2,6],[10,2,2,4],[0,4,2,4],[2,6,2,2],[4,6,2,2],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,2],[0,2,4,3],[4,2,6,6],[10,2,2,2],[10,4,2,2],[0,5,2,3],[2,5,2,3],[6,0,2,2],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,2],[0,2,4,2],[6,0,2,2],[4,2,6,6],[10,2,2,4],[0,4,2,4],[2,6,2,2],[2,4,2,2],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[2,2,4,2],[0,2,2,2],[6,6,2,2],[8,6,2,2],[6,0,6,6],[0,4,2,4],[2,4,2,4],[4,4,2,4],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,4],[0,2,2,2],[6,0,2,2],[8,4,2,4],[10,4,2,2],[2,2,6,6],[0,6,2,2],[0,4,2,2],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,4],[0,2,2,3],[8,4,2,2],[8,6,2,2],[10,4,2,2],[0,5,2,3],[2,2,6,6],[6,0,2,2],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,4],[0,2,2,2],[6,0,2,2],[8,4,2,4],[10,4,2,2],[0,6,2,2],[0,4,2,2],[2,2,6,6],[10,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,2,2],[0,2,4,3],[4,2,2,3],[6,0,2,2],[10,0,2,2],[0,5,2,3],[2,5,2,3],[4,5,2,3],[6,2,6,6]],
  ],
  [
    [[0,0,6,6],[8,0,2,2],[8,2,4,3],[10,0,2,2],[6,0,2,2],[6,2,2,2],[10,5,2,3],[0,6,2,2],[2,6,2,2],[4,6,2,2],[6,4,2,4],[8,5,2,3]],
    [[0,0,3,2],[3,0,6,6],[9,0,3,3],[9,3,3,3],[0,4,3,2],[0,2,3,2],[10,6,2,2],[0,6,2,2],[2,6,2,2],[4,6,2,2],[6,6,2,2],[8,6,2,2]],
    [[2,0,2,2],[10,0,2,2],[4,0,6,6],[10,2,2,3],[0,2,2,3],[0,0,2,2],[10,5,2,3],[0,5,2,3],[2,2,2,6],[4,6,2,2],[6,6,2,2],[8,6,2,2]],
    [[2,0,2,2],[4,0,2,2],[2,2,4,2],[6,0,6,6],[0,0,2,2],[4,4,2,2],[10,6,2,2],[0,2,2,2],[0,4,4,4],[4,6,2,2],[6,6,2,2],[8,6,2,2]],
    [[6,0,2,2],[8,0,2,2],[8,2,2,3],[10,0,2,2],[0,0,6,6],[6,2,2,2],[10,2,2,6],[0,6,2,2],[2,6,2,2],[4,6,2,2],[6,4,2,4],[8,5,2,3]],
    [[0,0,2,2],[8,0,2,2],[8,2,4,3],[10,0,2,2],[0,2,2,2],[2,0,6,6],[10,5,2,3],[0,4,2,4],[2,6,2,2],[4,6,2,2],[6,6,2,2],[8,5,2,3]],
    [[2,0,2,2],[4,0,2,2],[2,2,4,2],[10,6,2,2],[0,0,2,2],[4,4,2,2],[6,0,6,6],[0,2,2,2],[0,4,4,4],[4,6,2,2],[6,6,2,2],[8,6,2,2]],
    [[6,0,2,2],[8,0,2,2],[8,2,2,3],[10,0,2,2],[0,6,2,2],[6,2,2,2],[10,2,2,6],[0,0,6,6],[2,6,2,2],[4,6,2,2],[6,4,2,4],[8,5,2,3]],
    [[2,0,2,2],[8,0,4,3],[8,3,2,3],[10,3,2,2],[0,2,2,4],[4,0,2,2],[10,5,2,3],[0,6,2,2],[2,2,6,6],[0,0,2,2],[6,0,2,2],[8,6,2,2]],
    [[2,0,2,2],[8,0,4,3],[8,3,2,3],[10,3,2,2],[0,0,2,2],[4,0,2,2],[10,5,2,3],[0,6,2,2],[0,2,2,4],[2,2,6,6],[6,0,2,2],[8,6,2,2]],
    [[2,0,2,2],[8,0,4,2],[6,0,2,2],[10,2,2,2],[0,2,4,4],[4,0,2,2],[10,6,2,2],[0,6,2,2],[2,6,2,2],[0,0,2,2],[4,2,6,6],[10,4,2,2]],
    [[2,0,2,2],[6,0,4,2],[10,0,2,3],[10,3,2,2],[0,4,4,2],[0,0,2,2],[10,5,2,3],[0,6,2,2],[2,6,2,2],[0,2,4,2],[4,0,2,2],[4,2,6,6]],
  ],
  [
    [[2,0,6,6],[0,0,2,2],[8,2,4,2],[8,0,2,2],[10,0,2,2],[0,2,2,2],[0,4,2,2],[6,6,2,2],[2,6,2,2],[8,4,4,4],[0,6,2,2],[4,6,2,2]],
    [[0,0,2,2],[2,0,6,6],[8,2,4,2],[8,0,2,2],[10,0,2,2],[0,2,2,2],[0,4,2,2],[6,6,2,2],[2,6,2,2],[8,4,4,4],[0,6,2,2],[4,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,6,6],[10,0,2,2],[10,2,2,2],[0,2,2,3],[2,2,2,2],[8,6,2,2],[2,4,2,2],[10,4,2,4],[0,5,2,3],[2,6,6,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[6,0,6,6],[10,6,2,2],[0,2,2,2],[2,2,2,2],[4,2,2,4],[2,4,2,2],[8,6,2,2],[0,4,2,4],[2,6,6,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[4,2,2,2],[6,0,6,6],[0,2,2,2],[2,2,2,2],[4,4,2,2],[2,4,2,2],[8,6,4,2],[0,4,2,4],[2,6,6,2]],
    [[0,0,2,2],[0,2,2,2],[8,2,4,2],[8,0,2,2],[10,0,2,2],[2,0,6,6],[0,4,2,2],[6,6,2,2],[2,6,2,2],[8,4,4,4],[0,6,2,2],[4,6,2,2]],
    [[0,0,2,2],[0,2,2,2],[8,2,4,2],[8,0,2,2],[10,0,2,2],[0,4,2,2],[2,0,6,6],[6,6,2,2],[2,6,2,2],[8,4,4,4],[0,6,2,2],[4,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[6,0,4,2],[10,0,2,2],[0,2,2,3],[2,2,2,2],[4,2,6,6],[2,4,2,2],[10,2,2,6],[0,5,2,3],[2,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[6,0,2,2],[8,0,2,4],[10,0,2,4],[0,2,2,3],[4,0,2,2],[8,4,2,2],[2,2,6,6],[10,4,2,4],[0,5,2,3],[8,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[6,0,2,2],[8,0,4,2],[0,2,2,3],[2,2,2,2],[4,2,2,4],[2,4,2,2],[6,2,6,6],[0,5,2,3],[2,6,4,2]],
    [[0,0,2,2],[2,0,2,2],[6,0,2,2],[8,0,2,4],[10,0,2,4],[0,2,2,3],[4,0,2,2],[8,4,2,2],[0,5,2,3],[10,4,2,4],[2,2,6,6],[8,6,2,2]],
    [[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,2,2],[10,0,2,4],[0,2,2,3],[2,2,2,2],[6,0,2,2],[2,4,2,4],[10,4,2,4],[0,5,2,3],[4,2,6,6]],
  ],
];

const flipX = (slots: readonly BentoSlot[]): BentoSlot[] =>
  slots.map(s => ({ ...s, x: BLOCK_COLS - s.x - s.cols }));
const flipY = (slots: readonly BentoSlot[]): BentoSlot[] =>
  slots.map(s => ({ ...s, y: BLOCK_ROWS - s.y - s.rows }));
const tupleToSlot = ([x, y, cols, rows]: SlotTuple): BentoSlot => ({ x, y, cols, rows });

export const ORIENTED_TEMPLATES: readonly BentoSlot[][] = BASE_TEMPLATES.flatMap(t => [
  t.map(s => ({ ...s })),
  flipX(t),
  flipY(t),
  flipX(flipY(t)),
]);

export const ORIENTED_REFLOWS: readonly (readonly BentoSlot[][])[] = BASE_REFLOWS.flatMap(reflows => {
  const base = reflows.map(layout => layout.map(tupleToSlot));
  return [
    base,
    base.map(flipX),
    base.map(flipY),
    base.map(layout => flipX(flipY(layout))),
  ];
});

const mod = (n: number, m: number) => ((n % m) + m) % m;

export function bentoBlockOrientation(blockCol: number, blockRow: number): number {
  // Keep block (0, 0) anchored to template 2 (hero 6x4 at top-left, hugging the seam right edge).
  if (blockCol === 0 && blockRow === 0) return 8;
  const hash = Math.imul(blockCol, 73856093) ^ Math.imul(blockRow, 19349663) ^ Math.imul(blockCol + blockRow, 83492791);
  return mod(hash, ORIENTED_TEMPLATES.length);
}

export function bentoBlockTemplate(blockCol: number, blockRow: number): readonly BentoSlot[] {
  return ORIENTED_TEMPLATES[bentoBlockOrientation(blockCol, blockRow)];
}

export function bentoExpandedTemplate(blockCol: number, blockRow: number, expandedSlotIndex: number): readonly BentoSlot[] {
  const orient = bentoBlockOrientation(blockCol, blockRow);
  const slot = mod(expandedSlotIndex, SLOTS_PER_BLOCK);
  return ORIENTED_REFLOWS[orient][slot];
}

export function bentoTileRect(options: {
  side: 'left' | 'right';
  blockCol: number;
  blockRow: number;
  slotIndex: number;
  cellSize: number;
  gap: number;
  seamHalfGap: number;
  expandedSlotIndex?: number | null;
}): { x: number; y: number; width: number; height: number; cols: number; rows: number } {
  const { side, blockCol, blockRow, slotIndex, cellSize, gap, seamHalfGap, expandedSlotIndex = null } = options;
  const pitch = cellSize + gap;
  const blockW = BLOCK_COLS * pitch;
  const blockH = BLOCK_ROWS * pitch;
  const shiftX = side === 'left' ? -seamHalfGap : seamHalfGap;
  const bx = blockCol * blockW + shiftX;
  const by = blockRow * blockH;
  const slots =
    expandedSlotIndex != null && expandedSlotIndex >= 0 && expandedSlotIndex < SLOTS_PER_BLOCK
      ? bentoExpandedTemplate(blockCol, blockRow, expandedSlotIndex)
      : bentoBlockTemplate(blockCol, blockRow);
  const s = slots[mod(slotIndex, SLOTS_PER_BLOCK)];
  return {
    x: bx + s.x * pitch + gap / 2,
    y: by + s.y * pitch + gap / 2,
    width: s.cols * pitch - gap,
    height: s.rows * pitch - gap,
    cols: s.cols,
    rows: s.rows,
  };
}

export function bentoLatticePeriod(count: number): { blocksPerRow: number; blockRows: number; cellSlots: number } {
  const blocks = Math.max(1, Math.ceil(Math.max(1, count) / SLOTS_PER_BLOCK));
  const blocksPerRow = blocks <= 1 ? 1 : Math.max(1, Math.round(Math.sqrt((2.1 * blocks * BLOCK_ROWS) / BLOCK_COLS)));
  const blockRows = Math.ceil(blocks / blocksPerRow);
  return { blocksPerRow, blockRows, cellSlots: blocksPerRow * blockRows * SLOTS_PER_BLOCK };
}

export function visibleBentoTiles(options: {
  count: number;
  cellSize: number;
  gap: number;
  seamHalfGap: number;
  bounds: { left: number; right: number; top: number; bottom: number };
  expanded?: BentoExpandedTarget | null;
  maxTiles?: number;
}): BentoTile[] {
  const { count, cellSize, gap, seamHalfGap, bounds, expanded = null, maxTiles = 260 } = options;
  const pitch = cellSize + gap;
  const blockW = BLOCK_COLS * pitch;
  const blockH = BLOCK_ROWS * pitch;
  const period = bentoLatticePeriod(count);
  const out: BentoTile[] = [];

  const minRow = Math.floor(bounds.top / blockH) - 1;
  const maxRow = Math.ceil(bounds.bottom / blockH) + 1;

  // Left half-wall: blockCol < 0, shifted left by seamHalfGap.
  const leftMinCol = Math.floor((bounds.left + seamHalfGap) / blockW) - 1;
  const leftMaxCol = Math.min(-1, Math.ceil((bounds.right + seamHalfGap) / blockW));

  // Right half-wall: blockCol >= 0, shifted right by seamHalfGap.
  const rightMinCol = Math.max(0, Math.floor((bounds.left - seamHalfGap) / blockW));
  const rightMaxCol = Math.ceil((bounds.right - seamHalfGap) / blockW) + 1;

  const emitBlock = (blockCol: number, blockRow: number, side: 'left' | 'right') => {
    const shiftX = side === 'left' ? -seamHalfGap : seamHalfGap;
    const bx = blockCol * blockW + shiftX;
    const by = blockRow * blockH;
    const localCol = mod(blockCol, period.blocksPerRow);
    const localRow = mod(blockRow, period.blockRows);
    const baseSlot = (localRow * period.blocksPerRow + localCol) * SLOTS_PER_BLOCK;
    const isExpandedBlock =
      count > 0 &&
      expanded != null &&
      expanded.side === side &&
      expanded.blockCol === blockCol &&
      expanded.blockRow === blockRow;
    const slots = isExpandedBlock
      ? bentoExpandedTemplate(blockCol, blockRow, expanded.slotIndex)
      : bentoBlockTemplate(blockCol, blockRow);

    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      const x = bx + s.x * pitch + gap / 2;
      const y = by + s.y * pitch + gap / 2;
      const width = s.cols * pitch - gap;
      const height = s.rows * pitch - gap;
      // Keep every slot of the active expanded block mounted so all 12 cards re-gear smoothly together.
      if (!isExpandedBlock && (x + width < bounds.left || x > bounds.right || y + height < bounds.top || y > bounds.bottom)) continue;
      const index = count > 0 ? mod(baseSlot + i, count) : -1;
      out.push({
        key: `${side}:${blockCol}:${blockRow}:${i}`,
        index,
        side,
        blockCol,
        blockRow,
        slotIndex: i,
        x,
        y,
        width,
        height,
        cols: s.cols,
        rows: s.rows,
      });
      if (out.length >= maxTiles) return true;
    }
    return false;
  };

  for (let row = minRow; row <= maxRow; row++) {
    for (let col = rightMinCol; col <= rightMaxCol; col++) {
      if (emitBlock(col, row, 'right')) return out;
    }
    for (let col = leftMaxCol; col >= leftMinCol; col--) {
      if (emitBlock(col, row, 'left')) return out;
    }
  }
  return out;
}

// Preserved legacy helper for compatibility with existing tests.
export function rankCell(row: number, column: number, count: number) {
  const band = Math.floor(column / 5), col = ((column % 5) + 5) % 5;
  const wide = row % 2 === 0 ? 0 : 2;
  const slot = col < wide ? col : col === wide || col === wide + 1 ? wide : col - 1;
  const index = ((row * 4 + band * 4 + slot) % count + count) % count;
  return { index, column: band * 5 + (slot < wide ? slot : slot === wide ? wide : slot + 1), span: slot === wide ? 2 : 1 };
}
