// Real country flag image (SVG from the flag-icons package), shown as a circle.
// The country id is the 2-letter ISO code (NG, ET, ...).
export default function Flag({ code, size = 28, label }) {
  return (
    <span
      className={`fi fi-${code.toLowerCase()} flag-round`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ? `Flag of ${label}` : `Flag ${code}`}
    />
  )
}
