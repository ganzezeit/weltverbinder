import React from "react";

export default function GoldPop({ show }) {
  if (!show) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        fontSize: 64,
        animation: "goldFloat 1.2s ease-out forwards",
        zIndex: 9999,
        pointerEvents: "none",
        filter: "drop-shadow(0 0 20px rgba(255,209,102,.6))",
      }}
    >
      🪙
    </div>
  );
}
