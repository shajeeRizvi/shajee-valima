import { useMemo, useRef, useState, type CSSProperties } from "react";
import { invite } from "../config";

interface Props {
  onNext: () => void;
  active: boolean;
  playing: boolean;
  onToggleMusic: () => void;
}

// Deterministic pseudo-random so petals are stable across renders.
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const PETAL_COUNT = 24;
const SPARKLE_COUNT = 16;

export default function Hero({ onNext, active }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(true);

  const petals = useMemo(
    () =>
      Array.from({ length: PETAL_COUNT }, (_, i) => {
        const r = (n: number) => rand(i * 17 + n);
        return {
          id: i,
          tint: r(8) > 0.5 ? "a" : "b",
          style: {
            "--x": `${r(1) * 100}%`,
            "--s": `${10 + r(2) * 12}px`,
            "--dur": `${11 + r(3) * 10}s`,
            "--delay": `${-r(4) * 20}s`,
            "--drift": `${-70 + r(5) * 140}px`,
            "--sway": `${3 + r(6) * 3}s`,
            "--flip": `${4 + r(7) * 4}s`,
            "--o": `${0.55 + r(9) * 0.4}`,
          } as CSSProperties,
        };
      }),
    []
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: SPARKLE_COUNT }, (_, i) => {
        const r = (n: number) => rand(i * 31 + n + 100);
        return {
          id: i,
          style: {
            "--x": `${r(1) * 100}%`,
            "--y": `${r(2) * 55}%`,
            "--s": `${3 + r(3) * 5}px`,
            "--tw": `${2.5 + r(4) * 3}s`,
            "--d": `${-r(5) * 5}s`,
          } as CSSProperties,
        };
      }),
    []
  );

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
     <div className={`hero ${active ? "hero--active" : ""}`}>
      {/* Slow zoom in / zoom out background */}
      <div
        className="hero__bg"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}hero.jpg)` }}
      />
      <div className="hero__shade" />

      {/* Fairy-light sparkles */}
      <div className="hero__fx" aria-hidden="true">
        {sparkles.map((s) => (
          <span key={s.id} className="sparkle" style={s.style} />
        ))}
      </div>

      {/* Falling petals */}
      <div className="hero__fx" aria-hidden="true">
        {petals.map((p) => (
          <span key={p.id} className="petal" style={p.style}>
            <span className="petal__sway">
              <span className={`petal__shape petal__shape--${p.tint}`} />
            </span>
          </span>
        ))}
      </div>

      {/* Music toggle */}
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}music.mp3`} loop />
      <button
        type="button"
        className={`hero__music ${playing ? "is-playing" : ""}`}
        onClick={toggleMusic}
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M9 18V6l10-2v12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="6.5" cy="18" r="2.5" fill="currentColor" />
          <circle cx="16.5" cy="16" r="2.5" fill="currentColor" />
        </svg>
        {!playing && <span className="hero__music-slash" />}
      </button>

      {/* Text */}
      <div className="hero__content">
        <p className="hero__bismillah arabic">{invite.bismillah}</p>
        <p className="hero__eyebrow">The Valima of</p>
        <h1 className="hero__name script hero__name--1">{invite.groom}</h1>
        <span className="hero__amp script">&amp;</span>
        <h1 className="hero__name script hero__name--2">{invite.bride}</h1>
      </div>

      {/* Next button */}
      <button type="button" className="next" onClick={onNext}>
        <span className="next__shine" aria-hidden="true" />
        <span className="next__label">Next</span>
        <svg
          className="next__arrow"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          aria-hidden="true"
        >
          <path
            d="M9 5l7 7-7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}