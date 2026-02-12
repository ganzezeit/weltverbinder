import React from "react";
import { SND } from "../utils/audio";
import { WEEK_OV } from "../data/weekOverview";
import { DAYS } from "../data/days";

export default function WeekOverviewScreen({ onDone }) {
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
      <div style={{ maxWidth: 700, width: "100%", animation: "slideUp .5s" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div
            style={{
              fontSize: 52,
              marginBottom: 8,
              animation: "floatY 3s ease-in-out infinite",
            }}
          >
            🗓️
          </div>
          <h2 style={{ fontSize: 34, fontFamily: "'Lilita One'", color: "white" }}>
            Eure Woche
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,.5)" }}>
            5 Tage voller Abenteuer!
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {WEEK_OV.map((w, i) => (
            <div
              key={i}
              style={{
                background: `linear-gradient(135deg,${DAYS[i].col}18,${DAYS[i].col}08)`,
                border: `2px solid ${DAYS[i].col}33`,
                borderRadius: 20,
                padding: "16px 22px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                animation: `slideRight .4s ease-out ${i * 0.1}s both`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: DAYS[i].bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  flexShrink: 0,
                }}
              >
                {w.emoji}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "white",
                    fontFamily: "'Lilita One'",
                  }}
                >
                  {w.day}: {w.title}
                </div>
                <div
                  style={{ fontSize: 13, color: "rgba(255,255,255,.55)", marginTop: 3 }}
                >
                  {w.items.join(" → ")}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 28 }}>
          <button
            onClick={() => {
              SND.click();
              onDone();
            }}
            style={{
              background: "linear-gradient(135deg,#FFD166,#FF6B35)",
              color: "#0B0D1A",
              border: "none",
              padding: "16px 48px",
              fontSize: 22,
              fontWeight: 800,
              borderRadius: 20,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              boxShadow: "0 6px 25px rgba(255,107,53,.4)",
            }}
          >
            Verstanden! Los geht's! 🚀
          </button>
        </div>
      </div>
    </div>
  );
}
