// Pixel-art HUD drawn on the game canvas: bitmap 5x7 font + 8-row icons, Endesga-32 colours.
const INK = '#181425'; // tinted dark outline (never pure black)
const WHITE = '#ffffff';
const SHADOW = '#3e2731';
const EDGE = '#5a6988';
const LIGHT = '#8b9bb4';
const MUTED = '#8b9bb4';
const GOLD = '#fee761';
const PAL: Record<string, string> = { o: INK, y: '#fee761', h: '#ffffff', d: '#feae34', r: '#e43b44' };

// 5x7 glyphs, one 5-bit int per row (bit 4 = leftmost pixel)
const GLYPHS: Record<string, number[]> = {
  '0': [14, 17, 19, 21, 25, 17, 14], '1': [4, 12, 4, 4, 4, 4, 14], '2': [14, 17, 1, 2, 4, 8, 31],
  '3': [30, 1, 1, 14, 1, 1, 30], '4': [2, 6, 10, 18, 31, 2, 2], '5': [31, 16, 30, 1, 1, 17, 14],
  '6': [6, 8, 16, 30, 17, 17, 14], '7': [31, 1, 2, 4, 8, 8, 8], '8': [14, 17, 17, 14, 17, 17, 14],
  '9': [14, 17, 17, 15, 1, 2, 12], A: [14, 17, 17, 31, 17, 17, 17], C: [14, 17, 16, 16, 16, 17, 14],
  D: [30, 17, 17, 17, 17, 17, 30], E: [31, 16, 16, 30, 16, 16, 31], I: [14, 4, 4, 4, 4, 4, 14],
  L: [16, 16, 16, 16, 16, 16, 31], M: [17, 27, 21, 21, 17, 17, 17], O: [14, 17, 17, 17, 17, 17, 14],
  R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
  W: [17, 17, 17, 21, 21, 27, 17], Y: [17, 17, 10, 4, 4, 4, 4], '-': [0, 0, 0, 31, 0, 0, 0],
  x: [0, 0, 17, 10, 4, 10, 17], V: [17, 17, 17, 17, 17, 10, 4],
};

const COIN = ['..oooo..', '.oyyyyo.', 'oyhyyyyo', 'oyhyyyyo', 'oyyyyyyo', 'oyyyyddo', '.oyyddo.', '..oooo..'];
const HEART = ['.ooo.ooo.', 'orrrorrro', 'orhrrrrro', 'orrrrrrro', '.orrrrro.', '..orrro..', '...oro...', '....o....'];

const S = 2; // icon pixel scale

function sprite(ctx: CanvasRenderingContext2D, rows: string[], x: number, y: number) {
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const c = PAL[row[i]];
      if (!c) continue;
      ctx.fillStyle = c;
      ctx.fillRect(x + i * S, y + j * S, S, S);
    }
  });
}

function glyph(ctx: CanvasRenderingContext2D, ch: string, x: number, y: number, color: string, sc: number) {
  const rows = GLYPHS[ch];
  if (!rows) return;
  ctx.fillStyle = color;
  rows.forEach((bits, j) => {
    for (let i = 0; i < 5; i++) if (bits & (16 >> i)) ctx.fillRect(x + i * sc, y + j * sc, sc, sc);
  });
}

/** Text with a 1px dark drop shadow (bottom-right, matches top-left light). Returns its width. */
function text(ctx: CanvasRenderingContext2D, str: string, x: number, y: number, color = WHITE, sc = 2) {
  const adv = 6 * sc;
  [...str].forEach((ch, i) => glyph(ctx, ch, x + i * adv + 1, y + 1, SHADOW, sc));
  [...str].forEach((ch, i) => glyph(ctx, ch, x + i * adv, y, color, sc));
  return str.length * adv - sc;
}

/** Plate: 2px border, corner-cut, 1px top highlight. */
function plate(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = EDGE;
  ctx.fillRect(x + 2, y, w - 4, h);
  ctx.fillRect(x, y + 2, w, h - 4);
  ctx.fillStyle = INK;
  ctx.fillRect(x + 4, y + 2, w - 8, h - 4);
  ctx.fillRect(x + 2, y + 4, w - 4, h - 8);
  ctx.fillStyle = LIGHT; // highlight pixel row
  ctx.fillRect(x + 4, y + 2, w - 8, 1);
}

export interface HudData {
  score: number; coins: number; lives: number; timeLeft: number;
  world: string; // e.g. "1-1" or "DAILY"
  slide: number; // 0..4px slide-in offset from the edge
  coinPop: boolean; // lifts the coin counter 2px for a few frames
  hurt: boolean; // red border flash
}

export function drawHud(ctx: CanvasRenderingContext2D, w: number, h: number, d: HudData) {
  const M = 8; // safe margin (>= 4px)
  const y = M - d.slide;
  const H = 38;
  const P = 8; // plate padding
  const label = (t: string, x: number) => text(ctx, t, x, y + 6, MUTED, 1);

  // Left plate: SCORE | coins | TIME
  const lw = P + 60 + 14 + 56 + 14 + 36 + P;
  plate(ctx, M, y, lw, H);
  let x = M + P;
  label('SCORE', x);
  text(ctx, String(d.score).padStart(5, '0'), x, y + 17);
  x += 60 + 14;
  const pop = d.coinPop ? 2 : 0;
  sprite(ctx, COIN, x, y + 12 - pop);
  text(ctx, `x${String(d.coins).padStart(2, '0')}`, x + 20, y + 17 - pop, GOLD);
  x += 56 + 14;
  label('TIME', x);
  text(ctx, String(d.timeLeft).padStart(3, '0'), x, y + 17, d.timeLeft <= 30 ? '#f77622' : WHITE);

  // Centre plate: WORLD
  const ww = Math.max(d.world.length * 12, 5 * 6) + 2 * P;
  const wx = Math.round((w - ww) / 2);
  plate(ctx, wx, y, ww, H);
  label('WORLD', wx + Math.round((ww - 29) / 2));
  text(ctx, d.world, wx + Math.round((ww - (d.world.length * 12 - 2)) / 2), y + 17, GOLD);

  // Right plate: lives (icon + number, so state never relies on colour alone)
  const lv = `x${d.lives}`;
  const rw = P + 18 + 6 + lv.length * 12 + P;
  plate(ctx, w - M - rw, y, rw, H);
  sprite(ctx, HEART, w - M - rw + P, y + 11);
  text(ctx, lv, w - M - rw + P + 24, y + 12, d.lives <= 1 ? '#f6757a' : WHITE);

  if (d.hurt) {
    ctx.fillStyle = '#e43b44';
    ctx.fillRect(0, 0, w, 2); ctx.fillRect(0, h - 2, w, 2);
    ctx.fillRect(0, 0, 2, h); ctx.fillRect(w - 2, 0, 2, h);
  }
}
