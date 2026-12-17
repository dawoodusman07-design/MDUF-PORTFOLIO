/* The MD / UF monogram, drawn large (About, and the footer in 2.4). Same geometry as the header logo, without its tile. */
export function MonogramMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="56 24 144 212" aria-hidden="true" focusable="false">
      <g transform="translate(28,10)">
        <rect x="34" y="20" width="132" height="196" rx="1.5" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="100" y="100" textAnchor="middle" fill="currentColor" fontFamily="Georgia, serif" fontSize="49" fontWeight="700" textLength="88" lengthAdjust="spacingAndGlyphs">
          MD
        </text>
        <line x1="56" y1="120" x2="92" y2="120" stroke="currentColor" strokeWidth="2.5" />
        <line x1="108" y1="120" x2="144" y2="120" stroke="currentColor" strokeWidth="2.5" />
        <polygon points="100,113 107,120 100,127 93,120" fill="#C8A24C" />
        <text x="76" y="190" textAnchor="middle" fill="currentColor" fontFamily="Georgia, serif" fontSize="40" fontWeight="700">
          U
        </text>
        <text x="124" y="190" textAnchor="middle" fill="currentColor" fontFamily="Georgia, serif" fontSize="40" fontWeight="700">
          F
        </text>
      </g>
    </svg>
  );
}
