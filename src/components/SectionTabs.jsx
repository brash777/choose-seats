import LegendItem from "./LegendItem";

/**
 * SectionTabs — numbered section switcher with optional seat legend.
 *
 * @param {object}   props
 * @param {number}   props.activeSection
 * @param {function} props.setActiveSection
 * @param {boolean}  [props.compact]  - true → hides the "SECTIONS" label (mobile)
 * @param {boolean}  [props.legend]   - true → shows the color legend (desktop)
 */
export default function SectionTabs({
  activeSection,
  setActiveSection,
  compact = false,
  legend  = false,
}) {
  return (
    <div className={`flex items-center justify-between ${compact ? "mt-4" : "mt-6"}`}>
      {/* Tab group */}
      <div className="flex items-center gap-3">
        {!compact && (
          <span className="text-[11px] tracking-wider text-gray-400 font-medium mr-1">
            SECTIONS
          </span>
        )}
        <div className="flex items-center bg-white rounded-full p-1 gap-1">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => setActiveSection(n)}
              aria-pressed={activeSection === n}
              className={`rounded-full font-medium transition-colors ${
                compact ? "w-9 h-9 text-sm" : "w-10 h-10 text-sm"
              } ${
                activeSection === n
                  ? "bg-black text-white"
                  : "bg-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Legend (desktop only) */}
      {legend && (
        <div className="hidden md:flex items-center gap-4 text-[13px] text-gray-500">
          <LegendItem color="#E7E7EA" label="Available" />
          <LegendItem color="#9C9CA3" label="Occupied" />
          <LegendItem color="#5D4FEB" label="Your selection" />
        </div>
      )}
    </div>
  );
}
