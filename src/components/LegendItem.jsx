/**
 * LegendItem — a color swatch + label for the seat map legend.
 *
 * @param {object} props
 * @param {string} props.color - CSS color value
 * @param {string} props.label
 */
export default function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="w-3 h-3 rounded-[4px] inline-block"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
