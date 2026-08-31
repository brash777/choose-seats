import { ArrowLeft, Grid3x3, Maximize2 } from "lucide-react";
import Fuselage     from "./Fuselage";
import SectionTabs  from "./SectionTabs";
import SeatMap      from "./SeatMap";
import Chip         from "./Chip";

/**
 * DesktopView — full-width card layout rendered at ≥ 860 px.
 *
 * @param {object}   props
 * @param {import('../data/sections').Section} props.section        - Active section object
 * @param {number}   props.activeSection
 * @param {function} props.setActiveSection
 * @param {Record<number, Set<string>>} props.selected
 * @param {function} props.toggleSeat        - (sectionId, seatId, isOccupied) => void
 * @param {function} props.removeChip        - (sectionId, seatId) => void
 * @param {{secId: number, seatId: string}[]} props.allChips
 * @param {number}   props.totalPrice
 * @param {number}   props.totalSelectedCount
 * @param {number}   props.freeCount
 * @param {string}   props.warning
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
    <div className="w-full max-w-[1040px] bg-white rounded-[32px] p-9 shadow-sm">
      {/* ── Header ── */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            aria-label="Volver"
            className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-[26px] font-bold text-gray-900 leading-tight">
              Choose Seats
            </h1>
            <p className="text-[13px] text-gray-400 mt-0.5">
              BOG → MDE · A320neo · 12 SEP
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5 text-[13px] text-gray-600">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" aria-hidden="true" />
            Check-in abierto
          </div>
          <div className="relative w-10 h-10 rounded-full bg-[#E8B792] flex items-center justify-center text-[13px] font-semibold text-white">
            JR
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-black border-2 border-white" />
          </div>
        </div>
      </header>

      {/* ── Fuselage ── */}
      <div className="mt-7">
        <Fuselage activeSection={activeSection} />
      </div>

      {/* ── Section tabs + legend ── */}
      <SectionTabs
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        legend
      />

      {/* ── Main content: 3D card + seat map ── */}
      <div className="mt-5 grid grid-cols-[260px_1fr] gap-5">
        {/* 3D Rendering promo card */}
        <div className="bg-[#17171B] rounded-3xl p-5 flex flex-col justify-between min-h-[420px]">
          <div className="flex items-start justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#CFFF4D] flex items-center justify-center">
              <Grid3x3 size={17} className="text-black" aria-hidden="true" />
            </div>
            <button
              aria-label="Pantalla completa"
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/10"
            >
              <Maximize2 size={14} />
            </button>
          </div>
          <div>
            <h2 className="text-white font-semibold text-[17px] mb-2">
              3D Rendering
            </h2>
            <p className="text-white/50 text-[13px] leading-relaxed mb-4">
              Recorre la cabina de tu avión con visualización 3D y siente lo
              que te espera a bordo.
            </p>
            <button className="w-full bg-white/10 hover:bg-white/15 text-white text-[13px] font-medium rounded-xl py-2.5 transition-colors">
              Explorar cabina →
            </button>
          </div>
        </div>

        {/* Seat map card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-5">
          {/* Section info */}
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 text-[15px]">
              Sección {section.id} ({section.name})
            </h2>
            <span className="text-[13px] text-gray-400">
              {freeCount} libres · ${section.price} / asiento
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
            {/* Chips */}
            <div className="flex items-center gap-2 flex-wrap flex-1">
              {allChips.length === 0 ? (
                <span className="text-[13px] text-gray-300">
                  Selecciona tus asientos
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
            <div className="flex items-center gap-5 ml-4">
              <div className="text-right">
                <div className="text-[11px] text-gray-400 tracking-wide">TOTAL</div>
                <div className="text-[20px] font-bold text-gray-900">
                  ${totalPrice.toLocaleString()}
                </div>
              </div>
              <button
                disabled={totalSelectedCount === 0}
                className="bg-[#CFFF4D] disabled:bg-gray-200 disabled:text-gray-400 text-black font-semibold text-[14px] rounded-2xl px-5 py-3 hover:brightness-95 transition"
              >
                Confirmar ({totalSelectedCount})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
