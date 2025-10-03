import React, { useEffect, useMemo, useState } from "react";

const DEFAULT_GREETINGS = [
  "Hello",
  "Hola",
  "Bonjour",
  "Ciao",
  "Hallo",
  "नमस्ते",
  "مرحبا",
  "こんにちは",
  "안녕하세요",
  "你好",
  "Olá",
  "Привет",
];

export default function LoadingScreen({
  duration = 1000, // total time on screen (ms)
  greetings = DEFAULT_GREETINGS,
  autoHide = true, // hide component after duration
  onDone, // optional callback when finished
  className = "",
}) {
  const [visible, setVisible] = useState(true);
  const [idx, setIdx] = useState(0);

  const steps = Math.max(1, greetings.length);
  const stepTime = Math.max(1, Math.floor(duration / steps));

  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    let intervalId;
    if (!reducedMotion && steps > 1) {
      intervalId = setInterval(() => {
        setIdx((i) => (i + 1) % steps);
      }, stepTime);
    }

    const timeoutId = setTimeout(() => {
      if (intervalId) clearInterval(intervalId);
      if (autoHide) setVisible(false);
      onDone?.();
    }, duration);

    return () => {
      if (intervalId) clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [duration, stepTime, steps, autoHide, onDone, reducedMotion]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-background text-foreground ${className}`}
    >
      <span className="font-mono text-3xl md:text-5xl tracking-tight">
        {greetings[idx]}
      </span>
    </div>
  );
}
