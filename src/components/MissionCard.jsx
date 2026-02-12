import React from "react";

export default function MissionCard({ m, type, dCol, isDone, isLocked, anim, i, onClick }) {
  const isP = type === "project";
  const isK = type === "key";

  return (
    <div
      className={isLocked ? "" : "mc"}
      onClick={() => !isLocked && onClick()}
      style={{
        background: isDone
          ? "linear-gradient(135deg,rgba(0,245,212,.08),rgba(0,180,216,.04))"
          : isLocked
          ? "rgba(255,255,255,.02)"
          : isP
          ? `linear-gradient(135deg,${m.color}12,${m.color}06)`
          : "linear-gradient(135deg,rgba(255,255,255,.07),rgba(255,255,255,.03))",
        borderRadius: 22,
        padding: "18px 20px",
        cursor: isLocked ? "not-allowed" : isDone ? "default" : "pointer",
        border: isDone
          ? "3px solid rgba(0,245,212,.25)"
          : isLocked
          ? "3px solid rgba(255,255,255,.05)"
          : anim
          ? `3px solid ${dCol}`
          : isP
          ? `3px solid ${m.color}33`
          : "3px solid rgba(255,255,255,.08)",
        position: "relative",
        overflow: "hidden",
        animation: anim ? "cardPop .5s" : `slideUp .35s ease-out ${i * 0.07}s both`,
        opacity: isLocked ? 0.35 : isDone ? 0.6 : 1,
        filter: isLocked ? "grayscale(.5)" : "none",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <div
          style={{
            fontSize: 10,
            background: "rgba(255,255,255,.08)",
            borderRadius: 8,
            padding: "3px 8px",
            color: "rgba(255,255,255,.5)",
            fontWeight: 600,
          }}
        >
          {m.mode === "whole" ? "👥 Klasse" : "👥 Gruppen"}
          {m.split ? " · ✂️" : ""}
        </div>
        <div
          style={{
            background: isK
              ? "linear-gradient(135deg,rgba(255,209,102,.2),rgba(255,107,53,.15))"
              : isP
              ? `${m.color}22`
              : "linear-gradient(135deg,rgba(0,180,216,.2),rgba(0,245,212,.1))",
            borderRadius: 10,
            padding: "3px 10px",
            fontSize: 12,
            fontWeight: 800,
            color: isK ? "#FFD166" : isP ? m.color : "#00F5D4",
            fontFamily: "'Baloo 2'",
          }}
        >
          {isK ? `🔑 ${m.keys}` : `🪙 ${m.gold || 0}`}
        </div>
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            background: isDone
              ? "rgba(0,245,212,.1)"
              : isP
              ? `${m.color}15`
              : "rgba(255,255,255,.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            flexShrink: 0,
          }}
        >
          {isLocked ? "🔒" : isDone ? "✅" : m.icon}
        </div>
        <div style={{ flex: 1 }}>
          <h4
            style={{
              fontSize: 16,
              fontWeight: 700,
              margin: "0 0 4px",
              fontFamily: "'Fredoka'",
              color: isDone ? "#00F5D4" : "white",
            }}
          >
            {m.title || m.name}
          </h4>
          <p
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,.5)",
              margin: 0,
              lineHeight: 1.4,
            }}
          >
            {m.desc}
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,.35)", fontWeight: 600 }}>
              ⏱ {m.dur}
            </span>
            {m.nrg && (
              <span style={{ fontSize: 11, color: "rgba(255,107,53,.6)", fontWeight: 600 }}>
                ⚡-{m.nrg}
              </span>
            )}
          </div>
        </div>
      </div>
      {isLocked && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,.15)",
            borderRadius: 20,
          }}
        />
      )}
      {isDone && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,.1)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "rgba(0,245,212,.15)",
              borderRadius: 14,
              padding: "8px 20px",
              color: "#00F5D4",
              fontWeight: 800,
              fontFamily: "'Baloo 2'",
              fontSize: 16,
            }}
          >
            ✅ Geschafft!
          </div>
        </div>
      )}
    </div>
  );
}
