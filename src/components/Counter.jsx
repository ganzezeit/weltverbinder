import React, { useState, useEffect, useRef } from "react";

export default function Counter({ value, size = 24, color = "#FFF" }) {
  const [d, setD] = useState(0);
  const prev = useRef(0);

  useEffect(() => {
    const s = prev.current;
    const df = value - s;
    if (!df) {
      setD(value);
      return;
    }
    let f = 0;
    const go = () => {
      f++;
      setD(Math.round(s + (df * f) / 12));
      if (f < 12) requestAnimationFrame(go);
      else prev.current = value;
    };
    go();
  }, [value]);

  return (
    <span
      style={{
        fontSize: size,
        fontWeight: 800,
        color,
        fontFamily: "'Baloo 2',cursive",
        textShadow: "0 2px 8px rgba(0,0,0,.3)",
      }}
    >
      {d}
    </span>
  );
}
