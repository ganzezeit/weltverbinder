import React, { useState } from "react";
import { SND } from "../utils/audio";
import GlossaryText from "./GlossaryTooltip";

export default function Quiz({ quiz, dayCol, onDone }) {
  const [qi, setQi] = useState(0);
  const [sc, setSc] = useState(0);
  const [sel, setSel] = useState(null);
  const [sh, setSh] = useState(false);
  const [fin, setFin] = useState(false);
  const [str, setStr] = useState(0);

  const q = quiz.qs[qi];
  const tot = quiz.qs.length;
  const ge = Math.max(2, Math.floor(sc * 0.7));
  const lt = ["A", "B", "C", "D"];

  const pick = (i) => {
    if (sel !== null) return;
    setSel(i);
    setSh(true);
    if (i === q.c || q.c === -1) {
      setSc((s) => s + 1);
      setStr((s) => s + 1);
      SND.correct();
    } else {
      setStr(0);
      SND.wrong();
    }
    setTimeout(() => {
      if (qi < tot - 1) {
        setQi((j) => j + 1);
        setSel(null);
        setSh(false);
      } else {
        setFin(true);
        SND.fanfare();
      }
    }, 1500);
  };

  if (fin)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(180deg,#0B0D1A,#1A1040)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Fredoka'",
        }}
      >
        <div style={{ textAlign: "center", animation: "popIn .6s", maxWidth: 520, padding: 24 }}>
          <div
            style={{
              fontSize: 90,
              marginBottom: 16,
              animation: "floatY 3s ease-in-out infinite",
            }}
          >
            {sc >= 8 ? "\uD83C\uDFC6" : sc >= 5 ? "\u2B50" : "\uD83D\uDCAA"}
          </div>
          <h2 style={{ fontSize: 42, color: "white", fontFamily: "'Lilita One'" }}>
            Quiz geschafft!
          </h2>
          <div
            style={{
              fontSize: 64,
              fontFamily: "'Baloo 2'",
              color: "white",
              margin: "8px 0",
              fontWeight: 800,
            }}
          >
            {sc}
            <span style={{ fontSize: 28, color: "rgba(255,255,255,.4)" }}>/{tot}</span>
          </div>
          <div
            style={{
              background:
                "linear-gradient(135deg,rgba(255,209,102,.2),rgba(255,107,53,.15))",
              borderRadius: 20,
              padding: "16px 28px",
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 28,
              border: "2px solid rgba(255,209,102,.3)",
            }}
          >
            <span style={{ fontSize: 36 }}>🪙</span>
            <span
              style={{
                fontSize: 28,
                fontWeight: 800,
                color: "#FFD166",
                fontFamily: "'Baloo 2'",
              }}
            >
              +{ge} Gold!
            </span>
          </div>
          <br />
          <button
            onClick={() => {
              SND.click();
              onDone(ge);
            }}
            style={{
              background: "linear-gradient(135deg,#FFD166,#FF6B35)",
              color: "#0B0D1A",
              border: "none",
              padding: "18px 50px",
              fontSize: 24,
              fontWeight: 800,
              borderRadius: 22,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              boxShadow: "0 6px 25px rgba(255,107,53,.5)",
            }}
          >
            Weiter! →
          </button>
        </div>
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg,#0B0D1A,#151030)",
        fontFamily: "'Fredoka'",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: "14px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(0,0,0,.3)",
          borderBottom: "2px solid rgba(255,255,255,.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>🧠</span>
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "white",
                fontFamily: "'Lilita One'",
              }}
            >
              {quiz.title}
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>{quiz.sub}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {str >= 3 && (
            <div
              style={{
                background: "linear-gradient(135deg,#FF6B35,#F15BB5)",
                borderRadius: 12,
                padding: "5px 12px",
                color: "white",
                fontWeight: 800,
                fontSize: 14,
                fontFamily: "'Baloo 2'",
                animation: "cardPop .5s",
              }}
            >
              🔥 {str}x
            </div>
          )}
          <div
            style={{
              background: "rgba(255,255,255,.1)",
              borderRadius: 12,
              padding: "6px 14px",
              fontSize: 16,
              fontWeight: 700,
              color: "white",
              fontFamily: "'Baloo 2'",
            }}
          >
            {qi + 1}/{tot}
          </div>
          <div
            style={{
              background: "rgba(0,245,212,.15)",
              borderRadius: 12,
              padding: "6px 14px",
              fontSize: 16,
              fontWeight: 700,
              color: "#00F5D4",
              fontFamily: "'Baloo 2'",
            }}
          >
            ✔ {sc}
          </div>
        </div>
      </div>
      <div style={{ height: 6, background: "rgba(255,255,255,.08)" }}>
        <div
          style={{
            height: "100%",
            background: dayCol || "#FFD166",
            width: `${((qi + 1) / tot) * 100}%`,
            transition: "width .5s",
            borderRadius: 3,
          }}
        />
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <div style={{ maxWidth: 700, width: "100%", animation: "slideUp .35s" }} key={qi}>
          <div
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,.35)",
              marginBottom: 8,
              letterSpacing: 3,
              fontWeight: 600,
            }}
          >
            FRAGE {qi + 1}
          </div>
          <h2
            style={{
              fontSize: 32,
              marginBottom: 28,
              fontFamily: "'Lilita One'",
              color: "white",
            }}
          >
            <GlossaryText text={q.q} />
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {q.o.map((opt, idx) => {
              const isT = sel === idx;
              const isR = idx === q.c || q.c === -1;
              let bg = "rgba(255,255,255,.08)",
                bd = "rgba(255,255,255,.12)",
                cl = "white";
              if (sh && isT && isR) {
                bg = "rgba(0,245,212,.2)";
                bd = "#00F5D4";
                cl = "#00F5D4";
              } else if (sh && isT && !isR) {
                bg = "rgba(255,68,68,.2)";
                bd = "#FF4444";
                cl = "#FF4444";
              } else if (sh && isR) {
                bg = "rgba(0,245,212,.08)";
                bd = "rgba(0,245,212,.3)";
              }
              return (
                <button
                  key={idx}
                  onClick={() => pick(idx)}
                  disabled={sel !== null}
                  style={{
                    background: bg,
                    border: `3px solid ${bd}`,
                    borderRadius: 18,
                    padding: "16px 20px",
                    cursor: sel !== null ? "default" : "pointer",
                    textAlign: "left",
                    color: cl,
                    fontSize: 18,
                    fontWeight: 600,
                    fontFamily: "'Fredoka'",
                    transition: "all .2s",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: isT
                        ? sh
                          ? isR
                            ? "#00F5D4"
                            : "#FF4444"
                          : dayCol || "#FFD166"
                        : "rgba(255,255,255,.1)",
                      color: isT ? "#0B0D1A" : "rgba(255,255,255,.5)",
                      fontWeight: 800,
                      fontSize: 16,
                      flexShrink: 0,
                      fontFamily: "'Baloo 2'",
                    }}
                  >
                    {lt[idx]}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
          {sh && (
            <div
              style={{
                textAlign: "center",
                marginTop: 20,
                animation: "popIn .3s",
                fontFamily: "'Lilita One'",
              }}
            >
              <div style={{ fontSize: 30 }}>
                {sel === q.c || q.c === -1
                  ? q.fun
                    ? "\uD83C\uDF89 ALLE RICHTIG! \uD83C\uDF89"
                    : "\u2705 RICHTIG!"
                  : "\u274C Knapp daneben!"}
              </div>
              {sel !== q.c && q.c !== -1 && (
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 18,
                    color: "#00F5D4",
                    fontFamily: "'Fredoka'",
                    fontWeight: 600,
                  }}
                >
                  Richtige Antwort: <span style={{ fontWeight: 800 }}>{q.o[q.c]}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
