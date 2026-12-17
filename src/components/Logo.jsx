// PugArch wordmark rebuilt as SVG, in black (the supplied PNG was white). Pass color="#fff" for dark backgrounds.
export default function Logo({ height = 40, color = '#000', className = '' }) {
  return (
    <svg className={className} height={height} viewBox="0 0 520 190" role="img" aria-label="PugArch" fill={color}>
      <g fill="none" stroke={color} strokeLinecap="round">
        <path d="M172 26a60 60 0 0 1 76 0" strokeWidth="9"/>
        <path d="M184 48a42 42 0 0 1 52 0" strokeWidth="9"/>
        <path d="M196 68a24 24 0 0 1 28 0" strokeWidth="9"/>
        <path d="M168 150 210 86 252 150" strokeWidth="16" strokeLinejoin="round"/>
      </g>
      <circle cx="210" cy="86" r="8"/>
      <text x="0" y="150" fontFamily="'Geist','Arial Black',Arial,sans-serif" fontWeight="700" fontSize="118" letterSpacing="-4">Pug</text>
      <text x="262" y="150" fontFamily="'Geist','Arial Black',Arial,sans-serif" fontWeight="700" fontSize="118" letterSpacing="-4">rch</text>
      <path d="M470 34 500 22 486 54 480 44Z"/>
    </svg>
  )
}
