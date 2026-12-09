import { invite } from "../config";
import { useCountdown } from "../hooks/useCountdown";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown() {
  const t = useCountdown(invite.eventDateTime);
  const items: [string, number][] = [
    ["Days", t.days],
    ["Hours", t.hours],
    ["Mins", t.minutes],
    ["Secs", t.seconds],
  ];

  return (
    <div className="scene__inner">
      <p className="eyebrow eyebrow--light">Counting down to</p>
      <h2 className="section__title">The {invite.eventName}</h2>

      <div className="countdown" role="timer" aria-live="off">
        {items.map(([label, value]) => (
          <div className="countdown__cell" key={label}>
            <strong>{pad(value)}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}