"use client";
import { useEffect, useState } from "react";

function getTimeLeft() {
  const eofy = new Date("2026-06-30T23:59:59+10:00");
  const now = new Date();
  const diff = eofy.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Pad({ n }: { n: number }) {
  return <span>{String(n).padStart(2, "0")}</span>;
}

export default function Countdown() {
  const [t, setT] = useState(getTimeLeft());
  useEffect(() => {
    const id = setInterval(() => setT(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-1 text-sm font-mono">
      <span className="text-eofy-gold font-bold">EOFY ends in</span>
      <div className="flex gap-1 ml-1">
        {[
          { v: t.days, label: "d" },
          { v: t.hours, label: "h" },
          { v: t.minutes, label: "m" },
          { v: t.seconds, label: "s" },
        ].map(({ v, label }) => (
          <span key={label} className="bg-eofy-gold text-black px-1.5 py-0.5 rounded font-bold text-xs">
            <Pad n={v} />{label}
          </span>
        ))}
      </div>
    </div>
  );
}
