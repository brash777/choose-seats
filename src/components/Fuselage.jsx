import { SECTIONS } from "../data/sections";
import { Diamond, User } from "lucide-react";

/** Proportional start/end positions of each section along the fuselage */
const SECTION_ZONES = {
  1: [0,    0.30],
  2: [0.33, 0.63],
  3: [0.67, 1],
};

/**
 * Fuselage — airplane top-view with dotted grid background and section highlight.
 */
export default function Fuselage({ activeSection, compact = false }) {
  const [start, end] = SECTION_ZONES[activeSection];

  return (
    <div
      className={`relative w-full rounded-2xl bg-[#EAEAED] overflow-hidden flex items-center ${
        compact ? "h-[90px]" : "h-[200px]"
      }`}
    >
      {/* ── Dot grid background ── */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(circle, #B0B0B8 1.2px, transparent 1.2px)",
          backgroundSize: "22px 22px",
          opacity: 0.45,
        }}
      />

      {/* ── Airplane SVG — full width ── */}
      <div className="absolute inset-0 flex items-center px-4">
        <AirplaneSVG compact={compact} />
      </div>

      {/* ── Section highlight box + nav icons + label ── */}
      <div
        className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-10"
        style={{ left: `${start * 100}%`, width: `${(end - start) * 100}%` }}
      >
        <div
          className={`relative rounded-2xl border-2 border-black bg-transparent ${
            compact ? "h-[52px]" : "h-[92px]"
          }`}
        >
          {/* Section label pill */}
          <div
            className={`absolute -top-[13px] left-1/2 -translate-x-1/2 bg-black text-white rounded-full font-semibold tracking-wide whitespace-nowrap ${
              compact ? "text-[8px] px-2 py-[2px]" : "text-[10px] px-3 py-[3px]"
            }`}
          >
            {SECTIONS[activeSection].shortLabel}
          </div>

          {/* Nav icons inside highlight box — desktop only, section 1 */}
          {!compact && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 pointer-events-auto">
              <button className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
                <Diamond size={11} className="text-gray-400" />
              </button>
              <button className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
                <User size={11} className="text-gray-400" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Airplane SVG ─────────────────────────────────────────────────────────────

function AirplaneSVG({ compact }) {
  return (
    <svg
      viewBox="0 0 1000 120"
      width="100%"
      height={compact ? "48px" : "90px"}
      style={{ display: "block" }}
      aria-hidden="true"
    >
      <defs>
        <filter id="shadow">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#00000012" />
        </filter>
        <linearGradient id="fuselage" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#ffffff" />
          <stop offset="40%"  stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e8e8ec" />
        </linearGradient>
        <linearGradient id="wing-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#ebebef" />
          <stop offset="100%" stopColor="#d8d8de" />
        </linearGradient>
      </defs>

      {/* ── Main body ── */}
      <ellipse
        cx="490" cy="60" rx="455" ry="32"
        fill="url(#fuselage)"
        filter="url(#shadow)"
      />

      {/* ── Tail / rear ── */}
      <path d="M40 60 L10 24 L32 60 L10 96 Z" fill="#DADADF" />

      {/* ── Left wing ── */}
      <path d="M295 52 L168  4 L260 52 Z" fill="url(#wing-grad)" />
      <path d="M295 68 L168 116 L260 68 Z" fill="url(#wing-grad)" />

      {/* ── Right winglets ── */}
      <path d="M675 52 L798 18 L752 52 Z" fill="url(#wing-grad)" />
      <path d="M675 68 L798 102 L752 68 Z" fill="url(#wing-grad)" />

      {/* ── Engine pods ── */}
      <ellipse cx="320" cy="38" rx="34" ry="9" fill="#D4D4DA" />
      <ellipse cx="320" cy="82" rx="34" ry="9" fill="#D4D4DA" />

      {/* ── Nose cone ── */}
      <path
        d="M940 60 Q960 60 980 60 Q960 50 940 60 Q960 70 980 60 Z"
        fill="#F4F4F6"
      />
      <ellipse cx="935" cy="60" rx="22" ry="14" fill="white" />

      {/* ── Cockpit windows ── */}
      <ellipse cx="912" cy="56" rx="11" ry="5"   fill="#B8CCE0" opacity="0.9" />
      <ellipse cx="929" cy="56" rx="7.5" ry="4"  fill="#B8CCE0" opacity="0.7" />

      {/* ── Window row ── */}
      {Array.from({ length: 24 }).map((_, i) => (
        <ellipse
          key={i}
          cx={128 + i * 30}
          cy={54}
          rx={6}
          ry={4.5}
          fill="#BDD0E2"
          opacity="0.75"
        />
      ))}
    </svg>
  );
}
