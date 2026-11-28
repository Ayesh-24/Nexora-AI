export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-label="Nexora AI logo">
      <defs>
        <linearGradient id="nexora-lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e879f9" />
          <stop offset="0.55" stopColor="#a855f7" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <path
        d="M10 40V8l28 32V8"
        stroke="url(#nexora-lg)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8" r="4" fill="#e879f9" />
      <circle cx="38" cy="8" r="4" fill="#a855f7" />
      <circle cx="10" cy="40" r="4" fill="#a855f7" />
      <circle cx="38" cy="40" r="4" fill="#38bdf8" />
      <circle cx="24" cy="24" r="3.4" fill="#c084fc" />
    </svg>
  );
}
