import { useMemo } from "react";
import { useReducedMotion } from "../../perf/useReducedMotion";

interface GearShapeProps {
  cx: number;
  cy: number;
  pitchR: number;
  teeth: number;
  fill: string;
  stroke: string;
  phaseDeg?: number;
  durationSec: number;
  reverse?: boolean;
  reducedMotion: boolean;
}

/**
 * Builds a gear strictly centered at local origin (0, 0) with tooth 0 pointing at 0 rad.
 * Using local origin + SVG animateTransform eliminates any CSS bounding-box wobble.
 */
function buildCenteredGearPath(pitchR: number, teeth: number): string {
  const mod = (2 * pitchR) / teeth;
  const outerR = pitchR + 0.85 * mod;
  const rootR = pitchR - 1.05 * mod;
  const step = (Math.PI * 2) / teeth;
  const parts: string[] = [];

  for (let i = 0; i < teeth; i += 1) {
    const center = i * step;
    const aRootStart = center - step * 0.31;
    const aTipStart = center - step * 0.17;
    const aTipEnd = center + step * 0.17;
    const aRootEnd = center + step * 0.31;

    const pt = (angle: number, r: number) =>
      `${(Math.cos(angle) * r).toFixed(2)} ${(Math.sin(angle) * r).toFixed(2)}`;

    if (i === 0) {
      parts.push(`M ${pt(aRootStart, rootR)}`);
    } else {
      parts.push(`L ${pt(aRootStart, rootR)}`);
    }
    parts.push(`L ${pt(aTipStart, outerR)}`);
    parts.push(`L ${pt(aTipEnd, outerR)}`);
    parts.push(`L ${pt(aRootEnd, rootR)}`);
  }

  parts.push("Z");
  return parts.join(" ");
}

function GearWheel({
  cx,
  cy,
  pitchR,
  teeth,
  fill,
  stroke,
  phaseDeg = 0,
  durationSec,
  reverse = false,
  reducedMotion,
}: GearShapeProps) {
  const d = useMemo(() => buildCenteredGearPath(pitchR, teeth), [pitchR, teeth]);
  const mod = (2 * pitchR) / teeth;
  const innerRimR = pitchR - 1.55 * mod;
  const hubR = innerRimR * 0.34;
  const spokeAngles = [0, 60, 120, 180, 240, 300];
  const fromAngle = phaseDeg;
  const toAngle = reverse ? phaseDeg - 360 : phaseDeg + 360;

  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g transform={`rotate(${phaseDeg})`}>
        {!reducedMotion ? (
          <animateTransform
            attributeName="transform"
            type="rotate"
            from={`${fromAngle} 0 0`}
            to={`${toAngle} 0 0`}
            dur={`${durationSec}s`}
            repeatCount="indefinite"
          />
        ) : null}
        <path d={d} fill={fill} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx={0} cy={0} r={innerRimR} fill="var(--frame-bar)" stroke={stroke} strokeWidth="1.1" />
        {spokeAngles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={Math.cos(rad) * hubR}
              y1={Math.sin(rad) * hubR}
              x2={Math.cos(rad) * innerRimR}
              y2={Math.sin(rad) * innerRimR}
              stroke={stroke}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          );
        })}
        <circle cx={0} cy={0} r={hubR} fill="var(--accent)" stroke="var(--frame-bar)" strokeWidth="1.6" />
        <circle cx={0} cy={0} r={hubR * 0.4} fill="var(--frame-bar)" />
      </g>
    </g>
  );
}

/**
 * Mathematically meshed 3-gear train (shared module m=8, 12/10/8 teeth).
 * Pitch radii: 48, 40, 32 -> exact center distances: 88 and 72.
 * Rotations run around local (0, 0) via animateTransform for zero wobble.
 */
export function MechanicalGearTrain() {
  const reducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 296 140"
      className="pointer-events-none h-24 w-56 opacity-90 sm:h-28 sm:w-64"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gear-brass-3d" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e5b06a" />
          <stop offset="55%" stopColor="#b87d35" />
          <stop offset="100%" stopColor="#6e471c" />
        </linearGradient>
        <linearGradient id="gear-steel-3d" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5c5952" />
          <stop offset="55%" stopColor="#2e2d29" />
          <stop offset="100%" stopColor="#1b1a17" />
        </linearGradient>
        <filter id="gear-depth" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>

      <g filter="url(#gear-depth)">
        <GearWheel
          cx={64}
          cy={70}
          pitchR={48}
          teeth={12}
          fill="url(#gear-steel-3d)"
          stroke="#726e65"
          durationSec={24}
          reducedMotion={reducedMotion}
        />
        <GearWheel
          cx={152}
          cy={70}
          pitchR={40}
          teeth={10}
          fill="url(#gear-brass-3d)"
          stroke="#f0c88a"
          phaseDeg={18}
          durationSec={20}
          reverse
          reducedMotion={reducedMotion}
        />
        <GearWheel
          cx={224}
          cy={70}
          pitchR={32}
          teeth={8}
          fill="url(#gear-steel-3d)"
          stroke="#8a8478"
          durationSec={16}
          reducedMotion={reducedMotion}
        />
      </g>
    </svg>
  );
}
