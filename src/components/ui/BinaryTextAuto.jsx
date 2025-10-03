import React, { useEffect, useRef, useState } from "react";

// Auto-hover binary effect: left-to-right -> binary, hold, then resolve left-to-right back to original.
export const BinaryTextAuto = ({
  text,
  stepMs = 30, // speed per character step
  holdMs = 150, // pause at full-binary before resolving
  className = "",
  chars = ["0", "1"],
  disabled = false, // set true if you want to disable animation in some cases
}) => {
  const [display, setDisplay] = useState(text);
  const timers = useRef({ fwd: null, back: null, hold: null });
  const [hover, setHover] = useState(false);

  const randomChar = () => chars[Math.floor(Math.random() * chars.length)];

  const toBinaryFrame = (t, upto) => {
    const out = [];
    for (let i = 0; i < t.length; i++) {
      const ch = t[i];
      if (ch === " ") {
        out.push(" ");
        continue;
      }
      out.push(i <= upto ? randomChar() : t[i]);
    }
    return out.join("");
  };

  const toOriginalFrame = (t, upto) => {
    const out = [];
    for (let i = 0; i < t.length; i++) {
      const ch = t[i];
      if (ch === " ") {
        out.push(" ");
        continue;
      }
      out.push(i <= upto ? t[i] : randomChar());
    }
    return out.join("");
  };

  const clearAll = () => {
    if (timers.current.fwd) clearInterval(timers.current.fwd);
    if (timers.current.back) clearInterval(timers.current.back);
    if (timers.current.hold) clearTimeout(timers.current.hold);
    timers.current = { fwd: null, back: null, hold: null };
  };

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  useEffect(() => {
    if (disabled) return;
    const rm = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (rm) return; // respect reduced motion

    clearAll();

    if (!hover) {
      setDisplay(text);
      return;
    }

    // Phase 1: sweep → binary
    let i = -1;
    timers.current.fwd = setInterval(() => {
      i++;
      setDisplay(toBinaryFrame(text, i));
      if (i >= text.length - 1) {
        clearInterval(timers.current.fwd);
        timers.current.fwd = null;

        // Hold at full-binary briefly
        timers.current.hold = setTimeout(() => {
          // Phase 2: sweep → original
          let j = -1;
          timers.current.back = setInterval(() => {
            j++;
            setDisplay(toOriginalFrame(text, j));
            if (j >= text.length - 1) {
              clearInterval(timers.current.back);
              timers.current.back = null;
              setDisplay(text);
            }
          }, stepMs);
        }, holdMs);
      }
    }, stepMs);

    return clearAll;
  }, [hover, text, stepMs, holdMs, disabled]);

  return (
    <span
      className={`font-mono ${className}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {display}
    </span>
  );
};
