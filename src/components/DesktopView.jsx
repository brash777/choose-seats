import { Grid3x3, ArrowUpRight } from "lucide-react";
import Fuselage    from "./Fuselage";
import SectionTabs from "./SectionTabs";
import SeatMap     from "./SeatMap";
import Chip        from "./Chip";

/**
 * DesktopView — full-width card layout rendered at ≥ 860 px.
 */
export default function DesktopView({
  section,
  activeSection,
  setActiveSection,
  selected,
  toggleSeat,
  removeChip,
  allChips,
  totalPrice,
  totalSelectedCount,
  freeCount,
  warning,
}) {
  return (
    <div className="w-full max-w-[980px] bg-white rounded-[28px] p-8 shadow-sm">

      {/* ── Header ── */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-extrabold text-gray-900 leading-tight tracking-tight">
            Choose Seats
          </h1>
          <p className="text-[12px] text-gray-400 mt-0.5 uppercase tracking-wider">
            BOG → MDE · A320NEO · 12 SEP
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 border border-gray-200 rounded-full px-3 py-1.5 text-[13px] text-gray-600">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" aria-hidden="true" />
            Check-in open
          </div>
          <div className="w-10 h-10 rounded-full bg-[#E8B792] flex items-center justify-center text-[13px] font-semibold text-white">
            JR
          </div>
        </div>
      </header>

      {/* ── Fuselage ── */}
      <div className="mt-6">
        <Fuselage activeSection={activeSection} />
      </div>

      {/* ── Section tabs + legend ── */}
      <SectionTabs
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        legend
      />

      {/* ── Main content: 3D card + seat map ── */}
      <div className="mt-5 grid grid-cols-[240px_1fr] gap-5">

        {/* 3D Rendering promo card */}
        <div className="bg-[#17171B] rounded-3xl p-5 flex flex-col justify-between min-h-[400px]">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#CFFF4D] flex items-center justify-center">
              <Grid3x3 size={18} className="text-black" aria-hidden="true" />
            </div>
            <button
              aria-label="Expand 3D view"
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/10"
            >
              <ArrowUpRight size={15} />
            </button>
          </div>
          <div>
            <h2 className="text-white font-semibold text-[17px] mb-2">
              3D Rendering
            </h2>
            <p className="text-white/50 text-[13px] leading-relaxed mb-4">
              Walk through your aircraft cabin with 3D visualization and feel
              what awaits you on board.
            </p>
            <button className="w-full bg-white/10 hover:bg-white/15 text-white text-[13px] font-medium rounded-xl py-2.5 transition-colors">
              Explore cabin →
            </button>
          </div>
        </div>

        {/* Seat map card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-5">
          {/* Section info */}
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-bold text-gray-900 text-[15px]">
              Section {section.id} ({section.name})
            </h2>
            <span className="text-[13px] text-gray-400">
              {freeCount} free · ${section.price} / seat
            </span>
          </div>

          <SeatMap
            section={section}
            selectedSet={selected[section.id]}
            toggleSeat={toggleSeat}
          />

          {warning && (
            <p role="alert" className="text-[12px] text-red-500 mt-2">
              {warning}
            </p>
          )}

          {/* ── Footer: chips + total + confirm ── */}
          <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
            {/* Chips / empty state */}
            <div className="flex items-center gap-2 flex-wrap flex-1">
              {allChips.length === 0 ? (
                <span className="text-[13px] text-gray-300 italic">
                  No seats selected
                </span>
              ) : (
                allChips.map((c) => (
                  <Chip
                    key={`${c.secId}-${c.seatId}`}
                    label={c.seatId}
                    onRemove={() => removeChip(c.secId, c.seatId)}
                  />
                ))
              )}
            </div>

            {/* Total + confirm */}
            <div className="flex items-center gap-5 ml-4 shrink-0">
              <div className="text-right">
                <div className="text-[11px] text-gray-400 tracking-widest font-medium">
                  TOTAL
                </div>
                <div className="text-[22px] font-extrabold text-gray-900 leading-none mt-0.5">
                  ${totalPrice.toLocaleString()}
                </div>
              </div>
              <button
                disabled={totalSelectedCount === 0}
                className="bg-[#CFFF4D] disabled:bg-[#CFFF4D]/60 disabled:text-black/40 text-black font-semibold text-[14px] rounded-2xl px-6 py-3 hover:brightness-95 transition min-w-[130px]"
              >
                Confirm ({totalSelectedCount})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
