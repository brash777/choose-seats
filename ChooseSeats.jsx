import React, { useState, useEffect, useMemo } from "react";
import { ArrowLeft, X, Grid3x3, Maximize2 } from "lucide-react";

// ---------- Seat data setup ----------

const businessOccupied = new Set([
  "5A", "8A", "2B", "5B", "8B", "2C", "5C",
  "2D", "6D", "4E", "7E", "1F", "4F",
]);
const businessInitialSelected = ["1A", "2A", "3A", "4A"];

const premiumOccupied = new Set([
  "10A", "12E", "12F", "13B", "13C",
  "15D", "15E", "15F", "16A", "16B", "6F",
]);
const premiumInitialSelected = ["9A", "9B", "9C", "9D"];

function buildEconomyOccupied() {
  const occ = new Set(["19C", "19F", "23B", "26A"]);
  return occ;
}

const SECTIONS = {
  1: {
    id: 1,
    name: "Business Class",
    shortLabel: "BUSINESS",
    price: 480,
    type: "business",
    cols: [1, 2, 3, 4, 5, 6, 7, 8],
    rowGroups: [["A", "B", "C"], ["D", "E", "F"]],
    occupied: businessOccupied,
    initialSelected: businessInitialSelected,
    seatId: (col, row) => `${col}${row}`,
  },
  2: {
    id: 2,
    name: "Premium",
    shortLabel: "PREMIUM",
    price: 260,
    type: "standard",
    colGroups: [["A", "B", "C"], ["D", "E", "F"]],
    rows: [9, 10, 11, 12, 13, 14, 15, 16, 17],
    occupied: premiumOccupied,
    initialSelected: premiumInitialSelected,
    seatId: (row, col) => `${row}${col}`,
  },
  3: {
    id: 3,
    name: "Economy",
    shortLabel: "ECONOMY",
    price: 85,
    type: "standard",
    colGroups: [["A", "B", "C"], ["D", "E", "F"]],
    rows: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
    occupied: buildEconomyOccupied(),
    initialSelected: [],
    seatId: (row, col) => `${row}${col}`,
  },
};

const TOTAL_SEATS_IN_SECTION = (s) =>
  s.type === "business"
    ? s.cols.length * s.rowGroups.flat().length
    : s.rows.length * s.colGroups.flat().length;

const MAX_SELECTABLE = 4;

// ---------- Component ----------

export default function ChooseSeats() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState(1);
  const [selected, setSelected] = useState(() => {
    const init = {};
    Object.values(SECTIONS).forEach((s) => {
      init[s.id] = new Set(s.initialSelected);
    });
    return init;
  });
  const [warning, setWarning] = useState("");

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 860);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const totalSelectedCount = useMemo(
    () => Object.values(selected).reduce((sum, set) => sum + set.size, 0),
    [selected]
  );

  const totalPrice = useMemo(
    () =>
      Object.entries(selected).reduce(
        (sum, [secId, set]) => sum + set.size * SECTIONS[secId].price,
        0
      ),
    [selected]
  );

  const allChips = useMemo(() => {
    const chips = [];
    Object.entries(selected).forEach(([secId, set]) => {
      set.forEach((seatId) => chips.push({ secId: Number(secId), seatId }));
    });
    return chips;
  }, [selected]);

  function toggleSeat(sectionId, seatId, isOccupied) {
    if (isOccupied) return;
    setSelected((prev) => {
      const set = new Set(prev[sectionId]);
      if (set.has(seatId)) {
        set.delete(seatId);
        setWarning("");
      } else {
        if (totalSelectedCount >= MAX_SELECTABLE) {
          setWarning(`Puedes seleccionar máximo ${MAX_SELECTABLE} asientos.`);
          return prev;
        }
        set.add(seatId);
        setWarning("");
      }
      return { ...prev, [sectionId]: set };
    });
  }

  function removeChip(secId, seatId) {
    setSelected((prev) => {
      const set = new Set(prev[secId]);
      set.delete(seatId);
      return { ...prev, [secId]: set };
    });
    setWarning("");
  }

  const section = SECTIONS[activeSection];
  const freeCount = TOTAL_SEATS_IN_SECTION(section) - section.occupied.size;

  return (
    <div className="min-h-screen w-full bg-[#F4F4F6] flex items-start justify-center py-8 px-3 font-sans">
      {isMobile ? (
        <MobileView
          section={section}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          selected={selected}
          toggleSeat={toggleSeat}
          removeChip={removeChip}
          allChips={allChips}
          totalPrice={totalPrice}
          totalSelectedCount={totalSelectedCount}
          freeCount={freeCount}
          warning={warning}
        />
      ) : (
        <DesktopView
          section={section}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          selected={selected}
          toggleSeat={toggleSeat}
          removeChip={removeChip}
          allChips={allChips}
          totalPrice={totalPrice}
          totalSelectedCount={totalSelectedCount}
          freeCount={freeCount}
          warning={warning}
        />
      )}
    </div>
  );
}

// ---------- Shared pieces ----------

function Fuselage({ activeSection, compact }) {
  // zones proportionally along the row of windows
  const zones = { 1: [0, 0.24], 2: [0.32, 0.62], 3: [0.66, 1] };
  const [start, end] = zones[activeSection];
  const dotCount = 26;

  return (
    <div
      className={`relative w-full rounded-[28px] bg-[#EEEEF1] overflow-hidden ${
        compact ? "h-[70px]" : "h-[220px]"
      } flex items-center`}
    >
      <svg
        viewBox="0 0 1000 160"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <ellipse cx="500" cy="80" rx="470" ry={compact ? 14 : 26} fill="#DFDFE3" />
        <path d="M60 80 L140 40 L160 80 L140 120 Z" fill="#DADADF" opacity="0.9" />
        <path d="M330 80 L260 10 L300 80 L260 150 Z" fill="#DADADF" opacity="0.6" />
        <path d="M700 80 L780 20 L760 80 L780 140 Z" fill="#DADADF" opacity="0.6" />
        <path d="M940 80 L1000 60 L1000 100 Z" fill="#DADADF" opacity="0.9" />
      </svg>

      <div className="relative w-full flex items-center justify-center gap-[3px] px-10">
        {Array.from({ length: dotCount }).map((_, i) => {
          const pos = i / (dotCount - 1);
          const inZone = pos >= start && pos <= end;
          return (
            <span
              key={i}
              className={`rounded-full ${compact ? "w-[3px] h-[3px]" : "w-[5px] h-[5px]"} ${
                inZone ? "bg-[#5D4FEB]" : "bg-[#B9B9C2]"
              }`}
            />
          );
        })}
      </div>

      {/* highlight box + label */}
      <div
        className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          left: `${start * 100}%`,
          width: `${(end - start) * 100}%`,
        }}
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

function SectionTabs({ activeSection, setActiveSection, compact, legend }) {
  return (
    <div className={`flex items-center justify-between ${compact ? "mt-4" : "mt-6"}`}>
      <div className="flex items-center gap-3">
        {!compact && (
          <span className="text-[11px] tracking-wider text-gray-400 font-medium mr-1">
            SECTIONS
          </span>
        )}
        <div
          className={`flex items-center bg-white ${
            compact ? "rounded-full p-1 gap-1" : "rounded-full p-1 gap-1"
          }`}
        >
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => setActiveSection(n)}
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
      {legend && (
        <div className="hidden md:flex items-center gap-4 text-[13px] text-gray-500">
          <LegendItem color="#E7E7EA" label="Disponible" />
          <LegendItem color="#9C9CA3" label="Ocupado" />
          <LegendItem color="#5D4FEB" label="Tu selección" />
        </div>
      )}
    </div>
  );
}

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="w-3 h-3 rounded-[4px] inline-block"
        style={{ backgroundColor: color }}
      />
      <span>{label}</span>
    </div>
  );
}

function Seat({ id, status, onClick, wide }) {
  const base = "transition-colors duration-150 shrink-0";
  const shape = wide ? "rounded-full h-6" : "rounded-xl aspect-square";
  const widthClass = wide ? "w-10" : "w-8";
  const color =
    status === "selected"
      ? "bg-[#5D4FEB]"
      : status === "occupied"
      ? "bg-[#9C9CA3] cursor-not-allowed"
      : "bg-[#E7E7EA] hover:bg-[#D8D8DE] cursor-pointer";

  return (
    <button
      disabled={status === "occupied"}
      onClick={onClick}
      className={`${base} ${shape} ${widthClass} ${color}`}
      aria-label={`Seat ${id}`}
    />
  );
}

function SeatMap({ section, selectedSet, toggleSeat, compact }) {
  if (section.type === "business") {
    return (
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[420px]">
          <div
            className="grid gap-x-2 mb-2 pl-6"
            style={{ gridTemplateColumns: `repeat(${section.cols.length}, minmax(0,1fr))` }}
          >
            {section.cols.map((c) => (
              <div key={c} className="text-center text-[11px] text-gray-400">
                {c}
              </div>
            ))}
          </div>
          {section.rowGroups.map((group, gi) => (
            <div key={gi} className={gi === 1 ? "mt-3" : ""}>
              {group.map((rowLetter) => (
                <div key={rowLetter} className="flex items-center gap-2 mb-2">
                  <div className="w-4 text-[11px] text-gray-400">{rowLetter}</div>
                  <div
                    className="grid gap-2 flex-1"
                    style={{
                      gridTemplateColumns: `repeat(${section.cols.length}, minmax(0,1fr))`,
                    }}
                  >
                    {section.cols.map((c) => {
                      const seatId = section.seatId(c, rowLetter);
                      const isOcc = section.occupied.has(seatId);
                      const isSel = selectedSet.has(seatId);
                      return (
                        <Seat
                          key={seatId}
                          id={seatId}
                          wide
                          status={isSel ? "selected" : isOcc ? "occupied" : "available"}
                          onClick={() => toggleSeat(section.id, seatId, isOcc)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // standard layout (premium / economy)
  const [left, right] = section.colGroups;
  return (
    <div className="mt-4">
      <div className="flex gap-6 pl-7 mb-2">
        <div className="flex gap-2" style={{ flex: 1 }}>
          {left.map((c) => (
            <div key={c} className="flex-1 text-center text-[11px] text-gray-400">
              {c}
            </div>
          ))}
        </div>
        <div className="flex gap-2" style={{ flex: 1 }}>
          {right.map((c) => (
            <div key={c} className="flex-1 text-center text-[11px] text-gray-400">
              {c}
            </div>
          ))}
        </div>
      </div>
      <div className={compact ? "max-h-[380px] overflow-y-auto pr-1" : ""}>
        {section.rows.map((row) => (
          <div key={row} className="flex items-center gap-2 mb-2">
            <div className="w-6 text-[11px] text-gray-400">{row}</div>
            <div className="flex gap-2" style={{ flex: 1 }}>
              {left.map((col) => {
                const seatId = section.seatId(row, col);
                const isOcc = section.occupied.has(seatId);
                const isSel = selectedSet.has(seatId);
                return (
                  <div key={seatId} className="flex-1 flex justify-center">
                    <Seat
                      id={seatId}
                      status={isSel ? "selected" : isOcc ? "occupied" : "available"}
                      onClick={() => toggleSeat(section.id, seatId, isOcc)}
                    />
                  </div>
                );
              })}
            </div>
            <div className="flex gap-2" style={{ flex: 1 }}>
              {right.map((col) => {
                const seatId = section.seatId(row, col);
                const isOcc = section.occupied.has(seatId);
                const isSel = selectedSet.has(seatId);
                return (
                  <div key={seatId} className="flex-1 flex justify-center">
                    <Seat
                      id={seatId}
                      status={isSel ? "selected" : isOcc ? "occupied" : "available"}
                      onClick={() => toggleSeat(section.id, seatId, isOcc)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Chip({ label, onRemove, dark }) {
  return (
    <div
      className={`flex items-center gap-1.5 rounded-full pl-3 pr-2 py-1.5 text-sm font-medium shrink-0 ${
        dark ? "bg-white/10 text-white" : "bg-black text-white"
      }`}
    >
      {label}
      <button
        onClick={onRemove}
        className="rounded-full hover:bg-white/20 p-0.5"
        aria-label={`Remove ${label}`}
      >
        <X size={13} />
      </button>
    </div>
  );
}

// ---------- Desktop ----------

function DesktopView(props) {
  const {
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
  } = props;

  return (
    <div className="w-full max-w-[1040px] bg-white rounded-[32px] p-9 shadow-sm">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-gray-50">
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
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            Check-in abierto
          </div>
          <div className="relative w-10 h-10 rounded-full bg-[#E8B792] flex items-center justify-center text-[13px] font-semibold text-white">
            JR
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-black border-2 border-white" />
          </div>
        </div>
      </div>

      <div className="mt-7">
        <Fuselage activeSection={activeSection} />
      </div>

      <SectionTabs
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        legend
      />

      <div className="mt-5 grid grid-cols-[260px_1fr] gap-5">
        {/* 3D rendering card */}
        <div className="bg-[#17171B] rounded-3xl p-5 flex flex-col justify-between min-h-[420px]">
          <div className="flex items-start justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#CFFF4D] flex items-center justify-center">
              <Grid3x3 size={17} className="text-black" />
            </div>
            <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/10">
              <Maximize2 size={14} />
            </button>
          </div>
          <div>
            <h3 className="text-white font-semibold text-[17px] mb-2">
              3D Rendering
            </h3>
            <p className="text-white/50 text-[13px] leading-relaxed mb-4">
              Recorre la cabina de tu avión con visualización 3D y siente lo
              que te espera a bordo.
            </p>
            <button className="w-full bg-white/10 hover:bg-white/15 text-white text-[13px] font-medium rounded-xl py-2.5 transition-colors">
              Explorar cabina →
            </button>
          </div>
        </div>

        {/* seat map card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 text-[15px]">
              Section {section.id} ({section.name})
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
            <p className="text-[12px] text-red-500 mt-2">{warning}</p>
          )}

          <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 flex-wrap flex-1">
              {allChips.length === 0 && (
                <span className="text-[13px] text-gray-300">
                  Selecciona tus asientos
                </span>
              )}
              {allChips.map((c) => (
                <Chip
                  key={`${c.secId}-${c.seatId}`}
                  label={c.seatId}
                  onRemove={() => removeChip(c.secId, c.seatId)}
                />
              ))}
            </div>
            <div className="flex items-center gap-5 ml-4">
              <div className="text-right">
                <div className="text-[11px] text-gray-400 tracking-wide">
                  TOTAL
                </div>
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

// ---------- Mobile ----------

function MobileView(props) {
  const {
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
  } = props;

  return (
    <div className="w-[380px] max-w-full bg-black rounded-[46px] p-3 shadow-xl">
      <div className="bg-white rounded-[38px] overflow-hidden relative">
        {/* notch */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-24 h-5 bg-black rounded-full" />
        </div>

        <div className="px-5 pb-40 pt-1 max-h-[700px] overflow-y-auto">
          {/* header */}
          <div className="flex items-center justify-between mt-1">
            <button className="w-9 h-9 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center">
              <ArrowLeft size={16} />
            </button>
            <div className="text-center">
              <h1 className="text-[17px] font-bold text-gray-900 leading-tight">
                Choose Seats
              </h1>
              <p className="text-[11px] text-gray-400">
                BOG → MDE · 12 SEP
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#E8B792] flex items-center justify-center text-[11px] font-semibold text-white">
              JR
            </div>
          </div>

          <div className="mt-4">
            <Fuselage activeSection={activeSection} compact />
          </div>

          <SectionTabs
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            compact
          />

          <div className="mt-5 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 text-[14px]">
              {section.name} · Sec {section.id}
            </h2>
            <span className="text-[11px] text-gray-400">
              {freeCount} libres · ${section.price} / asiento
            </span>
          </div>

          <SeatMap
            section={section}
            selectedSet={selected[section.id]}
            toggleSeat={toggleSeat}
            compact
          />

          {warning && (
            <p className="text-[11px] text-red-500 mt-2">{warning}</p>
          )}
        </div>

        {/* bottom sheet */}
        <div className="absolute bottom-0 left-0 right-0 bg-black rounded-t-[32px] px-5 pt-2 pb-5">
          <div className="flex justify-center mb-3">
            <div className="w-9 h-1 bg-white/30 rounded-full" />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-3 -mx-1 px-1">
            {allChips.length === 0 && (
              <span className="text-[12px] text-white/40">
                Selecciona tus asientos
              </span>
            )}
            {allChips.map((c) => (
              <Chip
                key={`${c.secId}-${c.seatId}`}
                label={c.seatId}
                dark
                onRemove={() => removeChip(c.secId, c.seatId)}
              />
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] text-white/40 tracking-wide">
                TOTAL
              </div>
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
