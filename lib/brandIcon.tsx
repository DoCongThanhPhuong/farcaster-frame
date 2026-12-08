// Pixel-art brand mark (the runner sprite). Shared by favicon, splash, OG image and navbar.
import { PAL, RUNNER } from './sprites';

const FULL = RUNNER.idle;

/** width should be a multiple of 10 so every sprite pixel is a whole number of screen pixels. */
export function PixelMark({ width, head = false }: { width: number; head?: boolean }) {
  const ROWS = head ? [...FULL.slice(0, 7), '..oooooo..'] : FULL; // head: cap + face only, readable at 16px
  return (
    <svg width={width} height={(width * ROWS.length) / 10} viewBox={`0 0 10 ${ROWS.length}`} shapeRendering="crispEdges">
      {ROWS.flatMap((row, y) =>
        [...row].map((c, x) => (PAL[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PAL[c]} /> : null))
      )}
    </svg>
  );
}
