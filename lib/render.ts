// Canvas scene drawing: backdrop and runner sprite. Pure functions of their arguments.
import { PAL, RUNNER } from './sprites';

export const CANVAS_WIDTH = 480;
export const CANVAS_HEIGHT = 280;

const CLOUDS = [
  { x: 30, y: 54, w: 54 }, { x: 170, y: 90, w: 40 }, { x: 290, y: 44, w: 64 }, { x: 400, y: 100, w: 46 },
];
const CLOUD_SPAN = 480;

// Day scene, flat Endesga-32 fills: sky -> far mountains (18%) -> near hills (38%)
export function drawBackdrop(ctx: CanvasRenderingContext2D, cameraX: number, tick: number, reducedMotion: boolean) {
  ctx.fillStyle = '#0099db';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.fillStyle = '#fee761'; // sun, top-left light source
  ctx.fillRect(60, 28, 24, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(64, 32, 4, 4);

  const drift = reducedMotion ? 0 : tick * 0.1;
  for (let rep = -1; rep <= 1; rep++) {
    for (const c of CLOUDS) {
      const cx = Math.round(c.x + rep * CLOUD_SPAN - ((cameraX * 0.1 + drift) % CLOUD_SPAN));
      if (cx + c.w < 0 || cx > CANVAS_WIDTH) continue;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx, c.y, c.w, 12);
      ctx.fillRect(cx + 8, c.y - 8, c.w - 22, 10);
      ctx.fillStyle = '#c0cbdc'; // shadow tone
      ctx.fillRect(cx, c.y + 9, c.w, 3);
    }
  }

  const tri = (shift: number, span: number, base: number, peak: number, color: string, snow: boolean) => {
    const off = -((cameraX * shift) % span);
    ctx.fillStyle = color;
    for (let x = off - span; x < CANVAS_WIDTH + span; x += span) {
      ctx.beginPath();
      ctx.moveTo(x, base);
      ctx.lineTo(x + span / 2, peak);
      ctx.lineTo(x + span, base);
      ctx.closePath();
      ctx.fill();
      if (snow) {
        ctx.fillStyle = '#c0cbdc';
        ctx.fillRect(x + span / 2 - 6, peak, 12, 8);
        ctx.fillStyle = color;
      }
    }
  };
  tri(0.18, 200, 240, 130, '#5a6988', true);
  tri(0.38, 150, 242, 188, '#3e8948', false);
}

// Sprite frames cycle runA, runB, runC, runB while walking; 2px stretch at jump rise.
const RUN_CYCLE = ['runA', 'runB', 'runC', 'runB'] as const;

export function drawRunner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  facing: 'left' | 'right',
  grounded: boolean,
  vx: number,
  vy: number,
  animTick: number,
  invulnerable: number
) {
  // invulnerable: blink every 4 frames (pixel style, no alpha)
  if (invulnerable > 0 && Math.floor(invulnerable / 4) % 2 === 0) return;
  const frame = !grounded ? 'jump' : Math.abs(vx) > 0.4 ? RUN_CYCLE[Math.floor(animTick) % 4] : 'idle';
  const S = 2;
  const rows = RUNNER[frame];
  const stretch = !grounded && vy < 0 ? 2 : 0;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y) - stretch);
  if (facing === 'left') {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const c = PAL[row[i]];
      if (!c) continue;
      ctx.fillStyle = c;
      ctx.fillRect(i * S, j * S, S, j === rows.length - 1 ? S + stretch : S);
    }
  });
  ctx.restore();
}
