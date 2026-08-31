import { useState, useEffect, useMemo } from "react";
import { SECTIONS, MAX_SELECTABLE, freeSeatsInSection, buildInitialSelected } from "./data/sections";
import DesktopView from "./components/DesktopView";
import MobileView  from "./components/MobileView";

/**
 * ChooseSeats — root orchestrator component.
 *
 * Responsibilities:
 *  - Detects viewport width to switch between Mobile and Desktop layouts.
 *  - Manages seat selection state (selected, warning).
 *  - Derives computed values (totalPrice, allChips) via useMemo.
 *  - Passes callbacks and data down to view components.
 */
export default function ChooseSeats() {
  // ── Responsive breakpoint ─────────────────────────────────────────────────
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 860);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 860);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Active cabin section ──────────────────────────────────────────────────
  const [activeSection, setActiveSection] = useState(1);

  // ── Seat selection state ──────────────────────────────────────────────────
  const [selected, setSelected] = useState(buildInitialSelected);
  const [warning, setWarning]   = useState("");

  // ── Derived values ────────────────────────────────────────────────────────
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

  /** Flat list of all selected chips across sections, for the bottom bar. */
  const allChips = useMemo(() => {
    const chips = [];
    Object.entries(selected).forEach(([secId, set]) => {
      set.forEach((seatId) => chips.push({ secId: Number(secId), seatId }));
    });
    return chips;
  }, [selected]);

  // ── Callbacks ─────────────────────────────────────────────────────────────

  /**
   * Toggle a seat's selected state.
   * Blocks selection when MAX_SELECTABLE is reached.
   */
  function toggleSeat(sectionId, seatId, isOccupied) {
    if (isOccupied) return;

    setSelected((prev) => {
      const next = new Set(prev[sectionId]);

      if (next.has(seatId)) {
        next.delete(seatId);
        setWarning("");
      } else {
        if (totalSelectedCount >= MAX_SELECTABLE) {
          setWarning(`Puedes seleccionar máximo ${MAX_SELECTABLE} asientos.`);
          return prev; // no state change
        }
        next.add(seatId);
        setWarning("");
      }

      return { ...prev, [sectionId]: next };
    });
  }

  /** Remove a single chip (deselect a seat from any section). */
  function removeChip(secId, seatId) {
    setSelected((prev) => {
      const next = new Set(prev[secId]);
      next.delete(seatId);
      return { ...prev, [secId]: next };
    });
    setWarning("");
  }

  // ── Shared view props ─────────────────────────────────────────────────────
  const section  = SECTIONS[activeSection];
  const freeCount = freeSeatsInSection(section);

  const viewProps = {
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
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen w-full bg-[#F4F4F6] flex items-start justify-center py-8 px-3 font-sans">
      {isMobile ? <MobileView {...viewProps} /> : <DesktopView {...viewProps} />}
    </div>
  );
}
