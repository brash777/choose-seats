import { SECTIONS } from "../data/sections";

/** Proportional start/end positions of each section along the fuselage */
const SECTION_ZONES = {
  1: [0,    0.24],
  2: [0.32, 0.62],
  3: [0.66, 1],
};

const DOT_COUNT = 26;

/**
 * Fuselage — airplane top-view silhouette with section highlight.
 *
 * @param {object}  props
 * @param {number}  props.activeSection - Section ID (1 | 2 | 3)
 * @param {boolean} [props.compact]     - Reduced height for mobile
 */
export default function Fuselage({ activeSection, compact = false }) {
  const [start, end] = SECTION_ZONES[activeSection];

  return (
    <div
      className={`relative w-full rounded-[28px] bg-[#EEEEF1] overflow-hidden flex items-center ${
        compact ? "h-[70px]" : "h-[220px]"
      }`}
    >
      {/* SVG silhouette */}
      <svg
        viewBox="0 0 1000 160"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <ellipse cx="500" cy="80" rx="470" ry={compact ? 14 : 26} fill="#DFDFE3" />
        <path d="M60 80 L140 40 L160 80 L140 120 Z"  fill="#DADADF" opacity="0.9" />
        <path d="M330 80 L260 10 L300 80 L260 150 Z" fill="#DADADF" opacity="0.6" />
        <path d="M700 80 L780 20 L760 80 L780 140 Z" fill="#DADADF" opacity="0.6" />
        <path d="M940 80 L1000 60 L1000 100 Z"       fill="#DADADF" opacity="0.9" />
      </svg>

      {/* Window dots */}
      <div className="relative w-full flex items-center justify-center gap-[3px] px-10">
        {Array.from({ length: DOT_COUNT }).map((_, i) => {
          const pos    = i / (DOT_COUNT - 1);
          const inZone = pos >= start && pos <= end;
          return (
            <span
              key={i}
              className={`rounded-full ${compact ? "w-[3px] h-[3px]" : "w-[5px] h-[5px]"} ${
                inZone ? "bg-[#5D4FEB]" : "bg-[#B9B9C2]"
              }`}
              aria-hidden="true"
            />
          );
        })}
      </div>

      {/* Section highlight box + label */}
      <div
        className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ left: `${start * 100}%`, width: `${(end - start) * 100}%` }}
      >
        <div
          className={`relative rounded-full border-2 border-black bg-transparent ${
            compact ? "h-[36px]" : "h-[68px]"
          }`}
        >
          <div
            className={`absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white rounded-full font-semibold tracking-wide whitespace-nowrap ${
              compact ? "text-[9px] px-2 py-[2px]" : "text-[11px] px-3 py-1"
            }`}
          >
            {SECTIONS[activeSection].shortLabel}
          </div>
        </div>
      </div>
    </div>
  );
}
