import Seat from "./Seat";

/**
 * SeatMap — renders the full grid of seats for a given section.
 *
 * Layout differs by section type:
 *  - "business" : columns across top, rows as letters, pill-shaped seats
 *  - "standard" : rows as numbers down left, columns split A-B-C | D-E-F
 *
 * @param {object}   props
 * @param {import('../data/sections').Section} props.section
 * @param {Set<string>} props.selectedSet  - Currently selected seat IDs
 * @param {function} props.toggleSeat      - (sectionId, seatId, isOccupied) => void
 * @param {boolean}  [props.compact]       - Adds max-height scroll for mobile
 */
export default function SeatMap({ section, selectedSet, toggleSeat, compact = false }) {
  if (section.type === "business") {
    return <BusinessSeatMap section={section} selectedSet={selectedSet} toggleSeat={toggleSeat} />;
  }
  return (
    <StandardSeatMap
      section={section}
      selectedSet={selectedSet}
      toggleSeat={toggleSeat}
      compact={compact}
    />
  );
}

// ─── Business layout ──────────────────────────────────────────────────────────

function BusinessSeatMap({ section, selectedSet, toggleSeat }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <div className="min-w-[420px]">
        {/* Column headers */}
        <div
          className="grid gap-x-2 mb-2 pl-6"
          style={{ gridTemplateColumns: `repeat(${section.cols.length}, minmax(0,1fr))` }}
        >
          {section.cols.map((col) => (
            <div key={col} className="text-center text-[11px] text-gray-400">
              {col}
            </div>
          ))}
        </div>

        {/* Row groups (A-B-C and D-E-F separated) */}
        {section.rowGroups.map((group, groupIndex) => (
          <div key={groupIndex} className={groupIndex === 1 ? "mt-3" : ""}>
            {group.map((rowLetter) => (
              <div key={rowLetter} className="flex items-center gap-2 mb-2">
                <div className="w-4 text-[11px] text-gray-400">{rowLetter}</div>
                <div
                  className="grid gap-2 flex-1"
                  style={{ gridTemplateColumns: `repeat(${section.cols.length}, minmax(0,1fr))` }}
                >
                  {section.cols.map((col) => {
                    const seatId   = section.seatId(col, rowLetter);
                    const isOcc    = section.occupied.has(seatId);
                    const isSel    = selectedSet.has(seatId);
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

// ─── Standard layout (Premium / Economy) ─────────────────────────────────────

function StandardSeatMap({ section, selectedSet, toggleSeat, compact }) {
  const [leftCols, rightCols] = section.colGroups;

  return (
    <div className="mt-4">
      {/* Column headers */}
      <div className="flex gap-6 pl-7 mb-2">
        <ColHeaders cols={leftCols} />
        <ColHeaders cols={rightCols} />
      </div>

      {/* Rows */}
      <div className={compact ? "max-h-[380px] overflow-y-auto pr-1" : ""}>
        {section.rows.map((row) => (
          <div key={row} className="flex items-center gap-2 mb-2">
            <div className="w-6 text-[11px] text-gray-400">{row}</div>

            <SeatGroup
              cols={leftCols}
              row={row}
              section={section}
              selectedSet={selectedSet}
              toggleSeat={toggleSeat}
            />
            <SeatGroup
              cols={rightCols}
              row={row}
              section={section}
              selectedSet={selectedSet}
              toggleSeat={toggleSeat}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ColHeaders({ cols }) {
  return (
    <div className="flex gap-2" style={{ flex: 1 }}>
      {cols.map((c) => (
        <div key={c} className="flex-1 text-center text-[11px] text-gray-400">
          {c}
        </div>
      ))}
    </div>
  );
}

function SeatGroup({ cols, row, section, selectedSet, toggleSeat }) {
  return (
    <div className="flex gap-2" style={{ flex: 1 }}>
      {cols.map((col) => {
        const seatId = section.seatId(row, col);
        const isOcc  = section.occupied.has(seatId);
        const isSel  = selectedSet.has(seatId);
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
  );
}
