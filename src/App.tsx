import { useCallback, useEffect, useRef, useState } from "react";
import Envelope from "./components/Envelope";
import Curtains, { type CurtainState } from "./components/Curtains";
import Hero from "./components/Hero";
import Invitation from "./components/Invitation";
import ScratchCard from "./components/ScratchCard";
import Countdown from "./components/Countdown";
import EventDetails from "./components/EventDetails";
import Venue from "./components/Venue";
import Finale from "./components/Finale";
import Nav from "./components/Nav";

const THEMES = [
  "sage", // 0 envelope
  "photo", // 1 hero (photo + petals)
  "ivory", // 2 invitation
  "ivory", // 6 venue
] as const;

const TOTAL = THEMES.length;
const TRANSITION_MS = 1000;

// Timeline after tapping the envelope (ms)
const T_CURTAINS_CLOSE = 1500; // envelope has opened, drapes start closing
const T_SWAP = 2500; // curtains fully closed -> switch to the Hero scene
const T_CURTAINS_OPEN = 3400; // drapes part to reveal the Hero
const T_DONE = 5400; // drapes fully gone

const MUSIC_VOLUME = 0.6;

export default function App() {
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const [curtain, setCurtain] = useState<CurtainState>("idle");
  const [playing, setPlaying] = useState(false);
  const indexRef = useRef(0);
  const openedRef = useRef(false);
  const lastNav = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  /* ---------- Music ---------- */
  const fadeInMusic = useCallback((ms = 2500) => {
    const a = audioRef.current;
    if (!a) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      a.volume = MUSIC_VOLUME * p;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, []);

  // Called from the envelope tap (a user gesture) to unlock playback silently.
  const unlockMusic = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0;
    a.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  }, []);

  const toggleMusic = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.volume = MUSIC_VOLUME;
      a.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      a.pause();
      setPlaying(false);
    }
  }, []);

  /* ---------- Envelope -> curtains -> hero ---------- */
  const openEnvelope = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    setOpened(true);
    unlockMusic(); // inside the tap, so the browser allows it
    // Block all other navigation until the curtain sequence is finished.
    lastNav.current = Date.now() + (T_DONE - TRANSITION_MS);

    window.setTimeout(() => setCurtain("closing"), T_CURTAINS_CLOSE);
    window.setTimeout(() => {
      setCurtain("closed");
      setIndex(1);
    }, T_SWAP);
    window.setTimeout(() => {
      setCurtain("opening");
      fadeInMusic(); // music swells in as the curtains part
    }, T_CURTAINS_OPEN);
    window.setTimeout(() => setCurtain("done"), T_DONE);
  }, [unlockMusic, fadeInMusic]);

  /* ---------- Navigation ---------- */
  const goTo = useCallback((n: number) => {
    const now = Date.now();
    if (now - lastNav.current < TRANSITION_MS) return;
    lastNav.current = now;
    // Once the envelope is opened, never go back to it.
    const min = openedRef.current ? 1 : 0;
    setIndex(Math.max(min, Math.min(TOTAL - 1, n)));
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const i = indexRef.current;
      if (i === 0) {
        if (dir === 1) openEnvelope();
        return;
      }
      goTo(i + dir);
    },
    [goTo, openEnvelope]
  );

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 20) return;
      step(e.deltaY > 0 ? 1 : -1);
    };

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("button,a,iframe") && (e.key === "Enter" || e.key === " "))
        return;
      switch (e.key) {
        case "ArrowDown":
        case "ArrowRight":
        case "PageDown":
        case " ":
        case "Enter":
          e.preventDefault();
          step(1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          step(-1);
          break;
      }
    };

    let sx = 0;
    let sy = 0;
    let tracking = false;

    const onTouchStart = (e: TouchEvent) => {
      const t = e.target as Element | null;
      if (t?.closest("[data-noswipe]")) {
        tracking = false;
        return;
      }
      tracking = true;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 50) return;
      const d = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
      step(d < 0 ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [step]);

  const heroActive =
    index === 1 && (curtain === "opening" || curtain === "done");

  const scenes = [
    <Envelope opened={opened} onOpen={openEnvelope} />,
    <Hero
      onNext={() => step(1)}
      active={heroActive}
      playing={playing}
      onToggleMusic={toggleMusic}
    />,
    <Invitation onBack={() => step(-1)} onNext={() => step(1)} />,
    <Venue onBack={() => step(-1)} />,
  ];
  

  return (
    <div className="stage">
      {scenes.map((node, i) => {
        const state =
          i === index ? "is-active" : i < index ? "is-past" : "is-future";
        return (
          <div
            key={i}
            className={`scene scene--${THEMES[i]} ${state}`}
            aria-hidden={i !== index}
          >
            {node}
          </div>
        );
      })}

      <Curtains state={curtain} />

      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}music.mp3`}
        loop
        preload="auto"
      />

      {index > 2 && index < TOTAL - 1 && (
        <Nav
          index={index}
          total={TOTAL}
          light={THEMES[index] === "green"}
          onGo={goTo}
        />
      )}
    </div>
  );
}