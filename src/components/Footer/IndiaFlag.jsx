import React from 'react';

/**
 * Waving Indian flag: tricolour + navy Ashoka Chakra, cut into thin vertical
 * slices that bob up and down with staggered delays (plus a light shade that
 * follows the wave) so the cloth appears to ripple. Pure SVG + CSS.
 */
const W = 60; // flag cloth width (viewBox units)
const H = 40; // flag cloth height
const SLICES = 20;
const SLICE_W = W / SLICES;

const SPOKES = Array.from({ length: 24 }, (_, k) => {
  const a = (k * 15 * Math.PI) / 180;
  return { x2: 30 + Math.cos(a) * 5.4, y2: 20 + Math.sin(a) * 5.4, key: k };
});

function Cloth() {
  return (
    <>
      <rect x="0" y="0" width={W} height={H / 3} fill="#FF9933" />
      <rect x="0" y={H / 3} width={W} height={H / 3} fill="#FFFFFF" />
      <rect x="0" y={(2 * H) / 3} width={W} height={H / 3} fill="#138808" />
      <circle cx="30" cy="20" r="5.6" fill="none" stroke="#000080" strokeWidth="0.9" />
      <circle cx="30" cy="20" r="1" fill="#000080" />
      {SPOKES.map((s) => (
        <line key={s.key} x1="30" y1="20" x2={s.x2} y2={s.y2} stroke="#000080" strokeWidth="0.45" />
      ))}
    </>
  );
}

export default function IndiaFlag({ className = '' }) {
  return (
    <svg
      className={`india-flag ${className}`.trim()}
      viewBox={`-4 -4 ${W + 8} ${H + 22}`}
      role="img"
      aria-label="Flag of India"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* pole */}
      <rect x="-3.2" y="-3" width="2.6" height={H + 21} rx="1.3" fill="#cbd5e1" />
      <circle cx="-1.9" cy="-3.2" r="2.1" fill="#e2e8f0" />
      {/* waving cloth */}
      <g>
        {Array.from({ length: SLICES }, (_, i) => (
          <svg
            key={i}
            className="india-flag__slice"
            x={i * SLICE_W}
            y="0"
            width={SLICE_W + 0.15}
            height={H}
            viewBox={`${i * SLICE_W} 0 ${SLICE_W + 0.15} ${H}`}
            overflow="hidden"
            style={{ animationDelay: `${-i * 0.09}s` }}
          >
            <Cloth />
            <rect
              className="india-flag__shade"
              x={i * SLICE_W}
              y="0"
              width={SLICE_W + 0.15}
              height={H}
              fill="#0f172a"
              style={{ animationDelay: `${-i * 0.09}s` }}
            />
          </svg>
        ))}
      </g>
    </svg>
  );
}
