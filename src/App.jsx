import React, { useState, useEffect, useCallback } from "react";
import { SND } from "./utils/audio";
import { saveState, loadState } from "./utils/persistence";
import { DAYS } from "./data/days";
import { BONUS_DATA } from "./data/bonus";
import { Q_OPEN, Q_CLOSE } from "./data/quizzes";
import SplashScreen from "./components/SplashScreen";
import KennenlernenScreen from "./components/KennenlernenScreen";
import EnergizerScreen from "./components/EnergizerScreen";
import LernkartenScreen from "./components/LernkartenScreen";
import WeekOverviewScreen from "./components/WeekOverviewScreen";
import Quiz from "./components/Quiz";
import EnergyBar from "./components/EnergyBar";
import Confetti from "./components/Confetti";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [phase, setPhase] = useState("splash");
  const [aDay, setADay] = useState(0);
  const [unlocked, setUnlocked] = useState([0]);
  const [done, setDone] = useState(new Set());
  const [tKeys, setTKeys] = useState(0);
  const [gold, setGold] = useState(0);
  const [spent, setSpent] = useState(0);
  const [energy, setEnergy] = useState(100);
  const maxNrg = 100;
  const [selM, setSelM] = useState(null);
  const [mType, setMType] = useState(null);
  const [conf, setConf] = useState(false);
  const [showB, setShowB] = useState(false);
  const [bi, setBi] = useState(0);
  const [bSel, setBSel] = useState(null);
  const [bSh, setBSh] = useState(false);
  const [bUsed, setBUsed] = useState(new Set());
  const [pop, setPop] = useState(null);
  const [gPop, setGPop] = useState(false);
  const [shop, setShop] = useState(false);
  const [bought, setBought] = useState({});
  const [qMode, setQMode] = useState(null);
  const [qDone, setQDone] = useState({ o: false, c: false });
  const [pgDone, setPgDone] = useState(new Set());
  const [energizerMode, setEnergizerMode] = useState(null);
  const [music, setMusic] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [forcedE, setForcedE] = useState(false);

  const d = DAYS[aDay];
  const rk = d.key.reduce((s, m) => s + (m.keys || 0), 0);
  const ek = d.key.reduce((s, m) => (done.has(m.id) ? s + (m.keys || 0) : s), 0);

  // Count completed key and star missions for current day
  const doneKeyCount = d.key.filter((m) => done.has(m.id)).length;
  const doneStarCount = (d.star || []).filter((s) => done.has(s.id)).length;
  // Bonus unlocks after 2 key missions + 1 star mission done
  const bonusUnlocked = doneKeyCount >= 2 && doneStarCount >= 1;

  // —— PERSISTENCE ——
  const doSave = useCallback(async () => {
    await saveState({
      aDay,
      unlocked,
      done: [...done],
      tKeys,
      gold,
      spent,
      energy,
      qDone,
      pgDone: [...pgDone],
      bUsed: [...bUsed],
      bought,
      phase: phase === "dashboard" ? "dashboard" : phase,
    });
  }, [aDay, unlocked, done, tKeys, gold, spent, energy, qDone, pgDone, bUsed, bought, phase]);

  useEffect(() => {
    if (loaded && phase === "dashboard") doSave();
  }, [
    done,
    gold,
    spent,
    energy,
    aDay,
    unlocked,
    qDone,
    pgDone,
    bUsed,
    bought,
    loaded,
    phase,
    doSave,
  ]);

  useEffect(() => {
    (async () => {
      const s = await loadState();
      if (s) {
        if (s.aDay !== undefined) setADay(s.aDay);
        if (s.unlocked) setUnlocked(s.unlocked);
        if (s.done) setDone(new Set(s.done));
        if (s.tKeys !== undefined) setTKeys(s.tKeys);
        if (s.gold !== undefined) setGold(s.gold);
        if (s.spent !== undefined) setSpent(s.spent);
        if (s.energy !== undefined) setEnergy(s.energy);
        if (s.qDone) setQDone(s.qDone);
        if (s.pgDone) setPgDone(new Set(s.pgDone));
        if (s.bUsed) setBUsed(new Set(s.bUsed));
        if (s.bought) setBought(s.bought);
        if (s.phase === "dashboard") setPhase("dashboard");
      }
      setLoaded(true);
    })();
  }, []);

  // —— FORCED ENERGIZER at <40% ——
  useEffect(() => {
    if (phase === "dashboard" && energy < 40 && energy > 0 && !forcedE && !energizerMode) {
      SND.warn();
      setForcedE(true);
    }
  }, [energy, phase, forcedE, energizerMode]);

  // —— LOCKING LOGIC ——
  const isKeyLocked = (m) => {
    if (m.requires && m.requires.length) {
      for (const r of m.requires) {
        if (!done.has(r)) return true;
      }
    }
    if (m.requiresWahl) {
      const sd = (d.star || []).filter((s) => done.has(s.id)).length;
      if (sd < m.requiresWahl) return true;
    }
    return false;
  };
  const isStarLocked = (m) => {
    const needed = m.unlockAfterKey || 1;
    return doneKeyCount < needed;
  };

  const compM = useCallback(
    (m, t) => {
      if (done.has(m.id)) return;
      setPop(m.id);
      SND.success();
      setTimeout(() => {
        const n = new Set(done);
        n.add(m.id);
        setDone(n);
        if (t === "key") setTKeys((k) => k + (m.keys || 0));
        const g = m.gold || 0;
        if (g > 0) {
          setGold((s) => s + g);
          setGPop(true);
          SND.coin();
          setTimeout(() => setGPop(false), 1200);
        }
        if (m.nrg) setEnergy((e) => Math.max(0, e - m.nrg));
        setPop(null);
        const nk = d.key.reduce((s, x) => (n.has(x.id) ? s + (x.keys || 0) : s), 0);
        if (nk >= rk && aDay < DAYS.length - 1 && !unlocked.includes(aDay + 1)) {
          setConf(true);
          SND.unlock();
          setTimeout(() => {
            setUnlocked((u) => [...u, aDay + 1]);
            setConf(false);
          }, 2500);
        }
      }, 400);
      setSelM(null);
    },
    [done, d, aDay, rk, unlocked]
  );

  const compPG = (id, g) => {
    if (pgDone.has(id)) return;
    setPgDone((p) => {
      const n = new Set(p);
      n.add(id);
      return n;
    });
    setGold((x) => x + g);
    setGPop(true);
    SND.success();
    SND.coin();
    setTimeout(() => setGPop(false), 1200);
  };

  const buyItem = (item) => {
    const av = gold - spent;
    if (av < item.cost) return;
    setSpent((s) => s + item.cost);
    setBought((b) => ({ ...b, [item.id]: (b[item.id] || 0) + 1 }));
    if (item.energy) setEnergy((e) => Math.min(maxNrg, e + item.energy));
    if (item.id === "sh1") setEnergizerMode("bought");
    SND.buy();
    setConf(true);
    setTimeout(() => setConf(false), 2000);
  };

  // —— ROUTING ——
  if (qMode === "o")
    return (
      <Quiz
        quiz={Q_OPEN}
        dayCol={d.col}
        onDone={(g) => {
          SND.coin();
          setGold((s) => s + g);
          setQDone((x) => ({ ...x, o: true }));
          setQMode(null);
        }}
      />
    );
  if (qMode === "c")
    return (
      <Quiz
        quiz={Q_CLOSE}
        dayCol="#FFD166"
        onDone={(g) => {
          SND.coin();
          SND.fanfare();
          setGold((s) => s + g);
          setQDone((x) => ({ ...x, c: true }));
          setQMode(null);
          setConf(true);
          setTimeout(() => setConf(false), 4000);
        }}
      />
    );
  if (energizerMode)
    return (
      <EnergizerScreen
        onDone={() => {
          setEnergy(Math.min(maxNrg, energy + 40));
          setEnergizerMode(null);
          setForcedE(false);
        }}
      />
    );

  // FORCED ENERGIZER OVERLAY
  if (forcedE && phase === "dashboard")
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(180deg,#0B0D1A,#2A0A1E)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Fredoka'",
          padding: 24,
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 520, animation: "popIn .5s" }}>
          <div
            style={{
              fontSize: 90,
              marginBottom: 16,
              animation: "shake .6s ease-in-out infinite",
            }}
          >
            ⚡
          </div>
          <h2
            style={{
              fontSize: 36,
              fontFamily: "'Lilita One'",
              color: "#FF4444",
              marginBottom: 8,
            }}
          >
            ENERGIE KRITISCH!
          </h2>
          <p style={{ fontSize: 20, color: "rgba(255,255,255,.7)", marginBottom: 6 }}>
            Eure Energie ist unter 40%!
          </p>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,.45)", marginBottom: 28 }}>
            Ihr MÜSST einen Energizer machen bevor es weitergeht!
          </p>
          <div
            style={{
              background: "rgba(255,68,68,.1)",
              borderRadius: 20,
              padding: "16px 24px",
              marginBottom: 24,
              border: "2px solid rgba(255,68,68,.2)",
            }}
          >
            <EnergyBar energy={energy} max={maxNrg} />
          </div>
          <button
            onClick={() => {
              SND.click();
              setEnergizerMode("forced");
            }}
            style={{
              background: "linear-gradient(135deg,#FF4444,#FF6B35)",
              color: "white",
              border: "none",
              padding: "18px 48px",
              fontSize: 24,
              fontWeight: 800,
              borderRadius: 22,
              cursor: "pointer",
              fontFamily: "'Baloo 2'",
              boxShadow: "0 6px 25px rgba(255,68,68,.5)",
              animation: "glow 2s infinite",
            }}
          >
            ⚡ Energizer starten!
          </button>
        </div>
      </div>
    );

  if (phase === "kennenlernen")
    return <KennenlernenScreen onDone={() => setPhase("energizer")} />;
  if (phase === "energizer")
    return (
      <EnergizerScreen
        onDone={() => {
          setEnergy(100);
          setPhase("lernkarten");
        }}
      />
    );
  if (phase === "lernkarten")
    return <LernkartenScreen onDone={() => setPhase("weekOverview")} />;
  if (phase === "weekOverview")
    return <WeekOverviewScreen onDone={() => setPhase("dashboard")} />;

  // —— SPLASH ——
  if (phase === "splash")
    return (
      <SplashScreen
        loaded={loaded}
        onStart={() => setPhase("kennenlernen")}
        onKennenlernen={() => setPhase("kennenlernen")}
        onResume={() => setPhase("dashboard")}
      />
    );

  // ═══════ DASHBOARD ═══════
  return (
    <Dashboard
      aDay={aDay}
      setADay={setADay}
      unlocked={unlocked}
      done={done}
      pgDone={pgDone}
      tKeys={tKeys}
      gold={gold}
      spent={spent}
      energy={energy}
      maxNrg={maxNrg}
      conf={conf}
      gPop={gPop}
      selM={selM}
      setSelM={setSelM}
      mType={mType}
      setMType={setMType}
      showB={showB}
      setShowB={setShowB}
      bi={bi}
      setBi={setBi}
      bSel={bSel}
      setBSel={setBSel}
      bSh={bSh}
      setBSh={setBSh}
      bUsed={bUsed}
      setBUsed={setBUsed}
      shop={shop}
      setShop={setShop}
      bought={bought}
      qDone={qDone}
      setQMode={setQMode}
      music={music}
      setMusic={setMusic}
      pop={pop}
      setGold={setGold}
      setGPop={setGPop}
      onCompM={compM}
      onCompPG={compPG}
      onBuyItem={buyItem}
      onGoSplash={() => setPhase("splash")}
      isKeyLocked={isKeyLocked}
      isStarLocked={isStarLocked}
      doneKeyCount={doneKeyCount}
      doneStarCount={doneStarCount}
      bonusUnlocked={bonusUnlocked}
      setEnergizerMode={setEnergizerMode}
      setEnergy={setEnergy}
      setDone={setDone}
    />
  );
}
