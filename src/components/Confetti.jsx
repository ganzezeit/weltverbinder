import React, { useState, useEffect } from "react";
import { theme } from "../styles/theme";

export default function Confetti({ on }) {
  const [p, setP] = useState([]);

  useEffect(() => {
    if (!on) return;
    const c = theme.confettiColors;
    setP(
      Array.from({ length: 70 }, (_, i) => ({
        i,
        x: 20 + Math.random() * 60,
        c: c[i % 6],
        d: Math.random() * 0.5,
        dur: 1.5 + Math.random() * 2,
        s: 6 + Math.random() * 12,
        br: Math.random() > 0.5 ? "50%" : "2px",
      }))
    );
    const t = setTimeout(() => setP([]), 4000);
    return () => clearTimeout(t);
  }, [on]);

  if (!p.length) return null;

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 10000 }}>
      {p.map((x) => (
        <div
          key={x.i}
          style={{
            position: "absolute",
            left: x.x + "%",
            top: -30,
            width: x.s,
            height: x.s,
            background: x.c,
            borderRadius: x.br,
            animation: `confDrop ${x.dur}s ease-in ${x.d}s forwards`,
          }}
        />
      ))}
    </div>
  );
}
