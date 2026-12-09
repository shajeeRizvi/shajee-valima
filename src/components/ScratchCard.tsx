import { useCallback, useEffect, useRef, useState } from "react";
import { invite } from "../config";
import Ornament from "./Ornament";

// Heart outline in a 100 x 90 box, shared by the SVG and the canvas foil.
const HEART =
  "M50 88 C20 62 2 44 2 26 C2 12 13 2 27 2 C37 2 45 8 50 16 C55 8 63 2 73 2 C87 2 98 12 98 26 C98 44 80 62 50 88 Z";

// Internal canvas resolution; CSS scales it to fit the viewport.
const W = 320;
const H = 288;
const REVEAL_THRESHOLD = 0.45;

export default function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const lastCheck = useRef(0);
  const [revealed, setRevealed] = useState(false);

  // Paint the gold foil, clipped to the heart.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clip to the heart (the clip survives the transform reset below).
    const heart = new Path2D(HEART);
    ctx.setTransform((dpr * W) / 100, 0, 0, (dpr * H) / 90, 0, 0);
    ctx.clip(heart);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#d9b86c");
    g.addColorStop(0.35, "#f1de9f");
    g.addColorStop(0.6, "#b98f45");
    g.addColorStop(1, "#e6c97f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Sparkle texture
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.35})`;
      ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }

    ctx.fillStyle = "rgba(60,40,10,.55)";
    ctx.font = "500 15px 'Jost', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH HERE", W / 2, H / 2 - 4);
    ctx.font = "26px serif";
    ctx.fillText("♥", W / 2, H / 2 + 28);
  }, []);

  const scratchAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * W;
    const y = ((clientY - rect.top) / rect.height) * H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }, []);

  const measure = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext("2d");
    if (!ctx) return 0;
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    const step = 12;
    let cleared = 0;
    let total = 0;
    const heart = new Path2D(HEART);
    const probe = document.createElement("canvas").getContext("2d");
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const inside =
          probe?.isPointInPath(heart, (x / width) * 100, (y / height) * 90) ??
          true;
        if (!inside) continue;
        total++;
        if (data[(y * width + x) * 4 + 3] < 40) cleared++;
      }
    }
    return total ? cleared / total : 0;
  }, []);

  const maybeReveal = useCallback(() => {
    const now = Date.now();
    if (now - lastCheck.current < 150) return;
    lastCheck.current = now;
    if (measure() > REVEAL_THRESHOLD) setRevealed(true);
  }, [measure]);

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    drawing.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
    maybeReveal();
  };
  const onUp = () => {
    drawing.current = false;
    if (!revealed && measure() > REVEAL_THRESHOLD) setRevealed(true);
  };

  return (
    <div className="scene__inner">
      <h2 className="section__title">Scratch to Reveal</h2>
      <Ornament />

      {/* data-noswipe: scratching must not trigger page swipes */}
      <div
        data-noswipe
        className={`scratch ${revealed ? "scratch--done" : ""}`}
      >
        <svg className="scratch__heart" viewBox="0 0 100 90" aria-hidden="true">
          <path d={HEART} className="scratch__fill" />
        </svg>

        <div className="scratch__content">
          <p className="eyebrow">Save the date</p>
          <p className="scratch__date script">{invite.dateLabel}</p>
          <p className="scratch__year">{invite.yearLabel}</p>
        </div>

        <canvas
          ref={canvasRef}
          className="scratch__canvas"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
      </div>

      <p className="hint">
        {revealed
          ? "✦ We can’t wait to celebrate with you ✦"
          : "Scratch the heart to reveal our date"}
      </p>

      <blockquote className="quote">
        <p>&ldquo;{invite.quote}&rdquo;</p>
        <cite>{invite.quoteSource}</cite>
      </blockquote>
    </div>
  );
}