import React, { useEffect, useRef, useState } from "react";

const BinaryText = ({
  text,
  isHovered,
  stepMs = 30, // speed per step
  holdMs = 150, // pause at full-binary
  chars = ["0", "1"], // binary charset
}) => {
  const [display, setDisplay] = useState(text);
  const timers = useRef({ fwd: null, back: null, hold: null });

  // helpers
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
    setDisplay(text); // keep in sync if text changes
  }, [text]);

  useEffect(() => {
    clearAll();

    if (!isHovered) {
      // reset if not hovered
      setDisplay(text);
      return;
    }

    // phase 1: left-to-right -> binary
    let i = -1;
    timers.current.fwd = setInterval(() => {
      i++;
      setDisplay(toBinaryFrame(text, i));
      if (i >= text.length - 1) {
        clearInterval(timers.current.fwd);
        timers.current.fwd = null;

        // small hold at full-binary
        timers.current.hold = setTimeout(() => {
          // phase 2: left-to-right -> back to original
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
  }, [isHovered, text, stepMs, holdMs]);

  return <span className="font-mono">{display}</span>;
};

export default BinaryText;
