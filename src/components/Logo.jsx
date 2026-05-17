export default function Logo({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="th-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#th-g)" />
      <text x="32" y="42" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="28" fill="#fff">TH</text>
    </svg>
  )
}
