interface Props {
  onBack?: () => void;
  onNext?: () => void;
  backLabel?: string;
  nextLabel?: string;
  /** Use on dark green scenes. */
  light?: boolean;
}

const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg
    className={`navbtn__arrow navbtn__arrow--${dir}`}
    viewBox="0 0 24 24"
    width="15"
    height="15"
    aria-hidden="true"
  >
    <path
      d={dir === "r" ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function NavButtons({
  onBack,
  onNext,
  backLabel = "Back",
  nextLabel = "Next",
  light = false,
}: Props) {
  return (
    <div className={`navbtns ${light ? "navbtns--light" : ""}`}>
      {onBack && (
        <button
          type="button"
          className="navbtn navbtn--back"
          onClick={onBack}
        >
          <Chevron dir="l" />
          <span className="navbtn__label">{backLabel}</span>
        </button>
      )}
      {onNext && (
        <button
          type="button"
          className="navbtn navbtn--next"
          onClick={onNext}
        >
          <span className="navbtn__shine" aria-hidden="true" />
          <span className="navbtn__label">{nextLabel}</span>
          <Chevron dir="r" />
        </button>
      )}
    </div>
  );
}