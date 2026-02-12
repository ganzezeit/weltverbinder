import React, { useState, useEffect, useRef } from "react";
import { SND } from "../utils/audio";
import { KENNENLERNEN_ACTIVITIES } from "../data/kennenlernen";

export default function KennenlernenScreen({ onDone }) {
  const [act, setAct] = useState(null);
  const [started, setStarted] = useState(false);
  const [tmr, setTmr] = useState(0);

  useEffect(() => {
    if (!started || tmr <= 0) return;
    const t = setTimeout(() => setTmr((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [started, tmr]);

  const r3 = useRef([...KENNENLERNEN_ACTIVITIES].sort(() => Math.random() - 0.5)).current;

  if (!act)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(180deg,#0B0D1A,#0A2040)",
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
            👋
          </div>
          <h2
            style={{
              fontSize: 38,
              fontFamily: "'Lilita One'",
              color: "white",
              marginBottom: 4,
            }}
          >
            KENNENLERNEN!
          </h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,.6)", marginBottom: 28 }}>
            Zuerst lernen wir uns kennen! Wählt eine Aktivität:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {r3.map((a) => (
              <div
                key={a.id}
                className="mc"
                onClick={() => {
                  SND.click();
                  setAct(a);
                  setTmr(300);
                }}
                style={{
                  background:
                    "linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.03))",
                  border: "3px solid rgba(0,180,216,.25)",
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
                      "linear-gradient(135deg,rgba(0,180,216,.2),rgba(0,245,212,.15))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    flexShrink: 0,
                  }}
                >
                  {a.icon}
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
                    {a.name}
                  </div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,.6)", marginTop: 2 }}>
                    {a.desc}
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
        background: "linear-gradient(180deg,#0B0D1A,#0A2040)",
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
            animation: started
              ? "pulse 1.5s ease-in-out infinite"
              : "floatY 3s ease-in-out infinite",
          }}
        >
          {act.icon}
        </div>
        <h2
          style={{
            fontSize: 34,
            fontFamily: "'Lilita One'",
            color: "white",
            marginBottom: 10,
          }}
        >
          {act.name}
        </h2>
        <p
          style={{
            fontSize: 18,
            color: "rgba(255,255,255,.7)",
            marginBottom: 16,
            lineHeight: 1.6,
          }}
        >
          {act.desc}
        </p>
        <div
          style={{
            background: "rgba(0,180,216,.1)",
            borderRadius: 16,
            padding: "12px 20px",
            marginBottom: 24,
            border: "2px solid rgba(0,180,216,.2)",
          }}
        >
          <p style={{ fontSize: 14, color: "#48CAE4", fontWeight: 600 }}>💡 {act.tip}</p>
        </div>
        {started ? (
          <div>
            <div
              style={{
                fontSize: 56,
                fontFamily: "'Baloo 2'",
                fontWeight: 800,
                color: "#00F5D4",
                marginBottom: 20,
              }}
            >
              {Math.floor(tmr / 60)}:{String(tmr % 60).padStart(2, "0")}
            </div>
            <button
              onClick={() => {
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
              ✅ Fertig! Weiter geht's!
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              SND.click();
              setStarted(true);
            }}
            style={{
              background: "linear-gradient(135deg,#00B4D8,#00F5D4)",
              color: "#0B0D1A",
              border: "none",
              padding: "20px 52px",
              fontSize: 26,
              fontWeight: 800,
              borderRadius: 24,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              boxShadow: "0 6px 30px rgba(0,180,216,.5)",
              animation: "glow 2s infinite",
            }}
          >
            LOS GEHT'S! 👋
          </button>
        )}
      </div>
    </div>
  );
}
