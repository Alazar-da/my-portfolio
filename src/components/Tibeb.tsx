import { useId } from 'react';

/**
 * Woven border inspired by tibeb, the patterned band on Ethiopian cotton cloth.
 * Each tile is a grid of small cells, so every diagonal is stepped like thread.
 */
const W = 16;
const H = 28;

function thread(x: number, y: number): string | null {
  if (y === 0 || y === H - 1) return 'a';
  if (y === 2 || y === H - 3) return 'b';
  // sawtooth beside the outer lines
  const edge = Math.min(y - 3, H - 4 - y);
  if (edge >= 0 && edge < 4 && Math.abs((x % 8) - 3.5) < 4 - edge) return 'c';
  // stepped lozenge in the middle
  const d = Math.abs(x - 7.5) + Math.abs(y - 13.5);
  if (d <= 2) return 'b';
  if (d <= 3) return null;
  if (d <= 5) return 'a';
  if (d <= 6) return null;
  if (d <= 7) return 'c';
  // small cross where lozenges meet
  const e = Math.min(x, W - 1 - x) + Math.abs(y - 13.5);
  return e <= 1.5 ? 'b' : null;
}

const paths: Record<string, string> = { a: '', b: '', c: '' };
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const t = thread(x, y);
    if (t) paths[t] += `M${x} ${y}h1v1h-1z`;
  }

export default function Tibeb({ cell = 4, rows = 1, className = '' }: { cell?: number; rows?: number; className?: string }) {
  const id = useId();
  return (
    <svg className={`tibeb ${className}`} width="100%" height={H * rows * cell} aria-hidden="true">
      <defs>
        <pattern id={id} width={W} height={H} patternUnits="userSpaceOnUse" patternTransform={`scale(${cell})`} shapeRendering="crispEdges">
          {Object.entries(paths).map(([k, d]) => (
            <path key={k} d={d} className={`thread-${k}`} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
