import React from "react";
import { SND } from "../utils/audio";

export default function SplashScreen({ loaded, onStart, onKennenlernen, onResume }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg,#0B0D1A,#15082E,#0B0D1A)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Lilita One'",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {[
        "\uD83C\uDF0D",
        "\uD83C\uDFAE",
        "\uD83D\uDCDC",
        "\u2728",
        "\uD83E\uDD1D",
        "\uD83C\uDFA8",
        "\uD83C\uDFC6",
        "\uD83D\uDD0D",
        "\uD83C\uDFB2",
        "\uD83D\uDCF9",
        "\u26A1",
        "\uD83C\uDFB5",
      ].map((e, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            fontSize: 20 + Math.random() * 30,
            left: `${3 + i * 8}%`,
            top: `${8 + Math.random() * 84}%`,
            animation: `floatY ${3 + Math.random() * 4}s ease-in-out infinite ${i * 0.4}s`,
            opacity: 0.06,
          }}
        >
          {e}
        </div>
      ))}
      <div
        style={{
          textAlign: "center",
          animation: "popIn .8s",
          position: "relative",
          zIndex: 2,
          padding: 24,
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            margin: "0 auto 24px",
            background: "linear-gradient(135deg,#FFD166,#FF6B35)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 72,
            boxShadow: "0 0 60px rgba(255,209,102,.3)",
            animation: "floatY 4s ease-in-out infinite",
            border: "4px solid rgba(255,255,255,.2)",
          }}
        >
          🌍
        </div>
        <div
          style={{
            fontSize: 14,
            letterSpacing: 6,
            color: "#FFD166",
            opacity: 0.6,
            marginBottom: 10,
            fontFamily: "'Fredoka'",
            fontWeight: 600,
          }}
        >
          ANDERSON-GRUNDSCHULE · KLASSE 5
        </div>
        <h1 style={{ fontSize: 52, color: "white", margin: 0, lineHeight: 1.1 }}>MISSION:</h1>
        <h1
          style={{
            fontSize: 64,
            margin: "0 0 12px",
            background: "linear-gradient(135deg,#FFD166,#FF6B35,#F15BB5,#9B5DE5)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1.1,
          }}
        >
          WELTVERBINDER
        </h1>
        <p
          style={{
            color: "rgba(255,255,255,.5)",
            fontSize: 18,
            marginBottom: 36,
            fontFamily: "'Fredoka'",
            maxWidth: 500,
          }}
        >
          Kinderrechte · Tansania · Game Design · 5 Tage Abenteuer
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <button
            onClick={() => {
              SND.init().then(() => {
                SND.click();
                onStart();
              });
            }}
            style={{
              background: "linear-gradient(135deg,#FFD166,#FF6B35)",
              color: "#0B0D1A",
              border: "none",
              padding: "20px 56px",
              fontSize: 28,
              fontWeight: 800,
              borderRadius: 26,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              boxShadow: "0 8px 35px rgba(255,107,53,.4)",
              animation: "glow 2s infinite",
              letterSpacing: 1,
            }}
          >
            Abenteuer starten! 🚀
          </button>
          <button
            onClick={() => {
              SND.init().then(() => {
                SND.click();
                onKennenlernen();
              });
            }}
            style={{
              background: "linear-gradient(135deg,#00B4D8,#00F5D4)",
              color: "#0B0D1A",
              border: "none",
              padding: "16px 44px",
              fontSize: 22,
              fontWeight: 800,
              borderRadius: 22,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              boxShadow: "0 6px 25px rgba(0,180,216,.4)",
            }}
          >
            👋 Kennenlernen
          </button>
          {loaded && (
            <button
              onClick={() => {
                SND.init().then(() => {
                  SND.click();
                  onResume();
                });
              }}
              style={{
                background: "none",
                border: "2px solid rgba(255,255,255,.15)",
                padding: "10px 30px",
                borderRadius: 14,
                color: "rgba(255,255,255,.5)",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'Fredoka'",
              }}
            >
              ↩ Weitermachen wo ihr aufgehört habt
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
