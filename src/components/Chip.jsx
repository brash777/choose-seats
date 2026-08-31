import { X } from "lucide-react";

/**
 * Chip — displays a selected seat label with a remove button.
 *
 * @param {object}   props
 * @param {string}   props.label     - Seat ID text
 * @param {function} props.onRemove
 * @param {boolean}  [props.dark]    - true → white-on-dark variant (mobile bottom sheet)
 */
export default function Chip({ label, onRemove, dark = false }) {
  return (
    <div
      className={`flex items-center gap-1.5 rounded-full pl-3 pr-2 py-1.5 text-sm font-medium shrink-0 ${
        dark ? "bg-white/10 text-white" : "bg-black text-white"
      }`}
    >
      {label}
      <button
        onClick={onRemove}
        aria-label={`Quitar asiento ${label}`}
        className="rounded-full hover:bg-white/20 p-0.5"
      >
        <X size={13} />
      </button>
    </div>
  );
}
