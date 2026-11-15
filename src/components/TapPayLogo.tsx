/**
 * TapPay mark: two big dots linked by a diagonal curve, plus a small satellite dot.
 * Drawn with currentColor, so it follows light/dark mode. No container, just the mark.
 */
const TapPayLogo = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="120 100 300 310"
    role="img"
    aria-label="TapPay logo"
    className={`group/logo overflow-visible ${className}`}
    fill="currentColor"
  >
    {/* diagonal link */}
    <path
      d="M205 175 C213 268 252 322 308 338"
      fill="none"
      stroke="currentColor"
      strokeWidth="54"
      strokeLinecap="round"
      className="origin-center transition-transform duration-500 ease-out group-hover/logo:scale-[1.04]"
    />
    {/* main dots */}
    <circle
      cx="205"
      cy="175"
      r="62"
      className="transition-transform duration-500 ease-out group-hover/logo:-translate-x-1 group-hover/logo:-translate-y-1"
    />
    <circle
      cx="308"
      cy="338"
      r="62"
      className="transition-transform duration-500 ease-out group-hover/logo:translate-x-1 group-hover/logo:translate-y-1"
    />
    {/* satellite dot */}
    <circle
      cx="352"
      cy="188"
      r="40"
      opacity="0.45"
      className="transition-transform duration-500 ease-out group-hover/logo:translate-x-1.5 group-hover/logo:-translate-y-1.5"
    />
  </svg>
);

export default TapPayLogo;
