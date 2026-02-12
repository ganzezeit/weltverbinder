import React from "react";
import { SND } from "../utils/audio";

export default function BonusModal({
  bonus,
  dayName,
  bi,
  setBi,
  bSel,
  setBSel,
  bSh,
  setBSh,
  bUsed,
  setBUsed,
  setGold,
  setGPop,
  onClose,
}) {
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
          background: "linear-gradient(135deg,#1A1040,#251560)",
          borderRadius: 28,
          padding: "32px 36px",
          maxWidth: 520,
          width: "100%",
          border: "3px solid rgba(155,93,229,.25)",
          animation: "popIn .3s",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: "#B983FF",
            fontWeight: 700,
            letterSpacing: 3,
            fontFamily: "'Baloo 2'",
          }}
        >
          BONUS-QUIZ · {dayName}
        </div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,.4)", marginBottom: 20 }}>
          {bonus.length > 0 ? `${bi + 1} / ${bonus.length}` : "Keine Karten"}
        </div>
        {bonus[bi] && (
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                background:
                  "linear-gradient(135deg,rgba(155,93,229,.12),rgba(155,93,229,.06))",
                borderRadius: 22,
                padding: "28px 24px",
                border: "3px solid rgba(155,93,229,.25)",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: "white",
                  lineHeight: 1.5,
                  marginBottom: 20,
                }}
              >
                {bonus[bi].q}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {bonus[bi].o.map((opt, oi) => {
                  const used = bUsed.has(bonus[bi].id);
                  const isSel = bSel === oi;
                  const isCorr = oi === bonus[bi].c;
                  let bg = "rgba(255,255,255,.06)",
                    bd = "rgba(255,255,255,.1)",
                    cl = "white";
                  if (bSh && isSel && isCorr) {
                    bg = "rgba(0,245,212,.2)";
                    bd = "#00F5D4";
                    cl = "#00F5D4";
                  } else if (bSh && isSel && !isCorr) {
                    bg = "rgba(255,68,68,.2)";
                    bd = "#FF4444";
                    cl = "#FF4444";
                  } else if (bSh && isCorr) {
                    bg = "rgba(0,245,212,.08)";
                    bd = "rgba(0,245,212,.3)";
                  }
                  return (
                    <button
                      key={oi}
                      disabled={used || bSh}
                      onClick={() => {
                        setBSel(oi);
                        setBSh(true);
                        if (oi === bonus[bi].c) {
                          SND.correct();
                          setTimeout(() => {
                            setGold((g) => g + bonus[bi].g);
                            setBUsed((u) => {
                              const n = new Set(u);
                              n.add(bonus[bi].id);
                              return n;
                            });
                            setGPop(true);
                            SND.coin();
                            setTimeout(() => setGPop(false), 1200);
                          }, 800);
                        } else {
                          SND.wrong();
                          setTimeout(() => {
                            setBUsed((u) => {
                              const n = new Set(u);
                              n.add(bonus[bi].id);
                              return n;
                            });
                          }, 800);
                        }
                      }}
                      style={{
                        background: used ? "rgba(255,255,255,.03)" : bg,
                        border: `2px solid ${used ? "rgba(255,255,255,.05)" : bd}`,
                        borderRadius: 14,
                        padding: "12px 16px",
                        cursor: used || bSh ? "default" : "pointer",
                        color: used ? "rgba(255,255,255,.3)" : cl,
                        fontSize: 16,
                        fontWeight: 600,
                        fontFamily: "'Fredoka'",
                        textAlign: "left",
                        transition: "all .2s",
                        opacity: used ? 0.4 : 1,
                      }}
                    >
                      {used ? "\u2705 " : ""}
                      {opt}
                    </button>
                  );
                })}
              </div>
              {bSh && (
                <div
                  style={{
                    marginTop: 14,
                    animation: "popIn .3s",
                    fontSize: 20,
                    fontFamily: "'Lilita One'",
                  }}
                >
                  {bSel === bonus[bi].c ? (
                    <span style={{ color: "#00F5D4" }}>
                      ✅ Richtig! +{bonus[bi].g} 🪙
                    </span>
                  ) : (
                    <span style={{ color: "#FF4444" }}>
                      ❌ Falsch! Richtig: {bonus[bi].o[bonus[bi].c]}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <button
            disabled={bi === 0}
            onClick={() => {
              setBi((i) => i - 1);
              setBSel(null);
              setBSh(false);
            }}
            style={{
              background: bi === 0 ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.1)",
              border: "2px solid rgba(255,255,255,.08)",
              borderRadius: 12,
              padding: "10px 22px",
              color: bi === 0 ? "rgba(255,255,255,.15)" : "white",
              cursor: bi === 0 ? "not-allowed" : "pointer",
              fontSize: 14,
              fontWeight: 700,
              fontFamily: "'Baloo 2'",
            }}
          >
            ← Zurück
          </button>
          <button
            disabled={bi >= bonus.length - 1}
            onClick={() => {
              setBi((i) => i + 1);
              setBSel(null);
              setBSh(false);
            }}
            style={{
              background:
                bi >= bonus.length - 1
                  ? "rgba(255,255,255,.04)"
                  : "rgba(255,255,255,.1)",
              border: "2px solid rgba(255,255,255,.08)",
              borderRadius: 12,
              padding: "10px 22px",
              color: bi >= bonus.length - 1 ? "rgba(255,255,255,.15)" : "white",
              cursor: bi >= bonus.length - 1 ? "not-allowed" : "pointer",
              fontSize: 14,
              fontWeight: 700,
              fontFamily: "'Baloo 2'",
            }}
          >
            Weiter →
          </button>
        </div>
        <button
          onClick={onClose}
          style={{
            marginTop: 12,
            background: "none",
            border: "2px solid rgba(255,255,255,.1)",
            borderRadius: 10,
            padding: "8px 22px",
            color: "rgba(255,255,255,.4)",
            cursor: "pointer",
            fontSize: 13,
            fontFamily: "'Fredoka'",
          }}
        >
          Schließen
        </button>
      </div>
    </div>
  );
}
