import React from "react";
import { SHOP } from "../data/shop";

export default function ShopModal({ av, bought, onBuy, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.8)",
        backdropFilter: "blur(12px)",
        zIndex: 300,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        animation: "fadeIn .12s",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "linear-gradient(135deg,#0F1535,#1A1050)",
          borderRadius: 28,
          padding: "28px 32px",
          maxWidth: 560,
          width: "100%",
          border: "3px solid rgba(255,209,102,.2)",
          animation: "popIn .3s",
          maxHeight: "85vh",
          overflowY: "auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <span style={{ fontSize: 48 }}>🪅</span>
          <h2 style={{ fontSize: 28, fontFamily: "'Lilita One'", color: "white", margin: "6px 0" }}>
            Belohnungs-Shop
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,.5)" }}>
            🪙{" "}
            <span style={{ color: "#FFD166", fontWeight: 700 }}>{av}</span> Gold verfügbar
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {SHOP.map((item) => {
            const can = av >= item.cost;
            const cnt = bought[item.id] || 0;
            return (
              <div
                key={item.id}
                onClick={() => can && onBuy(item)}
                className={can ? "mc" : ""}
                style={{
                  background: item.ult
                    ? "linear-gradient(135deg,rgba(255,209,102,.1),rgba(241,91,181,.06))"
                    : "rgba(255,255,255,.04)",
                  border: item.ult
                    ? "3px solid rgba(255,209,102,.25)"
                    : "3px solid rgba(255,255,255,.06)",
                  borderRadius: 18,
                  padding: "14px 18px",
                  cursor: can ? "pointer" : "default",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  opacity: can ? 1 : 0.3,
                  animation: item.ult ? "glow 3s infinite" : "none",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: item.ult
                      ? "rgba(255,209,102,.2)"
                      : "rgba(255,255,255,.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 26,
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: item.ult ? "#FFD166" : "white",
                      fontFamily: "'Lilita One'",
                    }}
                  >
                    {item.name}{" "}
                    {cnt > 0 && (
                      <span style={{ fontSize: 12, color: "#00F5D4" }}>×{cnt}</span>
                    )}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>{item.desc}</div>
                  {item.energy > 0 && (
                    <div style={{ fontSize: 12, color: "#00F5D4", fontWeight: 700, marginTop: 2 }}>
                      +{item.energy} ⚡ Energie
                    </div>
                  )}
                </div>
                <div
                  style={{
                    background: "rgba(255,209,102,.15)",
                    borderRadius: 12,
                    padding: "6px 14px",
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#FFD166",
                    fontFamily: "'Baloo 2'",
                    whiteSpace: "nowrap",
                  }}
                >
                  🪙 {item.cost}
                </div>
              </div>
            );
          })}
        </div>
        <button
          onClick={onClose}
          style={{
            marginTop: 14,
            width: "100%",
            background: "rgba(255,255,255,.06)",
            border: "2px solid rgba(255,255,255,.1)",
            borderRadius: 14,
            padding: "10px",
            color: "rgba(255,255,255,.5)",
            cursor: "pointer",
            fontSize: 14,
            fontFamily: "'Fredoka'",
            fontWeight: 600,
          }}
        >
          Schließen
        </button>
      </div>
    </div>
  );
}
