import { ArrowLeft } from "lucide-react";
import Fuselage    from "./Fuselage";
import SectionTabs from "./SectionTabs";
import SeatMap     from "./SeatMap";
import Chip        from "./Chip";

/**
 * MobileView — phone frame layout rendered at < 860 px.
 * Wraps the content inside a simulated device shell (black rounded frame + notch).
 *
 * @param {object}   props
 * @param {import('../data/sections').Section} props.section
 * @param {number}   props.activeSection
 * @param {function} props.setActiveSection
 * @param {Record<number, Set<string>>} props.selected
 * @param {function} props.toggleSeat
 * @param {function} props.removeChip
 * @param {{secId: number, seatId: string}[]} props.allChips
 * @param {number}   props.totalPrice
 * @param {number}   props.totalSelectedCount
 * @param {number}   props.freeCount
 * @param {string}   props.warning
 */
export default function MobileView({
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
    /* Outer phone shell */
    <div className="w-[380px] max-w-full bg-black rounded-[46px] p-3 shadow-xl">
      <div className="bg-white rounded-[38px] overflow-hidden relative">

        {/* Notch */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-24 h-5 bg-black rounded-full" aria-hidden="true" />
        </div>

        {/* Scrollable content area */}
        <div className="px-5 pb-40 pt-1 max-h-[700px] overflow-y-auto">

          {/* Header */}
          <header className="flex items-center justify-between mt-1">
            <button
              aria-label="Volver"
              className="w-9 h-9 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center"
            >
              <ArrowLeft size={16} />
            </button>
            <div className="text-center">
              <h1 className="text-[17px] font-bold text-gray-900 leading-tight">
                Choose Seats
              </h1>
              <p className="text-[11px] text-gray-400">BOG → MDE · 12 SEP</p>
            </div>
            <div
              aria-label="Avatar JR"
              className="w-9 h-9 rounded-full bg-[#E8B792] flex items-center justify-center text-[11px] font-semibold text-white"
            >
              JR
            </div>
          </header>

          {/* Fuselage (compact) */}
          <div className="mt-4">
            <Fuselage activeSection={activeSection} compact />
          </div>

          {/* Section tabs (compact, no legend) */}
          <SectionTabs
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            compact
          />

          {/* Section info */}
          <div className="mt-5 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 text-[14px]">
              {section.name} · Sec {section.id}
            </h2>
            <span className="text-[11px] text-gray-400">
              {freeCount} libres · ${section.price} / asiento
            </span>
          </div>

          {/* Seat map (compact, scrollable) */}
          <SeatMap
            section={section}
            selectedSet={selected[section.id]}
            toggleSeat={toggleSeat}
            compact
          />

          {warning && (
            <p role="alert" className="text-[11px] text-red-500 mt-2">
              {warning}
            </p>
          )}
        </div>

        {/* ── Bottom sheet ── */}
        <div className="absolute bottom-0 left-0 right-0 bg-black rounded-t-[32px] px-5 pt-2 pb-5">
          {/* Drag handle */}
          <div className="flex justify-center mb-3">
            <div className="w-9 h-1 bg-white/30 rounded-full" aria-hidden="true" />
          </div>

          {/* Chip row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 -mx-1 px-1">
            {allChips.length === 0 ? (
              <span className="text-[12px] text-white/40">
                Selecciona tus asientos
              </span>
            ) : (
              allChips.map((c) => (
                <Chip
                  key={`${c.secId}-${c.seatId}`}
                  label={c.seatId}
                  dark
                  onRemove={() => removeChip(c.secId, c.seatId)}
                />
              ))
            )}
          </div>

          {/* Total + confirm */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] text-white/40 tracking-wide">TOTAL</div>
              <div className="text-[22px] font-bold text-white">
                ${totalPrice.toLocaleString()}
              </div>
            </div>
            <button
              disabled={totalSelectedCount === 0}
              className="bg-[#CFFF4D] disabled:bg-white/10 disabled:text-white/30 text-black font-semibold text-[14px] rounded-2xl px-6 py-3 hover:brightness-95 transition"
            >
              Confirmar ({totalSelectedCount})
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
