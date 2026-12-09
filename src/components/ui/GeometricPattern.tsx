import { useId } from "react";

const TILE = 120;
const HALF = TILE / 2;
const TAN_22_5 = Math.SQRT2 - 1;
const OCT_R = HALF * TAN_22_5; // 24.8528 — radius of the inner octagon
const OCT_DIAG = HALF * (1 - Math.SQRT1_2); // 17.5736 — diagonal coordinate of inner octagon
const TIP_DIAG = HALF * Math.SQRT1_2; // 42.4264 — diagonal tip of the outer star
const CROSS_IN = HALF - HALF * (3 - 2 * Math.SQRT2); // 49.7056 — inner notch of the central 4-point cross

type Point = readonly [number, number];
type Segment = readonly [Point, Point];

const fmt = (n: number) => n.toFixed(2);

/** One quadrant of the 8-fold girih star-and-cross lattice, mirrored across all 4 quadrants. */
const BASE_SEGMENTS: readonly Segment[] = [
  [
    [HALF, 0],
    [0, OCT_R],
  ],
  [
    [0, HALF],
    [OCT_R, 0],
  ],
  [
    [TIP_DIAG, TIP_DIAG],
    [OCT_R, 0],
  ],
  [
    [TIP_DIAG, TIP_DIAG],
    [0, OCT_R],
  ],
  [
    [TIP_DIAG, TIP_DIAG],
    [CROSS_IN, HALF],
  ],
  [
    [TIP_DIAG, TIP_DIAG],
    [HALF, CROSS_IN],
  ],
];

function buildLatticePath(): string {
  const parts: string[] = [];
  for (const [[x1, y1], [x2, y2]] of BASE_SEGMENTS) {
    for (const sx of [false, true]) {
      for (const sy of [false, true]) {
        const ax = sx ? TILE - x1 : x1;
        const ay = sy ? TILE - y1 : y1;
        const bx = sx ? TILE - x2 : x2;
        const by = sy ? TILE - y2 : y2;
        parts.push(`M${fmt(ax)} ${fmt(ay)}L${fmt(bx)} ${fmt(by)}`);
      }
    }
  }
  return parts.join("");
}

function polygonPath(points: readonly Point[]): string {
  return points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${fmt(x)} ${fmt(y)}`).join("") + "Z";
}

/** Eight-point khatam star (two overlapping squares) centered at (cx, cy). */
function khatamPath(cx: number, cy: number, radius: number): string {
  const inner = radius / (Math.SQRT2 * Math.cos(Math.PI / 8));
  const points: Point[] = Array.from({ length: 16 }, (_, i) => {
    const angle = (i * Math.PI) / 8;
    const r = i % 2 === 0 ? radius : inner;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const;
  });
  return polygonPath(points);
}

function octagonPath(cx: number, cy: number): string {
  return polygonPath([
    [cx + OCT_R, cy],
    [cx + OCT_DIAG, cy + OCT_DIAG],
    [cx, cy + OCT_R],
    [cx - OCT_DIAG, cy + OCT_DIAG],
    [cx - OCT_R, cy],
    [cx - OCT_DIAG, cy - OCT_DIAG],
    [cx, cy - OCT_R],
    [cx + OCT_DIAG, cy - OCT_DIAG],
  ]);
}

const CORNERS: readonly Point[] = [
  [0, 0],
  [TILE, 0],
  [0, TILE],
  [TILE, TILE],
];

const LATTICE_PATH = buildLatticePath();
const OCTAGONS_PATH = CORNERS.map(([cx, cy]) => octagonPath(cx, cy)).join("");
const KHATAMS_PATH = [
  ...CORNERS.map(([cx, cy]) => khatamPath(cx, cy, 13.5)),
  polygonPath([
    [HALF, HALF - 4.5],
    [HALF + 4.5, HALF],
    [HALF, HALF + 4.5],
    [HALF - 4.5, HALF],
  ]),
].join("");

/** Seamless 8-fold Islamic geometric tessellation used behind the hero section. */
export function GeometricPattern({ className = "" }: { className?: string }) {
  const patternId = useId();

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    >
      <defs>
        <pattern id={patternId} width={TILE} height={TILE} patternUnits="userSpaceOnUse">
          <path d={OCTAGONS_PATH} fill="var(--color-gold-500)" fillOpacity={0.11} />
          <path
            d={LATTICE_PATH}
            fill="none"
            stroke="var(--color-gold-500)"
            strokeWidth={1.35}
            strokeOpacity={0.44}
            strokeLinecap="square"
          />
          <path
            d={KHATAMS_PATH}
            fill="var(--color-line)"
            fillOpacity={0.62}
            stroke="var(--color-green-500)"
            strokeWidth={1.25}
            strokeOpacity={0.44}
            strokeLinejoin="miter"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
