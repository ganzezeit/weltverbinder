import React, { useState, useRef, useCallback } from "react";
import { SND } from "../utils/audio";
import { DAYS } from "../data/days";
import { BONUS_DATA } from "../data/bonus";
import Confetti from "./Confetti";
import GoldPop from "./GoldPop";
import EnergyBar from "./EnergyBar";
import Counter from "./Counter";
import MissionCard from "./MissionCard";
import MissionModal from "./MissionModal";
import ShopModal from "./ShopModal";
import BonusModal from "./BonusModal";
import TeacherPanel from "./TeacherPanel";

export default function Dashboard({
  aDay, setADay,
  unlocked,
  done, pgDone,
  tKeys, gold, spent, energy, maxNrg,
  conf, gPop,
  selM, setSelM, mType, setMType,
  showB, setShowB, bi, setBi, bSel, setBSel, bSh, setBSh, bUsed, setBUsed,
  shop, setShop, bought,
  qDone, setQMode,
  music, setMusic,
  pop,
  setGold, setGPop,
  onCompM, onCompPG, onBuyItem,
  onGoSplash,
  isKeyLocked, isStarLocked,
  doneKeyCount, doneStarCount, bonusUnlocked,
  setEnergizerMode,
  setEnergy, setDone,
}) {
  const d = DAYS[aDay];
  const rk = d.key.reduce((s, m) => s + (m.keys || 0), 0);
  const ek = d.key.reduce((s, m) => (done.has(m.id) ? s + (m.keys || 0) : s), 0);
  const dk = ek >= rk;
  const av = gold - spent;
  const bonus = BONUS_DATA[d.id] || [];

  // Teacher panel state
  const [teacherPanel, setTeacherPanel] = useState(false);
  const clickCount = useRef(0);
  const clickTimer = useRef(null);
  const longPressTimer = useRef(null);

  const handleGlobeClick = useCallback(() => {
    clickCount.current += 1;
    if (clickCount.current === 3) {
      clickCount.current = 0;
      clearTimeout(clickTimer.current);
      setTeacherPanel(true);
      return;
    }
    clearTimeout(clickTimer.current);
    clickTimer.current = setTimeout(() => {
      if (clickCount.current < 3) {
        onGoSplash();
      }
      clickCount.current = 0;
    }, 400);
  }, [onGoSplash]);

  const handleGlobePressStart = useCallback(() => {
    longPressTimer.current = setTimeout(() => {
      setTeacherPanel(true);
      clickCount.current = 0;
    }, 3000);
  }, []);

  const handleGlobePressEnd = useCallback(() => {
    clearTimeout(longPressTimer.current);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg,#0B0D1A,#111428)",
        fontFamily: "'Fredoka'",
        color: "white",
      }}
    >
      <Confetti on={conf} />
      <GoldPop show={gPop} />

      {/* TOP BAR */}
      <div
        style={{
          background: "linear-gradient(180deg,rgba(11,13,26,.98),rgba(11,13,26,.92))",
          backdropFilter: "blur(16px)",
          borderBottom: "2px solid rgba(255,255,255,.08)",
          padding: "10px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#FFD166,#FF6B35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              cursor: "pointer",
              userSelect: "none",
            }}
            onClick={handleGlobeClick}
            onPointerDown={handleGlobePressStart}
            onPointerUp={handleGlobePressEnd}
            onPointerLeave={handleGlobePressEnd}
          >
            🌍
          </div>
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "white",
                fontFamily: "'Lilita One'",
              }}
            >
              MISSION: WELTVERBINDER
            </div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,.35)" }}>
              Anderson-Grundschule
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <EnergyBar energy={energy} max={maxNrg} />
          <div
            style={{
              background: "rgba(255,255,255,.08)",
              borderRadius: 12,
              padding: "5px 12px",
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <span style={{ fontSize: 16 }}>🔑</span>
            <Counter value={tKeys} size={18} color="#FFD166" />
          </div>
          <div
            onClick={() => {
              SND.pop();
              setShop(!shop);
            }}
            style={{
              background:
                "linear-gradient(135deg,rgba(255,209,102,.15),rgba(255,107,53,.1))",
              borderRadius: 12,
              padding: "5px 12px",
              display: "flex",
              alignItems: "center",
              gap: 5,
              border: "2px solid rgba(255,209,102,.2)",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 16 }}>🪙</span>
            <Counter value={av} size={18} color="#FFD166" />
          </div>
          <button
            onClick={() => {
              if (!bonusUnlocked) {
                SND.warn();
                return;
              }
              SND.pop();
              setShowB(true);
              setBi(0);
              setBSel(null);
              setBSh(false);
            }}
            style={{
              background: bonusUnlocked
                ? "linear-gradient(135deg,#9B5DE5,#F15BB5)"
                : "rgba(255,255,255,.05)",
              border: bonusUnlocked
                ? "2px solid rgba(255,255,255,.15)"
                : "2px solid rgba(255,255,255,.06)",
              borderRadius: 12,
              padding: "6px 14px",
              cursor: bonusUnlocked ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              gap: 5,
              color: bonusUnlocked ? "white" : "rgba(255,255,255,.25)",
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "'Baloo 2'",
              opacity: bonusUnlocked ? 1 : 0.4,
            }}
          >
            <span style={{ fontSize: 16 }}>{bonusUnlocked ? "\uD83C\uDF81" : "\uD83D\uDD12"}</span>
            Bonus
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <button
              onClick={() => {
                const p = SND.toggleMusic();
                setMusic(p);
              }}
              style={{
                background: music
                  ? "linear-gradient(135deg,#00F5D4,#00B4D8)"
                  : "rgba(255,255,255,.08)",
                border:
                  "2px solid " +
                  (music ? "rgba(0,245,212,.3)" : "rgba(255,255,255,.1)"),
                borderRadius: 12,
                padding: "6px 12px",
                cursor: "pointer",
                color: music ? "#0B0D1A" : "rgba(255,255,255,.4)",
                fontSize: 13,
                fontWeight: 700,
                fontFamily: "'Baloo 2'",
              }}
            >
              {music ? "\uD83C\uDFB5" : "\uD83D\uDD07"}
            </button>
            {music && (
              <input
                type="range"
                min={0}
                max={100}
                defaultValue={SND.getBGMVolume()}
                onChange={(e) => SND.setBGMVolume(Number(e.target.value))}
                style={{
                  width: 64,
                  height: 4,
                  accentColor: "#00F5D4",
                  cursor: "pointer",
                  opacity: 0.8,
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* DAY TABS */}
      <div style={{ display: "flex", gap: 5, padding: "14px 20px 0", overflowX: "auto" }}>
        {DAYS.map((x, i) => {
          const act = i === aDay;
          const lck = !unlocked.includes(i);
          const ak = x.key.every((m) => done.has(m.id));
          return (
            <button
              key={x.id}
              onClick={() => {
                if (!lck) {
                  SND.nav();
                  setADay(i);
                }
              }}
              disabled={lck}
              style={{
                background: act
                  ? x.bg
                  : lck
                  ? "rgba(255,255,255,.03)"
                  : "rgba(255,255,255,.06)",
                border: act
                  ? "3px solid rgba(255,255,255,.25)"
                  : "3px solid transparent",
                borderRadius: 16,
                padding: "8px 18px",
                cursor: lck ? "not-allowed" : "pointer",
                opacity: lck ? 0.3 : 1,
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "white",
                fontFamily: "'Fredoka'",
                whiteSpace: "nowrap",
                boxShadow: act ? `0 4px 18px ${x.col}40` : "none",
              }}
            >
              <span style={{ fontSize: 22 }}>
                {lck ? "\uD83D\uDD12" : ak ? "\u2705" : x.emoji}
              </span>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "'Lilita One'" }}>
                  {x.name}
                </div>
                <div style={{ fontSize: 10, opacity: 0.6 }}>{x.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* CONTENT */}
      <div style={{ padding: "16px 20px", maxWidth: 1300, margin: "0 auto" }} key={aDay}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 8,
            animation: "slideUp .35s",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background: d.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              boxShadow: `0 4px 20px ${d.col}35`,
            }}
          >
            {d.emoji}
          </div>
          <div>
            <h2 style={{ fontSize: 28, margin: 0, fontFamily: "'Lilita One'", color: "white" }}>
              {d.name}: {d.sub}
            </h2>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,.45)", marginTop: 2 }}>
              🔑 {ek}/{rk} Schlüssel
              {dk && aDay < 4 ? " · ✅ Nächster Tag freigeschaltet!" : ""}
            </div>
          </div>
        </div>
        <div
          style={{
            background: "rgba(255,255,255,.08)",
            borderRadius: 8,
            height: 10,
            marginBottom: 22,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              borderRadius: 8,
              background: dk
                ? "linear-gradient(90deg,#00F5D4,#00D4AA)"
                : d.bg,
              width: `${rk > 0 ? (ek / rk) * 100 : 0}%`,
              transition: "width .7s",
            }}
          />
        </div>

        {/* QUIZ BUTTONS */}
        {d.openQuiz && !qDone.o && (
          <div
            onClick={() => {
              SND.click();
              setQMode("o");
            }}
            className="mc"
            style={{
              background: `linear-gradient(135deg,${d.col}18,${d.col}08)`,
              border: `3px solid ${d.col}33`,
              borderRadius: 22,
              padding: "18px 24px",
              marginBottom: 18,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 16,
              animation: "glow 2s infinite",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: `linear-gradient(135deg,${d.col}33,${d.col}18)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
                animation: "floatY 3s ease-in-out infinite",
              }}
            >
              🧠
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
                Einstiegs-Quiz
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>
                10 Fragen · Testet euer Wissen! · 🪙 Gold
              </div>
            </div>
            <div style={{ marginLeft: "auto", fontSize: 28, animation: "pulse 2s infinite" }}>
              ▶️
            </div>
          </div>
        )}
        {d.openQuiz && qDone.o && (
          <div
            style={{
              background: "rgba(0,245,212,.06)",
              border: "2px solid rgba(0,245,212,.15)",
              borderRadius: 14,
              padding: "10px 18px",
              marginBottom: 14,
              fontSize: 14,
              color: "#00F5D4",
              fontWeight: 600,
            }}
          >
            ✅ Einstiegs-Quiz erledigt!
          </div>
        )}
        {d.closeQuiz && !qDone.c && (
          <div
            onClick={() => {
              SND.click();
              setQMode("c");
            }}
            className="mc"
            style={{
              background:
                "linear-gradient(135deg,rgba(255,209,102,.12),rgba(241,91,181,.06))",
              border: "3px solid rgba(255,209,102,.25)",
              borderRadius: 22,
              padding: "18px 24px",
              marginBottom: 18,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 16,
              animation: "glow 2s infinite",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background:
                  "linear-gradient(135deg,rgba(255,209,102,.25),rgba(241,91,181,.15))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
                animation: "floatY 3s ease-in-out infinite",
              }}
            >
              🏆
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
                Final-Quiz
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>
                10 Fragen · Abschluss · 🪙 Gold
              </div>
            </div>
            <div style={{ marginLeft: "auto", fontSize: 28, animation: "pulse 2s infinite" }}>
              ▶️
            </div>
          </div>
        )}
        {d.closeQuiz && qDone.c && (
          <div
            style={{
              background: "rgba(0,245,212,.06)",
              border: "2px solid rgba(0,245,212,.15)",
              borderRadius: 14,
              padding: "10px 18px",
              marginBottom: 14,
              fontSize: 14,
              color: "#00F5D4",
              fontWeight: 600,
            }}
          >
            ✅ Final-Quiz erledigt!
          </div>
        )}

        {/* KEY MISSIONS */}
        <div style={{ marginBottom: 26 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                background:
                  "linear-gradient(135deg,rgba(255,209,102,.2),rgba(255,107,53,.15))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              🔑
            </div>
            <h3 style={{ fontSize: 18, margin: 0, fontFamily: "'Lilita One'", color: "white" }}>
              Pflicht-Missionen
            </h3>
            <span
              style={{
                fontSize: 11,
                background: "rgba(255,209,102,.15)",
                color: "#FFD166",
                padding: "3px 10px",
                borderRadius: 8,
                fontWeight: 700,
              }}
            >
              Muss gemacht werden
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
              gap: 12,
            }}
          >
            {d.key.map((m, i) => (
              <MissionCard
                key={m.id}
                m={m}
                type="key"
                dCol={d.col}
                isDone={done.has(m.id)}
                isLocked={isKeyLocked(m)}
                anim={pop === m.id}
                i={i}
                onClick={() => {
                  SND.click();
                  setSelM(m);
                  setMType("key");
                }}
              />
            ))}
          </div>
        </div>

        {/* STAR MISSIONS */}
        {d.star && d.star.length > 0 && (
          <div style={{ marginBottom: 26 }}>
            <div
              style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background:
                    "linear-gradient(135deg,rgba(0,180,216,.2),rgba(0,245,212,.1))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                }}
              >
                🪙
              </div>
              <h3
                style={{
                  fontSize: 18,
                  margin: 0,
                  fontFamily: "'Lilita One'",
                  color: "white",
                }}
              >
                Wahl-Missionen
              </h3>
              <span
                style={{
                  fontSize: 11,
                  background: "rgba(0,180,216,.15)",
                  color: "#00F5D4",
                  padding: "3px 10px",
                  borderRadius: 8,
                  fontWeight: 700,
                }}
              >
                Gold sammeln!
              </span>
              {doneKeyCount < 1 && (
                <span
                  style={{
                    fontSize: 11,
                    background: "rgba(255,255,255,.06)",
                    color: "rgba(255,255,255,.35)",
                    padding: "3px 10px",
                    borderRadius: 8,
                    fontWeight: 600,
                  }}
                >
                  🔒 Erste Pflicht-Mission nötig
                </span>
              )}
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
                gap: 12,
              }}
            >
              {d.star.map((m, i) => (
                <MissionCard
                  key={m.id}
                  m={m}
                  type="star"
                  dCol={d.col}
                  isDone={done.has(m.id)}
                  isLocked={isStarLocked(m)}
                  anim={pop === m.id}
                  i={i}
                  onClick={() => {
                    SND.click();
                    setSelM(m);
                    setMType("star");
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* PROJECT */}
        {d.project && (
          <div style={{ marginBottom: 26 }}>
            <div
              style={{
                background:
                  "linear-gradient(135deg,rgba(155,93,229,.1),rgba(241,91,181,.06))",
                border: "3px solid rgba(155,93,229,.2)",
                borderRadius: 24,
                padding: "20px 24px",
                marginBottom: 14,
                animation: "slideUp .4s",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: "linear-gradient(135deg,#9B5DE5,#F15BB5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                  }}
                >
                  🚀
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: 22,
                      margin: 0,
                      fontFamily: "'Lilita One'",
                      color: "white",
                    }}
                  >
                    {d.project.title}
                  </h3>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>
                    {d.project.sub}
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
                gap: 12,
              }}
            >
              {d.project.groups.map((g, i) => {
                const pd = pgDone.has(g.id);
                return (
                  <MissionCard
                    key={g.id}
                    m={{ ...g, title: g.name, dur: g.dur }}
                    type="project"
                    dCol={d.col}
                    isDone={pd}
                    isLocked={false}
                    anim={false}
                    i={i}
                    onClick={() =>
                      !pd &&
                      setSelM({
                        ...g,
                        title: g.name,
                        inst: g.tasks,
                        embed: { type: "none" },
                        mode: "groups",
                        dur: g.dur,
                        icon: g.icon,
                        desc: g.desc,
                      })
                    }
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* BONUS UNLOCK HINT */}
        {!bonusUnlocked && (
          <div
            style={{
              background: "rgba(155,93,229,.06)",
              border: "2px dashed rgba(155,93,229,.2)",
              borderRadius: 16,
              padding: "12px 18px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
            }}
          >
            <span style={{ fontSize: 20 }}>🔒</span>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,.4)" }}>
              Bonus-Quiz: Schließt mindestens 2 Pflicht-Missionen und 1 Wahl-Mission ab
              um es freizuschalten!
            </div>
          </div>
        )}

        {dk && (
          <div
            style={{
              background:
                "linear-gradient(135deg,rgba(0,245,212,.1),rgba(0,180,216,.06))",
              border: "3px solid rgba(0,245,212,.2)",
              borderRadius: 20,
              padding: "16px 22px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              animation: "popIn .5s",
              marginBottom: 16,
            }}
          >
            <span style={{ fontSize: 32, animation: "floatY 3s ease-in-out infinite" }}>
              🎉
            </span>
            <div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#00F5D4",
                  fontFamily: "'Lilita One'",
                }}
              >
                Alle Schlüssel gesammelt!
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>
                {aDay < 4
                  ? `${DAYS[aDay + 1].name} ist freigeschaltet!`
                  : "Projektwoche geschafft! \uD83C\uDFC6"}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MISSION MODAL */}
      {selM && (
        <MissionModal
          selM={selM}
          mType={mType}
          dCol={d.col}
          dBg={d.bg}
          done={done}
          pgDone={pgDone}
          onClose={() => setSelM(null)}
          onComplete={(m, t) => {
            if (m.tasks && !m.inst) {
              onCompPG(m.id, m.gold);
              setSelM(null);
            } else {
              onCompM(m, t);
            }
          }}
        />
      )}

      {/* SHOP */}
      {shop && (
        <ShopModal
          av={av}
          bought={bought}
          onBuy={onBuyItem}
          onClose={() => setShop(false)}
        />
      )}

      {/* BONUS CARDS */}
      {showB && (
        <BonusModal
          bonus={bonus}
          dayName={d.name}
          bi={bi}
          setBi={setBi}
          bSel={bSel}
          setBSel={setBSel}
          bSh={bSh}
          setBSh={setBSh}
          bUsed={bUsed}
          setBUsed={setBUsed}
          setGold={setGold}
          setGPop={setGPop}
          onClose={() => setShowB(false)}
        />
      )}

      {/* TEACHER PANEL */}
      {teacherPanel && (
        <TeacherPanel
          aDay={aDay}
          energy={energy}
          maxNrg={maxNrg}
          gold={gold}
          spent={spent}
          tKeys={tKeys}
          done={done}
          unlocked={unlocked}
          onAddEnergy={() => setEnergy((e) => Math.min(maxNrg, e + 20))}
          onAddGold={() => setGold((g) => g + 10)}
          onResetDay={() => {
            const ids = [...d.key.map((m) => m.id), ...(d.star || []).map((m) => m.id)];
            setDone((prev) => {
              const n = new Set(prev);
              ids.forEach((id) => n.delete(id));
              return n;
            });
          }}
          onGoSplash={onGoSplash}
          onClose={() => setTeacherPanel(false)}
        />
      )}
    </div>
  );
}
