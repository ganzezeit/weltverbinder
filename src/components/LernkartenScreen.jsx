import React, { useState } from "react";
import { SND } from "../utils/audio";
import { LERNKARTEN } from "../data/lernkarten";


export default function LernkartenScreen({ onDone }) {
  const [ci, setCi] = useState(0);
  const [fl, setFl] = useState(false);
  const tot = LERNKARTEN.length;
  const cd = LERNKARTEN[ci];

  const nxt = () => {
    if (ci < tot - 1) {
      setCi((i) => i + 1);
      setFl(false);
    } else onDone();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg,#0B0D1A,#0A1628)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Fredoka'",
        padding: 24,
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 600, width: "100%" }}>
        <h2 style={{ fontSize: 32, fontFamily: "'Lilita One'", color: "white", marginBottom: 4 }}>
          📚 Wichtige Wörter
        </h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,.4)", marginBottom: 4 }}>
          Begriffe die euch diese Woche begegnen werden!
        </p>
        <div style={{ fontSize: 16, color: "rgba(255,255,255,.4)", marginBottom: 24 }}>
          Karte {ci + 1} von {tot}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
          {LERNKARTEN.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === ci ? 32 : 10,
                height: 10,
                borderRadius: 6,
                background:
                  i < ci ? "#00F5D4" : i === ci ? cd.color : "rgba(255,255,255,.12)",
                transition: "all .3s",
              }}
            />
          ))}
        </div>
        <div
          onClick={() => {
            if (!fl) {
              setFl(true);
              SND.flip();
            }
          }}
          style={{
            background: fl
              ? "linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.05))"
              : `linear-gradient(135deg,${cd.color}22,${cd.color}08)`,
            border: `3px solid ${fl ? "rgba(255,255,255,.15)" : cd.color + "44"}`,
            borderRadius: 28,
            padding: "40px 32px",
            cursor: fl ? "default" : "pointer",
            minHeight: 220,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all .4s",
            marginBottom: 24,
            animation: "popIn .4s",
          }}
          key={ci}
        >
          {!fl ? (
            <div style={{ animation: "bounceIn .5s" }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>{cd.icon}</div>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: "white",
                  fontFamily: "'Lilita One'",
                  marginBottom: 8,
                }}
              >
                {cd.word}
              </div>
              <div
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,.4)",
                  animation: "pulse 2s infinite",
                }}
              >
                👆 Tippen!
              </div>
            </div>
          ) : (
            <div style={{ animation: "popIn .3s" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>{cd.icon}</div>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: cd.color,
                  fontFamily: "'Lilita One'",
                  marginBottom: 12,
                }}
              >
                {cd.word}
              </div>
              <div style={{ fontSize: 20, color: "white", lineHeight: 1.6, fontWeight: 500 }}>
                {cd.def}
              </div>
            </div>
          )}
        </div>
        {fl && (
          <button
            onClick={() => {
              SND.click();
              nxt();
            }}
            style={{
              background: `linear-gradient(135deg,${cd.color},${cd.color}CC)`,
              color: "white",
              border: "none",
              padding: "16px 44px",
              fontSize: 22,
              fontWeight: 800,
              borderRadius: 20,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              animation: "bounceIn .4s",
            }}
          >
            {ci < tot - 1 ? "Nächste Karte →" : "Fertig! Weiter! 🚀"}
          </button>
        )}
      </div>
    </div>
  );
}
