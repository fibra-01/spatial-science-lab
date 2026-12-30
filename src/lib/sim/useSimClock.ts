"use client";

import { useEffect, useRef, useState } from "react";

export type SimClock = {
  t: number;
  running: boolean;
  toggle: () => void;
  reset: () => void;
  setRunning: (value: boolean) => void;
};

/**
 * A small requestAnimationFrame clock. Time only advances while `running`.
 * Reset sets time to 0. Safe under React strict mode and cleans up on unmount.
 */
export function useSimClock(speed = 1): SimClock {
  const [running, setRunning] = useState(true);
  const [t, setT] = useState(0);
  const lastRef = useRef<number | null>(null);
  const speedRef = useRef(speed);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    if (!running) {
      lastRef.current = null;
      return;
    }
    let frame = 0;
    const tick = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min(0.05, (now - lastRef.current) / 1000);
      lastRef.current = now;
      setT((old) => old + dt * speedRef.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lastRef.current = null;
    };
  }, [running]);

  return {
    t,
    running,
    toggle: () => setRunning((value) => !value),
    reset: () => {
      setT(0);
      lastRef.current = null;
    },
    setRunning,
  };
}

/** Time-based pulse helper: returns 0..1 phase for looping animations. */
export function pulse(t: number, period = 2, phase = 0): number {
  const x = ((t / period + phase) % 1 + 1) % 1;
  return 0.5 - 0.5 * Math.cos(x * Math.PI * 2);
}
