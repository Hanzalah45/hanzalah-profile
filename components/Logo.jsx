// A stepped H: two ends of a payment, joined by the marigold link.
export function Mark({ size = 42 }) {
  return (
    <svg className="mark" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <rect width="40" height="40" fill="#0F5C46" />
      <path className="stem-a" d="M8 12h7v22H8z" fill="#fff" />
      <path className="stem-b" d="M25 6h7v22h-7z" fill="#fff" />
      <path className="link" d="M15 16.5h10v7H15z" fill="#FFB423" />
    </svg>
  )
}

export default function Logo() {
  return (
    <a className="brand" href="/" aria-label="Hanzalah Seikhai, Stripe Certified Developer">
      <Mark />
      <span className="lock">
        <b>Hanzalah Seikhai</b>
        <i>Stripe Certified Developer</i>
      </span>
    </a>
  )
}
