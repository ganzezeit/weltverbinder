import React from "react";
import GlossaryText from "./GlossaryTooltip";

export default function MissionModal({ selM, mType, dCol, dBg, done, pgDone, onClose, onComplete }) {
  if (!selM) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.75)",
        backdropFilter: "blur(12px)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        animation: "fadeIn .15s",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "linear-gradient(135deg,#13162E,#1C2045)",
          borderRadius: 28,
          padding: "32px 36px",
          maxWidth: 580,
          width: "100%",
          border: `3px solid ${dCol}33`,
          animation: "popIn .3s",
          maxHeight: "85vh",
          overflowY: "auto",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            background: "rgba(255,255,255,.1)",
            border: "none",
            borderRadius: 12,
            width: 36,
            height: 36,
            color: "white",
            fontSize: 16,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ✕
        </button>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            background: `${dCol}22`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            marginBottom: 12,
          }}
        >
          {selM.icon}
        </div>
        <h2
          style={{
            fontSize: 26,
            margin: "0 0 6px",
            fontFamily: "'Lilita One'",
            color: "white",
          }}
        >
          {selM.title || selM.name}
        </h2>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
          {mType === "key" && (
            <span
              style={{
                background: "rgba(255,209,102,.2)",
                color: "#FFD166",
                padding: "4px 12px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: "'Baloo 2'",
              }}
            >
              🔑 {selM.keys}
            </span>
          )}
          {selM.gold > 0 && (
            <span
              style={{
                background: "rgba(0,245,212,.12)",
                color: "#00F5D4",
                padding: "4px 12px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: "'Baloo 2'",
              }}
            >
              🪙 {selM.gold}
            </span>
          )}
          {selM.dur && (
            <span
              style={{
                background: "rgba(255,255,255,.08)",
                color: "rgba(255,255,255,.6)",
                padding: "4px 12px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              ⏱ {selM.dur}
            </span>
          )}
          {selM.nrg && (
            <span
              style={{
                background: "rgba(255,107,53,.12)",
                color: "#FF8F65",
                padding: "4px 12px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              ⚡ -{selM.nrg}
            </span>
          )}
          <span
            style={{
              background:
                selM.mode === "whole"
                  ? "rgba(241,91,181,.12)"
                  : "rgba(155,93,229,.12)",
              color: selM.mode === "whole" ? "#F15BB5" : "#B983FF",
              padding: "4px 12px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {selM.mode === "whole" ? "👥 Ganze Klasse" : "👥 Gruppen"}
          </span>
          {selM.split && (
            <span
              style={{
                background: "rgba(0,245,212,.1)",
                color: "#00F5D4",
                padding: "4px 12px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              ✂️ Teilbar
            </span>
          )}
        </div>
        <div
          style={{
            background: "rgba(0,0,0,.25)",
            borderRadius: 18,
            padding: 24,
            marginBottom: 18,
          }}
        >
          <div
            style={{
              fontSize: 16,
              lineHeight: 1.8,
              color: "rgba(255,255,255,.85)",
              whiteSpace: "pre-line",
              fontWeight: 500,
            }}
          >
            <GlossaryText text={selM.inst || selM.tasks} />
          </div>
        </div>
        {selM.embed?.type === "link" && selM.embed.url && (
          <a
            href={selM.embed.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mc"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              width: "100%",
              background: dBg,
              color: "white",
              textDecoration: "none",
              padding: "20px 28px",
              borderRadius: 20,
              fontSize: 22,
              fontWeight: 800,
              textAlign: "center",
              fontFamily: "'Baloo 2'",
              marginBottom: 14,
              boxShadow: `0 6px 25px ${dCol}50`,
              border: `3px solid ${dCol}44`,
              animation: "glow 3s infinite",
            }}
          >
            <span style={{ fontSize: 28 }}>🔗</span>
            {selM.embed.label}
          </a>
        )}
        {selM.embed?.type === "pdf" && (
          <a
            href={selM.embed.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="mc"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              width: "100%",
              background: "linear-gradient(135deg,rgba(155,93,229,.25),rgba(155,93,229,.1))",
              color: "white",
              textDecoration: "none",
              padding: "20px 28px",
              borderRadius: 20,
              fontSize: 22,
              fontWeight: 800,
              textAlign: "center",
              fontFamily: "'Baloo 2'",
              marginBottom: 14,
              boxShadow: "0 6px 25px rgba(155,93,229,.3)",
              border: "3px solid rgba(155,93,229,.3)",
            }}
          >
            <span style={{ fontSize: 28 }}>📄</span>
            {selM.embed.label}
          </a>
        )}
        {selM.embed?.type === "video" && (
          <div
            style={{
              background: "#000",
              borderRadius: 20,
              aspectRatio: "16/9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 14,
              border: "3px solid rgba(255,255,255,.1)",
            }}
          >
            <span style={{ fontSize: 52 }}>▶️</span>
          </div>
        )}
        {!done.has(selM.id) && !pgDone.has(selM.id) ? (
          <button
            onClick={() => onComplete(selM, mType)}
            style={{
              width: "100%",
              background:
                mType === "key"
                  ? "linear-gradient(135deg,#FFD166,#FF6B35)"
                  : "linear-gradient(135deg,#00B4D8,#00F5D4)",
              color: "#0B0D1A",
              border: "none",
              padding: "16px 22px",
              borderRadius: 18,
              fontSize: 20,
              fontWeight: 800,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
            }}
          >
            {mType === "key"
              ? `🔑 Abschließen! (+${selM.keys} Schlüssel)`
              : `🪙 Abschließen! (+${selM.gold || 0} Gold)`}
          </button>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: 14,
              fontSize: 18,
              color: "#00F5D4",
              fontFamily: "'Baloo 2'",
              fontWeight: 700,
            }}
          >
            ✅ Bereits abgeschlossen!
          </div>
        )}
      </div>
    </div>
  );
}
