// AfriTable logo: a steaming bowl in a terracotta circle.
export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="AfriTable logo">
      <circle cx="32" cy="32" r="30" fill="#b5451b" />
      <path d="M14 36h36a18 18 0 0 1-36 0z" fill="#f6e7c8" />
      <path d="M22 30c0-6 4-8 4-12M32 30c0-6 4-8 4-12M42 30c0-6 4-8 4-12" stroke="#f6e7c8" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}
