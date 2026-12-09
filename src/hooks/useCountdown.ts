import { useEffect, useState } from "react";

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function calc(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: diff === 0,
  };
}

export function useCountdown(iso: string): TimeLeft {
  const target = new Date(iso).getTime();
  const [left, setLeft] = useState<TimeLeft>(() => calc(target));

  useEffect(() => {
    const id = window.setInterval(() => setLeft(calc(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return left;
}
