import React, { useState, useEffect, useRef } from "react";
import { SND } from "../utils/audio";
import { ENERGIZERS } from "../data/energizers";

export default function EnergizerScreen({ onDone }) {
  const [pk, setPk] = useState(null);
  const [run, setRun] = useState(false);
  const [tmr, setTmr] = useState(0);

  useEffect(() => {
    if (!run || tmr <= 0) return;
    const t = setTimeout(() => setTmr((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [run, tmr]);

  // Start/stop energizer music with the timer
  useEffect(() => {
    if (run) {
      SND.playEnergizerMusic();
    }
    return () => {
      SND.stopEnergizerMusic();
    };
  }, [run]);

  const r3 = useRef([...ENERGIZERS].sort(() => Math.random() - 0.5).slice(0, 3)).current;

  if (!pk)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(180deg,#0B0D1A,#1A0A2E)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Fredoka'",
          padding: 24,
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 620, animation: "popIn .5s" }}>
          <div
            style={{
              fontSize: 80,
              marginBottom: 16,
              animation: "floatY 3s ease-in-out infinite",
            }}
          >
            ⚡
          </div>
          <h2
            style={{
              fontSize: 38,
              fontFamily: "'Lilita One'",
              color: "white",
              marginBottom: 4,
            }}
          >
            ENERGIZER-ZEIT!
          </h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,.6)", marginBottom: 28 }}>
            Wählt eine Aktivität!
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {r3.map((e) => (
              <div
                key={e.id}
                className="mc"
                onClick={() => {
                  SND.click();
                  setPk(e);
                  setTmr(parseInt(e.dur) * 60 || 300);
                }}
                style={{
                  background:
                    "linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.03))",
                  border: "3px solid rgba(255,209,102,.2)",
                  borderRadius: 22,
                  padding: "18px 24px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    background:
                      "linear-gradient(135deg,rgba(255,209,102,.2),rgba(255,107,53,.15))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    flexShrink: 0,
                  }}
                >
                  {e.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: "white",
                      fontFamily: "'Lilita One'",
                    }}
                  >
                    {e.name}
                  </div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,.6)", marginTop: 2 }}>
                    {e.desc}
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,.35)", marginTop: 4 }}>
                    ⏱ {e.dur}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg,#0B0D1A,#1A0A2E)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Fredoka'",
        padding: 24,
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 520, animation: "popIn .4s" }}>
        <div
          style={{
            fontSize: 90,
            marginBottom: 20,
            animation: run
              ? "shake .4s ease-in-out infinite"
              : "floatY 3s ease-in-out infinite",
          }}
        >
          {pk.icon}
        </div>
        <h2
          style={{
            fontSize: 34,
            fontFamily: "'Lilita One'",
            color: "white",
            marginBottom: 10,
          }}
        >
          {pk.name}
        </h2>
        <p
          style={{
            fontSize: 18,
            color: "rgba(255,255,255,.7)",
            marginBottom: 28,
            lineHeight: 1.6,
          }}
        >
          {pk.desc}
        </p>
        {run ? (
          <div>
            <div
              style={{
                fontSize: 72,
                fontFamily: "'Baloo 2'",
                fontWeight: 800,
                color: tmr <= 10 ? "#FF4444" : "#00F5D4",
                marginBottom: 24,
                animation: tmr <= 10 ? "energyWarn .5s infinite" : "none",
              }}
            >
              {Math.floor(tmr / 60)}:{String(tmr % 60).padStart(2, "0")}
            </div>
            {run && (
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.3)", marginBottom: 12 }}>
                🎵 Musik läuft...
              </div>
            )}
            <button
              onClick={() => {
                SND.stopEnergizerMusic();
                SND.success();
                onDone();
              }}
              style={{
                background: "linear-gradient(135deg,#00F5D4,#00B4D8)",
                color: "#0B0D1A",
                border: "none",
                padding: "16px 40px",
                fontSize: 22,
                fontWeight: 800,
                borderRadius: 20,
                cursor: "pointer",
                fontFamily: "'Baloo 2'",
              }}
            >
              ⚡ Energie geladen! Weiter!
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              SND.click();
              setRun(true);
            }}
            style={{
              background: "linear-gradient(135deg,#FFD166,#FF6B35)",
              color: "#0B0D1A",
              border: "none",
              padding: "20px 52px",
              fontSize: 26,
              fontWeight: 800,
              borderRadius: 24,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              boxShadow: "0 6px 30px rgba(255,107,53,.5)",
              animation: "glow 2s infinite",
            }}
          >
            LOS GEHT'S! 🚀
          </button>
        )}
      </div>
    </div>
  );
}
