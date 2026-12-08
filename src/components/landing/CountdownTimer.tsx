"use client";

import { useEffect, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(EVENT_CONFIG.dateISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLive: false,
  };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 0);
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (timeLeft?.isLive) {
    return (
      <div className="rounded-2xl border border-gold/40 bg-gold/15 p-4 text-center">
        <p className="font-serif text-lg font-bold text-gold">
          It&apos;s Reunion Day at Hotel Dilki!
        </p>
        <p className="mt-1 text-xs text-white/85">
          Grab your QR pass and see you in Maho.
        </p>
      </div>
    );
  }

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hours", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Mins", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Secs", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div>
      <p className="mb-2.5 text-xs font-medium uppercase tracking-widest text-white/70">
        Countdown to 24th December
      </p>
      <div className="grid grid-cols-4 gap-2.5">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center rounded-xl border border-white/15 bg-white/10 px-2 py-3 backdrop-blur-xs"
          >
            <span className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {unit.value}
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gold">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
