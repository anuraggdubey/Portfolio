/**
 * TapPay mark: a node graph on a diagonal. Two dots on the main stroke, one branching off the middle.
 * Uses currentColor, so it follows light/dark mode. No container.
 */
const TapPayLogo = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 200 200"
    role="img"
    aria-label="TapPay logo"
    className={`group/logo ${className}`}
    fill="currentColor"
  >
    <g stroke="currentColor" strokeWidth="20" strokeLinecap="round" fill="none">
      <line x1="44" y1="44" x2="156" y2="156" />
      <line
        x1="100"
        y1="100"
        x2="156"
        y2="44"
        className="origin-[100px_100px] transition-transform duration-500 ease-out group-hover/logo:scale-110"
      />
    </g>
    <circle cx="44" cy="44" r="34" />
    <circle cx="156" cy="156" r="34" />
    <circle
      cx="156"
      cy="44"
      r="34"
      className="transition-transform duration-500 ease-out group-hover/logo:translate-x-1 group-hover/logo:-translate-y-1"
    />
  </svg>
);

export default TapPayLogo;
