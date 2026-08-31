/**
 * Seat data, section definitions, and shared constants.
 * All seat IDs follow the pattern: `{col/row}{row/col letter}` depending on cabin type.
 */

// ─── Constants ────────────────────────────────────────────────────────────────

export const MAX_SELECTABLE = 4;

// ─── Occupied seats per section ───────────────────────────────────────────────

const BUSINESS_OCCUPIED = new Set([
  "5A", "8A",
  "2B", "5B", "8B",
  "2C", "5C",
  "2D", "6D",
  "4E", "7E",
  "1F", "4F",
]);

const PREMIUM_OCCUPIED = new Set([
  "10A", "12E", "12F",
  "13B", "13C",
  "15D", "15E", "15F",
  "16A", "16B",
  "6F",
]);

const ECONOMY_OCCUPIED = new Set(["19C", "19F", "23B", "26A"]);

// ─── Initial pre-selected seats (demo state) ──────────────────────────────────

const BUSINESS_INITIAL_SELECTED = ["1A", "2A", "3A", "4A"];
const PREMIUM_INITIAL_SELECTED  = ["9A", "9B", "9C", "9D"];

// ─── Section definitions ──────────────────────────────────────────────────────

/**
 * @typedef {Object} Section
 * @property {number}   id
 * @property {string}   name
 * @property {string}   shortLabel        - Used in the fuselage highlight pill
 * @property {number}   price             - Price per seat in USD
 * @property {'business'|'standard'} type - Controls seat shape and grid layout
 * @property {number[]} [cols]            - Business: column numbers
 * @property {string[][]} [rowGroups]     - Business: grouped row letters
 * @property {number[]} [rows]            - Standard: row numbers
 * @property {string[][]} [colGroups]     - Standard: [left cols, right cols]
 * @property {Set<string>} occupied       - Pre-occupied seat IDs
 * @property {string[]}   initialSelected - Demo pre-selected seat IDs
 * @property {function}   seatId          - Builds a seat ID from col+row or row+col
 */

/** @type {Record<number, Section>} */
export const SECTIONS = {
  1: {
    id: 1,
    name: "Business Class",
    shortLabel: "BUSINESS",
    price: 480,
    type: "business",
    cols: [1, 2, 3, 4, 5, 6, 7, 8],
    rowGroups: [["A", "B", "C"], ["D", "E", "F"]],
    occupied: BUSINESS_OCCUPIED,
    initialSelected: BUSINESS_INITIAL_SELECTED,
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
    occupied: PREMIUM_OCCUPIED,
    initialSelected: PREMIUM_INITIAL_SELECTED,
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
    occupied: ECONOMY_OCCUPIED,
    initialSelected: [],
    seatId: (row, col) => `${row}${col}`,
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Returns total seat count for a section (occupied + free).
 * @param {Section} section
 * @returns {number}
 */
export function totalSeatsInSection(section) {
  if (section.type === "business") {
    return section.cols.length * section.rowGroups.flat().length;
  }
  return section.rows.length * section.colGroups.flat().length;
}

/**
 * Returns the number of free (non-occupied) seats in a section.
 * @param {Section} section
 * @returns {number}
 */
export function freeSeatsInSection(section) {
  return totalSeatsInSection(section) - section.occupied.size;
}

/**
 * Builds the initial selected-seats state for all sections.
 * @returns {Record<number, Set<string>>}
 */
export function buildInitialSelected() {
  return Object.fromEntries(
    Object.values(SECTIONS).map((s) => [s.id, new Set(s.initialSelected)])
  );
}
