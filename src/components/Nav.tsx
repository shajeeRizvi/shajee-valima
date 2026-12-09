interface Props {
  index: number;
  total: number;
  light: boolean;
  onGo: (i: number) => void;
}

export default function Nav({ index, total, light, onGo }: Props) {
  const pages = Array.from({ length: total - 1 }, (_, k) => k + 1);

  return (
    <nav
      className={`nav ${light ? "nav--light" : ""}`}
      aria-label="Invitation pages"
    >
      <button
        type="button"
        className="nav__arrow"
        onClick={() => onGo(index - 1)}
        aria-label="Previous"
      >
        ‹
      </button>

      <div className="nav__dots">
        {pages.map((i) => (
          <button
            key={i}
            type="button"
            className={`nav__dot ${i === index ? "nav__dot--on" : ""}`}
            onClick={() => onGo(i)}
            aria-label={`Page ${i}`}
            aria-current={i === index}
          />
        ))}
      </div>

      <button
        type="button"
        className="nav__next"
        onClick={() => onGo(index + 1)}
        disabled={index === total - 1}
      >
        Next
      </button>
    </nav>
  );
}