/**
 * Seat — a single interactive seat button.
 *
 * @param {object}  props
 * @param {string}  props.id       - Seat identifier used for aria-label
 * @param {'available'|'occupied'|'selected'} props.status
 * @param {boolean} [props.wide]   - true → wider business seat (same rounded-xl shape)
 * @param {function} props.onClick
 */
export default function Seat({ id, status, wide = false, onClick }) {
  // Both business and standard seats use rounded-xl; business is slightly wider
  const shape = wide
    ? "rounded-xl w-9 h-8"
    : "rounded-xl w-8 h-8";

  const color =
    status === "selected" ? "bg-[#5D4FEB]" :
    status === "occupied" ? "bg-[#9C9CA3] cursor-not-allowed" :
                            "bg-[#E7E7EA] hover:bg-[#D8D8DE] cursor-pointer";

  return (
    <button
      disabled={status === "occupied"}
      onClick={onClick}
      aria-label={`Seat ${id}`}
      aria-pressed={status === "selected"}
      className={`shrink-0 transition-colors duration-150 ${shape} ${color}`}
    />
  );
}
