import React from "react";

export default function EnergyBar({ energy, max }) {
  const pct = Math.max(0, Math.min(100, (energy / max) * 100));
  const col = pct > 60 ? "#00F5D4" : pct > 40 ? "#FFD166" : "#FF4444";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        background: "rgba(0,0,0,.3)",
        borderRadius: 12,
        padding: "4px 10px",
        border: "2px solid rgba(255,255,255,.1)",
      }}
    >
      <span style={{ fontSize: 18, animation: pct < 40 ? "energyWarn .8s infinite" : "none" }}>
        ⚡
      </span>
      <div
        style={{
          width: 90,
          height: 12,
          background: "rgba(0,0,0,.4)",
          borderRadius: 8,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,.1)",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: 8,
            background: `linear-gradient(90deg,${col},${col}88)`,
            width: pct + "%",
            transition: "all .8s ease",
            boxShadow: pct < 40 ? "0 0 10px #FF4444" : "none",
          }}
        />
      </div>
      <span
        style={{
          fontSize: 12,
          color: "white",
          fontWeight: 700,
          fontFamily: "'Baloo 2'",
          minWidth: 32,
        }}
      >
        {Math.round(pct)}%
      </span>
    </div>
  );
}
