import React from "react";
import { DAYS } from "../data/days";
import EnergyBar from "./EnergyBar";

export default function TeacherPanel({
  aDay, energy, maxNrg, gold, spent, tKeys, done, unlocked,
  onAddEnergy, onAddGold, onResetDay, onGoSplash, onClose,
}) {
  const d = DAYS[aDay];
  const av = gold - spent;
  const doneCount = d.key.filter((m) => done.has(m.id)).length;
  const starCount = (d.star || []).filter((m) => done.has(m.id)).length;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.85)",
        backdropFilter: "blur(12px)",
        zIndex: 400,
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
          background: "linear-gradient(135deg,#1A0A0A,#2A1020)",
          borderRadius: 28,
          padding: "28px 32px",
          maxWidth: 480,
          width: "100%",
          border: "3px solid rgba(255,68,68,.25)",
          animation: "popIn .3s",
          maxHeight: "85vh",
          overflowY: "auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 14, color: "#FF4444", fontWeight: 700, letterSpacing: 3, fontFamily: "'Baloo 2'" }}>
            LEHRKRAFT-PANEL
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,.3)", marginTop: 4 }}>
            Nur sichtbar nach Triple-Click / Long-Press auf 🌍
          </div>
        </div>

        {/* STATE INFO */}
        <div
          style={{
            background: "rgba(255,255,255,.04)",
            borderRadius: 18,
            padding: "16px 20px",
            marginBottom: 16,
            border: "2px solid rgba(255,255,255,.08)",
          }}
        >
          <div style={{ fontSize: 13, color: "rgba(255,255,255,.4)", marginBottom: 10, fontWeight: 700 }}>
            AKTUELLER STATUS
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,.7)" }}>
              Tag: <span style={{ color: "white", fontWeight: 700 }}>{d.name} ({aDay + 1}/5)</span>
            </div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,.7)" }}>
              Gold: <span style={{ color: "#FFD166", fontWeight: 700 }}>{av} ({gold} total)</span>
            </div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,.7)" }}>
              Pflicht: <span style={{ color: "white", fontWeight: 700 }}>{doneCount}/{d.key.length}</span>
            </div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,.7)" }}>
              Wahl: <span style={{ color: "white", fontWeight: 700 }}>{starCount}/{(d.star || []).length}</span>
            </div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,.7)" }}>
              Schlüssel: <span style={{ color: "#FFD166", fontWeight: 700 }}>{tKeys}</span>
            </div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,.7)" }}>
              Freigeschaltet: <span style={{ color: "white", fontWeight: 700 }}>{unlocked.length}/5</span>
            </div>
          </div>
          <div style={{ marginTop: 10 }}>
            <EnergyBar energy={energy} max={maxNrg} />
          </div>
        </div>

        {/* ACTIONS */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <button
            onClick={onAddEnergy}
            style={{
              background: "linear-gradient(135deg,rgba(0,245,212,.15),rgba(0,180,216,.1))",
              border: "2px solid rgba(0,245,212,.25)",
              borderRadius: 14,
              padding: "14px 20px",
              color: "#00F5D4",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              textAlign: "left",
            }}
          >
            ⚡ +20 Energie geben
          </button>
          <button
            onClick={onAddGold}
            style={{
              background: "linear-gradient(135deg,rgba(255,209,102,.15),rgba(255,107,53,.1))",
              border: "2px solid rgba(255,209,102,.25)",
              borderRadius: 14,
              padding: "14px 20px",
              color: "#FFD166",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              textAlign: "left",
            }}
          >
            🪙 +10 Gold geben
          </button>
          <button
            onClick={() => { onResetDay(); onClose(); }}
            style={{
              background: "linear-gradient(135deg,rgba(255,68,68,.12),rgba(255,68,68,.06))",
              border: "2px solid rgba(255,68,68,.2)",
              borderRadius: 14,
              padding: "14px 20px",
              color: "#FF6B6B",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              textAlign: "left",
            }}
          >
            🔄 Tag zurücksetzen (Missionen dieses Tages)
          </button>
          <button
            onClick={() => { onGoSplash(); onClose(); }}
            style={{
              background: "rgba(255,255,255,.06)",
              border: "2px solid rgba(255,255,255,.1)",
              borderRadius: 14,
              padding: "14px 20px",
              color: "rgba(255,255,255,.6)",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              textAlign: "left",
            }}
          >
            ← Zurück zum Startbildschirm
          </button>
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
            color: "rgba(255,255,255,.4)",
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
