import React from 'react';
import { motion } from 'framer-motion';

/**
 * Original SVG hero illustration for the Platform page.
 * Composition follows the Canva redesign (floating isometric tiles, a blue
 * UI card stack, a person-with-laptop card, teal / peach discs and dashed
 * connectors) but is drawn from scratch — no raster assets.
 */
const float = (delay = 0, dist = 8) => ({
  animate: { y: [0, -dist, 0] },
  transition: { duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay },
});

export default function OverviewHeroIllustration() {
  return (
    <svg
      className="hero-clean__art"
      viewBox="0 0 640 600"
      role="img"
      aria-label="Illustration of the Hora platform: sprint board, metrics and a teammate collaborating"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hi-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fe6d6" />
          <stop offset="1" stopColor="#25b9ab" />
        </linearGradient>
        <linearGradient id="hi-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b4ecab" />
          <stop offset="1" stopColor="#5cc46a" />
        </linearGradient>
        <linearGradient id="hi-amber" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffc766" />
          <stop offset="1" stopColor="#f59a23" />
        </linearGradient>
        <linearGradient id="hi-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fd0f7" />
          <stop offset="1" stopColor="#3b86e6" />
        </linearGradient>
        <linearGradient id="hi-cyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#95e3ee" />
          <stop offset="1" stopColor="#47bdd6" />
        </linearGradient>
        <linearGradient id="hi-coral" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a6b" />
          <stop offset="1" stopColor="#f2603f" />
        </linearGradient>
        <radialGradient id="hi-peach" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fde0c8" />
          <stop offset="1" stopColor="#fde0c8" stopOpacity="0" />
        </radialGradient>
        <filter id="hi-shadow" x="-20%" y="-20%" width="150%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#1e1b4b" floodOpacity="0.16" />
        </filter>
        <filter id="hi-soft" x="-20%" y="-20%" width="150%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#1e1b4b" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* ── background discs ─────────────────────────────────────────── */}
      <circle cx="540" cy="70" r="110" fill="url(#hi-peach)" />
      <circle cx="310" cy="300" r="235" fill="#e6f7f3" />
      <circle cx="400" cy="520" r="215" fill="url(#hi-teal)" opacity="0.92" />
      <circle cx="330" cy="600" r="120" fill="#c8f0c0" opacity="0.9" />
      <circle cx="610" cy="420" r="80" fill="#2bbfb0" opacity="0.55" />

      {/* ── dashed connectors ────────────────────────────────────────── */}
      <g fill="none" stroke="#5b6b8c" strokeWidth="1.6" strokeDasharray="5 6" opacity="0.65">
        <path d="M560 250 C 600 232, 622 205, 630 168" />
        <path d="M30 585 C 90 560, 150 520, 205 470" />
        <path d="M500 505 C 560 480, 610 470, 636 430" />
      </g>

      {/* small accent dots */}
      <circle cx="40" cy="178" r="9" fill="#7edbe3" />
      <circle cx="205" cy="150" r="9" fill="#3b6fe0" />
      <circle cx="600" cy="165" r="17" fill="#8f7cf0" />
      <circle cx="574" cy="248" r="8" fill="#fff" stroke="#c9cfe0" />
      <circle cx="95" cy="555" r="17" fill="#8f7cf0" />
      <circle cx="95" cy="555" r="8" fill="#fff" />
      <circle cx="372" cy="262" r="5" fill="#9fb0c9" />

      {/* floating glass bubble */}
      <motion.g {...float(0.4, 6)}>
        <circle cx="205" cy="100" r="30" fill="#e9fbf8" stroke="#bfeee6" strokeWidth="3" />
        <path d="M193 112 q10 -22 24 -22 q-2 18 -24 22z" fill="#7fdccd" opacity="0.8" />
      </motion.g>

      {/* ── green tile (3D) ──────────────────────────────────────────── */}
      <motion.g {...float(0, 9)}>
        <rect x="278" y="50" width="150" height="150" rx="28" fill="#3a9a49" />
        <rect x="262" y="62" width="150" height="150" rx="28" fill="url(#hi-green)" filter="url(#hi-soft)" />
        <path d="M312 118 c0 -14 14 -22 28 -18 c10 -9 28 -4 30 11 c12 3 16 20 6 28 c-3 12 -22 16 -30 6 c-8 6 -26 6 -32 -8 c-14 -2 -18 -14 -2 -19z" fill="#fff" />
        <circle cx="332" cy="128" r="3.5" fill="#7ed07f" />
      </motion.g>

      {/* ── amber bar-chart tile ─────────────────────────────────────── */}
      <motion.g {...float(0.8, 7)}>
        <rect x="452" y="158" width="84" height="116" rx="14" fill="#df8419" transform="rotate(-3 480 226)" />
        <rect x="438" y="168" width="84" height="116" rx="14" fill="url(#hi-amber)" filter="url(#hi-soft)" transform="rotate(-3 480 226)" />
        <g fill="#fff">
          <rect x="454" y="222" width="9" height="36" rx="2" />
          <rect x="472" y="204" width="9" height="54" rx="2" />
          <rect x="490" y="236" width="9" height="22" rx="2" />
          <rect x="506" y="216" width="9" height="42" rx="2" />
        </g>
      </motion.g>

      {/* ── side blue tab behind card ────────────────────────────────── */}
      <rect x="516" y="322" width="52" height="132" rx="14" fill="#a9c8f4" />
      <g fill="none" stroke="#5f8fe0" strokeWidth="2.5" strokeLinecap="round">
        <path d="M540 350 h14 M540 372 h14 M540 394 h14 M540 416 h14" />
      </g>

      {/* ── blue laptop-screen tile ──────────────────────────────────── */}
      <motion.g {...float(1.2, 8)}>
        <g transform="rotate(-9 150 230)" filter="url(#hi-soft)">
          <polygon points="28,300 120,322 120,360 28,340" fill="#e5e9f2" />
          <rect x="74" y="140" width="190" height="190" rx="14" fill="#eef2fa" />
          <rect x="88" y="154" width="162" height="150" rx="8" fill="url(#hi-sky)" />
          <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.95">
            <path d="M150 190 h60" />
            <path d="M150 212 h44" />
            <path d="M150 234 h56" />
          </g>
          <circle cx="116" cy="204" r="7" fill="#e6f3ff" />
          <rect x="214" y="262" width="26" height="30" rx="5" fill="#fff" opacity="0.92" />
          <path d="M96 268 l70 -28 l60 30 l-70 30z" fill="#1e2a55" opacity="0.92" />
          <path d="M88 304 q60 -24 162 -2 l10 28 q-80 22 -176 6z" fill="url(#hi-coral)" />
        </g>
      </motion.g>

      {/* ── cyan circular-arrow tile ─────────────────────────────────── */}
      <motion.g {...float(0.3, 7)}>
        <rect x="28" y="382" width="88" height="120" rx="16" fill="#2fa3c2" transform="rotate(-4 60 452)" />
        <rect x="16" y="392" width="88" height="120" rx="16" fill="url(#hi-cyan)" filter="url(#hi-soft)" transform="rotate(-4 60 452)" />
        <path d="M44 452 a22 22 0 1 1 8 17" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 478 l4 -10 l10 4" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* ── person-with-laptop card ──────────────────────────────────── */}
      <motion.g {...float(1.6, 6)}>
        <rect x="126" y="410" width="156" height="148" rx="24" fill="#fff" filter="url(#hi-shadow)" />
        <circle cx="168" cy="466" r="12" fill="#f5a23a" />
        <path d="M180 466 h22" stroke="#e8564a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="206" cy="466" r="5" fill="#e8564a" />
        {/* laptop */}
        <path d="M146 522 l44 -4 l8 22 l-48 4z" fill="#9fd4f5" />
        <rect x="150" y="522" width="52" height="5" rx="2" fill="#4a9be0" />
        {/* person */}
        <rect x="236" y="455" width="14" height="18" rx="6" fill="#e9a883" />
        <circle cx="243" cy="446" r="19" fill="#f2b896" />
        <path d="M224 444 a19 19 0 0 1 38 0 q-19 -12 -38 0z" fill="#2a2147" />
        <path d="M225 448 q4 26 18 26 q14 0 18 -26 q-6 12 -18 12 q-12 0 -18 -12z" fill="#2a2147" />
        <circle cx="236" cy="445" r="1.8" fill="#2a2147" />
        <circle cx="250" cy="445" r="1.8" fill="#2a2147" />
        <path d="M208 500 q4 -26 30 -30 q26 2 36 24 l0 64 l-70 0z" fill="#241f45" />
        <path d="M250 478 l26 -4 l6 20 l-22 10z" fill="#8b7bec" />
        <path d="M196 534 q18 -4 34 -18 l8 14 q-20 18 -44 18z" fill="#f2b896" />
      </motion.g>

      {/* ── blue UI card stack ───────────────────────────────────────── */}
      <motion.g {...float(0.6, 6)}>
        <rect x="288" y="330" width="256" height="156" rx="14" fill="#2f5de8" filter="url(#hi-shadow)" />
        <circle cx="314" cy="360" r="8" fill="#fff" />
        <rect x="312" y="384" width="190" height="7" rx="3.5" fill="#fff" />
        <rect x="312" y="400" width="48" height="5" rx="2.5" fill="#fff" opacity="0.8" />
        <rect x="368" y="400" width="48" height="5" rx="2.5" fill="#fff" opacity="0.8" />
        <rect x="288" y="418" width="256" height="82" rx="14" fill="#fff" stroke="#e1e6f2" filter="url(#hi-soft)" />
        <rect x="308" y="440" width="38" height="7" rx="3.5" fill="#3b6fe0" />
        <rect x="352" y="440" width="38" height="7" rx="3.5" fill="#3b6fe0" />
        <rect x="396" y="440" width="52" height="7" rx="3.5" fill="#d9dfec" />
        <rect x="454" y="440" width="60" height="7" rx="3.5" fill="#d9dfec" />
        <rect x="308" y="466" width="52" height="6" rx="3" fill="#e3e8f2" />
        <rect x="368" y="466" width="52" height="6" rx="3" fill="#e3e8f2" />
        <rect x="428" y="466" width="60" height="6" rx="3" fill="#e3e8f2" />
      </motion.g>

      {/* ── profile / chart card + hand ──────────────────────────────── */}
      <motion.g {...float(1, 7)}>
        <rect x="438" y="470" width="150" height="124" rx="16" fill="#fff" filter="url(#hi-shadow)" />
        <circle cx="470" cy="500" r="17" fill="#dcebfb" />
        <circle cx="470" cy="494" r="6" fill="#3b86e6" />
        <path d="M456 512 q14 -14 28 0z" fill="#3b86e6" />
        <rect x="500" y="494" width="46" height="5" rx="2.5" fill="#dfe5f1" />
        <rect x="500" y="506" width="34" height="5" rx="2.5" fill="#dfe5f1" />
        <circle cx="470" cy="548" r="19" fill="#3b86e6" />
        <path d="M470 548 m-19 0 a19 19 0 0 1 19 -19 v19z" fill="#a6d6f7" />
        <circle cx="470" cy="548" r="8" fill="#fff" />
        <rect x="500" y="540" width="52" height="5" rx="2.5" fill="#dfe5f1" />
        <rect x="500" y="552" width="40" height="5" rx="2.5" fill="#dfe5f1" />
        {/* hand + sleeve */}
        <g transform="rotate(-16 590 580)">
          <rect x="566" y="552" width="56" height="70" rx="24" fill="#f4a07a" />
          <rect x="560" y="520" width="17" height="54" rx="8.5" fill="#f4a07a" />
          <rect x="588" y="540" width="16" height="30" rx="8" fill="#ec9570" />
          <rect x="560" y="606" width="72" height="30" rx="6" fill="#3f9d4a" />
        </g>
      </motion.g>
    </svg>
  );
}
