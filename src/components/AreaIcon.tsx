/** One picture per focus area (same order as focusAreas): helper robot, coins, tidy table, phone. */
export function AreaIcon({ index, color }: { index: number; color: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      className="mb-4 h-12 w-12 overflow-visible"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {index === 0 && (
        <g className="ai-bob">
          <path d="M24 12V7" />
          <circle cx="24" cy="5" r="2" />
          <rect x="8" y="12" width="32" height="27" rx="9" />
          <path className="ai-blink" d="M18 22v5M30 22v5" />
          <path d="M19 32q5 3 10 0" />
        </g>
      )}
      {index === 1 && (
        <>
          <ellipse cx="18" cy="31" rx="12" ry="5" />
          <path d="M6 31v6c0 2.8 5.4 5 12 5s12-2.2 12-5v-6" />
          <g className="ai-rise">
            <circle cx="32" cy="15" r="10" />
            <path d="m27.5 15 3 3 6-6" />
          </g>
        </>
      )}
      {index === 2 && (
        <>
          <rect x="7" y="9" width="34" height="30" rx="5" />
          <path d="M7 19h34M19 19v20" />
          <path className="ai-rise" d="M25 26h10M25 32h7" />
        </>
      )}
      {index === 3 && (
        <>
          <rect x="13" y="4" width="22" height="40" rx="6" />
          <path d="M21 38h6" />
          <g className="ai-rise">
            <path d="m21 17-4 4 4 4M27 17l4 4-4 4" />
          </g>
        </>
      )}
    </svg>
  )
}
