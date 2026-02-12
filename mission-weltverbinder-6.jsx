import React, { useState, useEffect, useRef, useCallback } from "react";
import * as Tone from "tone";

/* ═══════════════════════════════════════════
   🌍 MISSION: WELTVERBINDER v6
   Persistent · Audio · Energizer-forced
   Kennenlernen · Improved Unlock Logic
   Anderson-Grundschule · Klasse 5
   ═══════════════════════════════════════════ */

// ——— AUDIO ———
const SND = {
  _ok:false,_s:null,_m:null,_p:null,_mp:false,_mx:null,_ep:false,_ex:null,
  async init(){if(this._ok)return;try{await Tone.start();const rv=new Tone.Reverb({decay:2.5,wet:.25}).toDestination();const fl=new Tone.Filter(4000,"lowpass").connect(rv);this._s=new Tone.Synth({oscillator:{type:"sine"},envelope:{attack:.005,decay:.15,sustain:0,release:.3},volume:-14}).connect(fl);this._m=new Tone.MetalSynth({envelope:{attack:.001,decay:.25,release:.1},harmonicity:5.1,modulationIndex:16,resonance:3200,octaves:1,volume:-24}).connect(rv);this._p=new Tone.PolySynth(Tone.Synth,{oscillator:{type:"triangle"},envelope:{attack:.04,decay:.5,sustain:.15,release:1},volume:-18}).connect(fl);this._ok=true}catch(e){}},
  click(){if(!this._ok)return;this._s.triggerAttackRelease("E5","32n",undefined,.25)},
  nav(){if(!this._ok)return;this._s.triggerAttackRelease("G4","32n",undefined,.2)},
  flip(){if(!this._ok)return;this._s.triggerAttackRelease("A4","32n",undefined,.3);setTimeout(()=>{if(this._ok)this._s.triggerAttackRelease("D5","32n",undefined,.25)},90)},
  correct(){if(!this._ok)return;["C5","E5","G5"].forEach((n,i)=>setTimeout(()=>{if(this._ok)this._s.triggerAttackRelease(n,"16n",undefined,.45)},i*110))},
  wrong(){if(!this._ok)return;this._s.triggerAttackRelease("D4","8n",undefined,.3);setTimeout(()=>{if(this._ok)this._s.triggerAttackRelease("Db4","8n",undefined,.25)},160)},
  coin(){if(!this._ok)return;this._m.triggerAttackRelease("32n",undefined,.35)},
  success(){if(!this._ok)return;["C5","E5","G5","C6"].forEach((n,i)=>setTimeout(()=>{if(this._ok)this._s.triggerAttackRelease(n,"8n",undefined,.4)},i*130))},
  unlock(){if(!this._ok)return;["G4","C5","E5","G5"].forEach((n,i)=>setTimeout(()=>{if(this._ok)this._s.triggerAttackRelease(n,"16n",undefined,.35)},i*100))},
  fanfare(){if(!this._ok)return;setTimeout(()=>{if(this._ok)this._p.triggerAttackRelease(["C4","E4","G4","C5"],"2n",undefined,.35)},0);setTimeout(()=>{if(this._ok)this._p.triggerAttackRelease(["F4","A4","C5","F5"],"2n",undefined,.35)},450);setTimeout(()=>{if(this._ok)this._p.triggerAttackRelease(["G4","B4","D5","G5"],"2n",undefined,.4)},900);setTimeout(()=>{if(this._ok)this._p.triggerAttackRelease(["C4","E4","G4","C5"],"1n",undefined,.45)},1350)},
  pop(){if(!this._ok)return;this._s.triggerAttackRelease("G5","32n",undefined,.2)},
  warn(){if(!this._ok)return;this._s.triggerAttackRelease("A3","4n",undefined,.15);setTimeout(()=>{if(this._ok)this._s.triggerAttackRelease("F3","4n",undefined,.12)},300)},
  buy(){if(!this._ok)return;this._m.triggerAttackRelease("16n",undefined,.3);setTimeout(()=>{if(this._ok)this._m.triggerAttackRelease("16n",undefined,.25)},120);setTimeout(()=>{if(this._ok)this._s.triggerAttackRelease("E5","8n",undefined,.3)},200)},

  // ——— FUNKY MENU MUSIC ———
  startMusic(){if(!this._ok||this._mp)return;try{
    const rv=new Tone.Reverb({decay:3,wet:.35}).toDestination();
    const fl=new Tone.Filter(2800,"lowpass").connect(rv);
    const dl=new Tone.FeedbackDelay("8n.",.22).connect(fl);dl.wet.value=.18;
    const ch=new Tone.Chorus(4,.7,.5).connect(fl);
    // funky bass synth
    const bass=new Tone.MonoSynth({oscillator:{type:"sawtooth"},filter:{Q:6,type:"lowpass",rolloff:-24},envelope:{attack:.02,decay:.3,sustain:.4,release:.5},filterEnvelope:{attack:.06,decay:.2,sustain:.5,release:.8,baseFrequency:200,octaves:2.5},volume:-22}).connect(rv);
    // chord pad
    const pad=new Tone.PolySynth(Tone.Synth,{oscillator:{type:"triangle"},envelope:{attack:.15,decay:1,sustain:.2,release:2},volume:-24}).connect(ch);
    // funky clav
    const clav=new Tone.Synth({oscillator:{type:"square"},envelope:{attack:.001,decay:.12,sustain:0,release:.1},volume:-26}).connect(dl);
    // hi-hat
    const hat=new Tone.MetalSynth({envelope:{attack:.001,decay:.05,release:.01},harmonicity:5.1,modulationIndex:40,resonance:4000,octaves:1.5,volume:-34}).connect(rv);
    // kick
    const kick=new Tone.MembraneSynth({pitchDecay:.05,octaves:4,envelope:{attack:.001,decay:.25,sustain:0,release:.3},volume:-26}).connect(rv);
    // snare-ish
    const snr=new Tone.NoiseSynth({noise:{type:"white"},envelope:{attack:.001,decay:.12,sustain:0,release:.08},volume:-32}).connect(rv);

    const bassNotes=["E2","E2","G2","A2","E2","E2","B2","A2","D2","D2","F2","G2","A2","A2","B2","A2"];
    const chords=[["E3","G#3","B3","D4"],["E3","G#3","B3","D4"],["A3","C4","E4","G4"],["A3","C4","E4","G4"],["D3","F#3","A3","C4"],["D3","F#3","A3","C4"],["A3","C#4","E4","G4"],["A3","C#4","E4","G4"]];
    let bi=0;
    const bassLoop=new Tone.Loop(t=>{bass.triggerAttackRelease(bassNotes[bi%bassNotes.length],"8n",t,.6+Math.random()*.15);bi++},"8n");
    let ci=0;
    const padLoop=new Tone.Loop(t=>{pad.triggerAttackRelease(chords[ci%chords.length],"2n",t,.18+Math.random()*.1);ci++},"2n");
    // funky clav pattern: offbeat 16ths
    let cli=0;
    const clavLoop=new Tone.Loop(t=>{const notes=["E4","G4","B4","E5","D5","B4","G4","A4"];if(Math.random()>.3)clav.triggerAttackRelease(notes[cli%notes.length],"32n",t,.2+Math.random()*.15);cli++},"16n");
    const hatLoop=new Tone.Loop(t=>{hat.triggerAttackRelease("32n",t,.08+Math.random()*.06)},"8n");
    const kickLoop=new Tone.Loop(t=>{kick.triggerAttackRelease("C1","8n",t,.35)},"2n");
    const snrLoop=new Tone.Loop(t=>{snr.triggerAttackRelease("16n",t,.15)},"2n");
    // snare on offbeat
    snrLoop.playbackRate=1;

    Tone.Transport.bpm.value=95;
    bassLoop.start(0);padLoop.start(0);clavLoop.start(0);hatLoop.start(0);kickLoop.start(0);
    // snare on beats 2 and 4
    const snrLoop2=new Tone.Loop(t=>{snr.triggerAttackRelease("16n",t,.18)},{"2n":1});
    snrLoop2.start("4n");
    Tone.Transport.start();
    this._mp=true;this._mx={bass,pad,clav,hat,kick,snr,rv,fl,dl,ch,bassLoop,padLoop,clavLoop,hatLoop,kickLoop,snrLoop:snrLoop2}
  }catch(e){console.log(e)}},
  stopMusic(){if(!this._mp||!this._mx)return;try{const m=this._mx;Object.values(m).forEach(x=>{try{if(x.stop)x.stop();if(x.dispose)x.dispose()}catch(e){}});Tone.Transport.stop()}catch(e){}this._mp=false;this._mx=null},
  toggleMusic(){if(this._mp)this.stopMusic();else this.startMusic();return this._mp},

  // ——— ENERGIZER MUSIC (upbeat & fun) ———
  startEnergizerMusic(){if(!this._ok||this._ep)return;try{
    const rv=new Tone.Reverb({decay:2,wet:.2}).toDestination();
    const fl=new Tone.Filter(3500,"lowpass").connect(rv);
    // bouncy bass
    const bass=new Tone.MonoSynth({oscillator:{type:"square"},filter:{Q:4,type:"lowpass",rolloff:-12},envelope:{attack:.01,decay:.15,sustain:.3,release:.3},filterEnvelope:{attack:.02,decay:.1,sustain:.4,release:.5,baseFrequency:300,octaves:2},volume:-22}).connect(fl);
    // bright lead
    const lead=new Tone.Synth({oscillator:{type:"sawtooth"},envelope:{attack:.01,decay:.2,sustain:.1,release:.2},volume:-24}).connect(fl);
    // percussion
    const hat=new Tone.MetalSynth({envelope:{attack:.001,decay:.04,release:.01},harmonicity:5.1,modulationIndex:32,resonance:4000,octaves:1.5,volume:-30}).connect(rv);
    const kick=new Tone.MembraneSynth({pitchDecay:.04,octaves:5,envelope:{attack:.001,decay:.2,sustain:0,release:.25},volume:-22}).connect(rv);
    const clap=new Tone.NoiseSynth({noise:{type:"pink"},envelope:{attack:.001,decay:.08,sustain:0,release:.05},volume:-28}).connect(rv);

    const bassNotes=["C3","C3","Eb3","F3","G3","G3","F3","Eb3","Ab2","Ab2","Bb2","C3","G2","G2","Ab2","Bb2"];
    let bi=0;
    const bassLoop=new Tone.Loop(t=>{bass.triggerAttackRelease(bassNotes[bi%bassNotes.length],"16n",t,.5+Math.random()*.2);bi++},"8n");
    const leadNotes=["C5","Eb5","G5","Bb5","Ab5","G5","F5","Eb5","C5","D5","Eb5","F5","G5","Ab5","Bb5","G5"];
    let li=0;
    const leadLoop=new Tone.Loop(t=>{if(Math.random()>.4){lead.triggerAttackRelease(leadNotes[li%leadNotes.length],"16n",t,.15+Math.random()*.1)}li++},"8n");
    const hatLoop=new Tone.Loop(t=>{hat.triggerAttackRelease("32n",t,.1+Math.random()*.08)},"8n");
    const kickLoop=new Tone.Loop(t=>{kick.triggerAttackRelease("C1","8n",t,.4)},"4n");
    const clapLoop=new Tone.Loop(t=>{clap.triggerAttackRelease("16n",t,.2)},{"2n":1});

    Tone.Transport.bpm.value=120;
    bassLoop.start(0);leadLoop.start(0);hatLoop.start(0);kickLoop.start(0);clapLoop.start("4n");
    if(!Tone.Transport.state||Tone.Transport.state!=="started")Tone.Transport.start();
    this._ep=true;this._ex={bass,lead,hat,kick,clap,rv,fl,bassLoop,leadLoop,hatLoop,kickLoop,clapLoop}
  }catch(e){console.log(e)}},
  stopEnergizerMusic(){if(!this._ep||!this._ex)return;try{const m=this._ex;Object.values(m).forEach(x=>{try{if(x.stop)x.stop();if(x.dispose)x.dispose()}catch(e){}});if(!this._mp)Tone.Transport.stop()}catch(e){}this._ep=false;this._ex=null}
};

// ——— PERSISTENCE ———
const STORE_KEY = "weltverbinder-v6";
async function saveState(s){try{await window.storage.set(STORE_KEY,JSON.stringify(s))}catch(e){}}
async function loadState(){try{const r=await window.storage.get(STORE_KEY);return r?JSON.parse(r.value):null}catch(e){return null}}

// ——— ENERGIZERS (20 total) ———
const ENERGIZERS = [
  {id:"e1",name:"Freeze Dance!",icon:"💃",desc:"Musik an — wenn sie stoppt: FREEZE! Wer sich noch bewegt, muss eine lustige Pose machen!",dur:"8 Min"},
  {id:"e2",name:"Klatsch-Kette",icon:"👏",desc:"Alle im Kreis: Klatscht den Rhythmus weiter! Jede Runde wird es schneller — wer den Takt verliert, macht eine Grimasse!",dur:"6 Min"},
  {id:"e3",name:"Tier-Pantomime",icon:"🐒",desc:"Ein Kind zeigt ein Tier nur mit Bewegungen — die Klasse rät! Kein einziger Ton erlaubt!",dur:"8 Min"},
  {id:"e4",name:"Simon Says",icon:"🙋",desc:"'Simon sagt: Springt hoch!' — Aber NUR machen wenn 'Simon sagt' dabei ist! Wer einen Fehler macht, wird zum Zuschauer.",dur:"8 Min"},
  {id:"e5",name:"Raketen-Start",icon:"🚀",desc:"Alle gehen in die Hocke. Langsam zählen: 10...9...8... dabei langsam aufstehen... 3-2-1 ABHEBEN!",dur:"3 Min"},
  {id:"e6",name:"Spiegel-Spiel",icon:"🪞",desc:"Zu zweit gegenüber stehen: Einer macht langsame Bewegungen, der andere ist der Spiegel und kopiert alles! Nach 2 Min tauschen!",dur:"6 Min"},
  {id:"e7",name:"Blitz-Interview",icon:"⚡",desc:"30 Sekunden Zeit: Stellt eurem Nachbarn die lustigste Frage die euch einfällt! Dann tauschen!",dur:"5 Min"},
  {id:"e8",name:"Roboter-Tanz",icon:"🤖",desc:"Bewegt euch wie Roboter — eckig und mechanisch! Erst ganz langsam... dann immer schneller!",dur:"5 Min"},
  {id:"e9",name:"Statue!",icon:"🗿",desc:"Alle tanzen und bewegen sich frei. Wenn 'STATUE!' gerufen wird: Sofort einfrieren! Lustigste Pose gewinnt!",dur:"6 Min"},
  {id:"e10",name:"Ninja-Spiel",icon:"🥷",desc:"Im Kreis stehen. Reihum: Jeder macht EINE schnelle Ninja-Bewegung und versucht die Hand des Nachbarn zu berühren.",dur:"8 Min"},
  {id:"e11",name:"Applaus-Gewitter",icon:"👋",desc:"Ein Finger auf die Handfläche (Regen). Dann 2 Finger. Dann klatschen (Donner). Dann stampfen (Gewitter)! Und zurück...",dur:"4 Min"},
  {id:"e12",name:"Zungenbrecher-Battle",icon:"👅",desc:"Wer kann 'Fischers Fritz fischt frische Fische!' am schnellsten fehlerfrei sagen? 3 Runden!",dur:"6 Min"},
  {id:"e13",name:"Luftballon-Halten",icon:"🎈",desc:"Stellt euch vor, ihr habt einen unsichtbaren Luftballon! Haltet ihn in der Luft — nur mit Pusten!",dur:"5 Min"},
  {id:"e14",name:"Crazy Walk",icon:"🚶‍♂️",desc:"Geht durch den Raum — auf die verrückteste Art! Rückwärts? In Zeitlupe? Wie auf dem Mond?",dur:"5 Min"},
  {id:"e15",name:"Atom-Spiel",icon:"⚛️",desc:"Alle bewegen sich frei. Wenn eine Zahl gerufen wird (z.B. '4!'), müssen sich genau 4 Personen zusammenfinden!",dur:"8 Min"},
  {id:"e16",name:"Lach-Challenge",icon:"😂",desc:"Zu zweit: Schaut euch in die Augen. Wer zuerst lacht, verliert! Gewinner sucht sich einen neuen Gegner.",dur:"5 Min"},
  {id:"e17",name:"Körper-Buchstaben",icon:"🔤",desc:"Die Lehrkraft ruft einen Buchstaben — ihr müsst ihn mit eurem ganzen Körper formen! Schafft ihr WELTVERBINDER?",dur:"8 Min"},
  {id:"e18",name:"Klopf-Rhythmus",icon:"🥁",desc:"Die Lehrkraft klatscht einen Rhythmus vor — die Klasse klatscht nach! Jede Runde wird es komplizierter!",dur:"6 Min"},
  {id:"e19",name:"Unsichtbarer Ball",icon:"⚽",desc:"Werft einen unsichtbaren Ball im Kreis! Mit Geräusch beim Werfen und Fangen! Mal riesig, mal winzig!",dur:"6 Min"},
  {id:"e20",name:"Speed-Stacking",icon:"🏗️",desc:"Zu viert: Baut den höchsten Turm aus Stiften, Büchern — ihr habt 2 Minuten! Welcher Turm ist am höchsten?",dur:"5 Min"}
];

// ——— LERNKARTEN (fundamentale Begriffe für die Woche) ———
const LERNKARTEN = [
  {word:"Recht",def:"Etwas das euch ZUSTEHT — wie ein Versprechen das alle einhalten müssen! Zum Beispiel: Das Recht, zur Schule zu gehen. Niemand darf euch das wegnehmen!",icon:"⚖️",color:"#FF6B35"},
  {word:"Schutz",def:"Bedeutet: Jemand passt auf euch auf und sorgt dafür, dass euch nichts Schlimmes passiert. Jedes Kind hat das Recht auf Schutz — vor Gewalt, Ausbeutung und Gefahr!",icon:"🛡️",color:"#00B4D8"},
  {word:"Bildung",def:"Alles was ihr LERNT — in der Schule, aber auch draußen! Lesen, Schreiben, Rechnen, aber auch Neues entdecken. Bildung ist ein Schlüssel zu eurer Zukunft!",icon:"📚",color:"#9B5DE5"},
  {word:"Konvention",def:"Ein besonderer Vertrag zwischen Ländern — wie ein Versprechen! Die UN-Kinderrechtskonvention ist ein Vertrag, in dem steht: SO müssen Kinder behandelt werden!",icon:"📜",color:"#F15BB5"},
  {word:"Kultur",def:"Alles was eine Gruppe von Menschen besonders macht: ihre Sprache, ihr Essen, ihre Musik, ihre Feste! Jede Kultur ist wertvoll und einzigartig — auch EURE!",icon:"🎭",color:"#FFD166"},
  {word:"Mitbestimmung",def:"IHR dürft mitreden! Eure Meinung zählt! Wenn Erwachsene Entscheidungen treffen die EUCH betreffen, müssen sie euch fragen. Das ist euer RECHT!",icon:"🗳️",color:"#00F5D4"},
  {word:"Projekt",def:"Eine große Aufgabe die ihr zusammen anpackt — Schritt für Schritt, als Team! Diese Woche ist euer Projekt: Weltverbinder werden! 🌍",icon:"🚀",color:"#FF8C42"},
  {word:"Vielfalt",def:"Dass alle Menschen verschieden sind — und das ist SUPER! Verschiedene Sprachen, Hautfarben, Ideen und Talente. Zusammen sind wir stärker als alleine!",icon:"🌈",color:"#A855F7"}
];

// ——— KENNENLERNEN ACTIVITIES ———
const KENNENLERNEN_ACTIVITIES = [
  {id:"kl1",name:"Namens-Lawine",icon:"❄️",desc:"Reihum im Kreis: Erste Person sagt ihren Namen. Zweite Person wiederholt den ersten Namen und sagt ihren dazu. Dritte Person sagt alle vorherigen Namen plus ihren! Wer schafft die ganze Klasse? 🧠",tip:"Tipp: Macht dazu jeweils eine Geste oder Bewegung — das hilft beim Merken!"},
  {id:"kl2",name:"2 Wahrheiten, 1 Lüge",icon:"🤥",desc:"Jeder sagt seinen Namen und 3 Dinge über sich — aber EINS davon ist gelogen! Die Klasse muss raten: Was ist die Lüge? 🕵️",tip:"Tipp: Die Lüge sollte glaubwürdig sein — sonst ist es zu einfach!"},
  {id:"kl3",name:"Name + Superkraft",icon:"⚡",desc:"Sagt euren Namen und eure Lieblings-Superkraft! 'Ich bin Anna und ich kann fliegen!' — Dann macht die Bewegung dazu! Alle machen die Bewegung nach! 💪",tip:"Tipp: Je verrückter die Superkraft, desto lustiger wird es!"}
];

// ——— WEEK OVERVIEW ———
const WEEK_OV = [
  {day:"Montag",emoji:"📝",title:"Kinderrechte entdecken",items:["Kinderrechte kennenlernen","Battle Royale Quiz","Pausenspiel erfinden"]},
  {day:"Dienstag",emoji:"🌍",title:"Tansania & Videocall",items:["Tansania kennenlernen","Spiel-Bootcamp","LIVE Videocall!"]},
  {day:"Mittwoch",emoji:"🎮",title:"Game Design Lab",items:["Eigenes Spiel mit KI bauen","Tansania-Spiel spielen","Projekt-Phase startet!"]},
  {day:"Donnerstag",emoji:"🛠️",title:"Projekt-Power",items:["Poster oder CoSpaces","Präsentation üben","Alles fertig machen"]},
  {day:"Freitag",emoji:"🏆",title:"Showtime!",items:["Spiele-Festival","Abschluss-Videocall","Große Präsentation!"]}
];

// ——— QUIZ (Opening — all UNIQUE, not in bonus) ———
const Q_OPEN = {title:"Kinderrechte-Check",sub:"Wie viel wisst ihr schon?",qs:[
  {q:"Was sind Kinderrechte?",o:["Regeln nur für deutsche Kinder","Rechte die JEDES Kind hat","Wünsche von Kindern","Gesetze für Erwachsene"],c:1},
  {q:"Bis zu welchem Alter ist man laut UN ein 'Kind'?",o:["12","14","16","18 Jahre"],c:3},
  {q:"Was ist KEIN Kinderrecht?",o:["Recht auf Bildung","Recht auf eigenes Handy","Recht auf Freizeit","Recht auf Schutz"],c:1},
  {q:"Gelten Kinderrechte auch in Tansania?",o:["Nein, nur Europa","Ja, weltweit!","Nur manche","Jedes Land entscheidet"],c:1},
  {q:"Was bedeutet das Recht auf Bildung?",o:["10 Stunden lernen","Jedes Kind darf zur Schule","Nur Jungen lernen","Kostet immer Geld"],c:1},
  {q:"Wer muss Kinderrechte schützen?",o:["Nur Eltern","Nur Polizei","Erwachsene & der Staat","Kinder selbst"],c:2},
  {q:"Was ist die UN?",o:["Eine Schule","Eine App","Die Vereinten Nationen","Ein Krankenhaus"],c:2},
  {q:"Welches Recht betrifft eure Meinung?",o:["Recht auf Nahrung","Recht auf Mitbestimmung","Recht auf einen Namen","Recht auf Gesundheit"],c:1},
  {q:"Was bedeutet 'Schutz' als Kinderrecht?",o:["Ein Regenschirm","Kinder sollen sicher sein","Nur drinnen bleiben","Keine Hausaufgaben"],c:1},
  {q:"Was passiert diese Woche bei uns?",o:["Nur Mathe","Kinderrechte & Tansania-Abenteuer!","Ferien","Nur Videos schauen"],c:1}
]};

// ——— QUIZ (Closing — all UNIQUE, not in bonus) ———
const Q_CLOSE = {title:"Weltverbinder Final-Quiz",sub:"Was habt ihr gelernt?",qs:[
  {q:"Wie viele Artikel hat die UN-Kinderrechtskonvention?",o:["10","28","42","54"],c:3},
  {q:"In welchem Jahr wurde die UN-Kinderrechtskonvention beschlossen?",o:["1945","1969","1989","2005"],c:2},
  {q:"Wie sagt man 'Hallo' auf Swahili?",o:["Bonjour","Jambo","Merhaba","Namaste"],c:1},
  {q:"Was habt ihr mit KI diese Woche gemacht?",o:["Hausaufgaben","Eigene Spiele gebaut!","Nichts","Nur zugeschaut"],c:1},
  {q:"Was besagt Kinderrecht Nr. 31?",o:["Recht auf Pass","Recht auf Spiel & Freizeit","Recht auf Taschengeld","Recht auf Haustier"],c:1},
  {q:"Was habt ihr den Kindern in Tansania gezeigt?",o:["Einen Film","Euer selbst erfundenes Pausenspiel!","Ein Buch","Nichts"],c:1},
  {q:"Wie heißt der höchste Berg in Tansania?",o:["Mount Everest","Kilimandscharo","Zugspitze","Mont Blanc"],c:1},
  {q:"Was bedeutet 'Vielfalt'?",o:["Alle sind gleich","Alle sind verschieden und das ist super","Nur eine Meinung zählt","Viele Fehler"],c:1},
  {q:"Was war das Coolste an der Projektwoche?",o:["Alles! 🎉","Alles! 🌍","Alles! 🎮","Alles! 🏆"],c:-1,fun:true},
  {q:"Seid ihr jetzt echte Weltverbinder?",o:["JA! 🌍","KLAR! 🚀","100%! 💪","IMMER! 🏆"],c:-1,fun:true}
]};

// ——— BONUS CARDS (ALL UNIQUE — no overlap with quizzes) ———
const BONUS_DATA = {
  1:[
    {id:"b1-1",q:"Wer verfasste die erste Kinderrechtserklärung 1924?",o:["Eglantyne Jebb","Angela Merkel","Astrid Lindgren"],c:0,g:1},
    {id:"b1-2",q:"In welchem Land sitzt das Kinderrechtskomitee der UN?",o:["USA (New York)","Schweiz (Genf)","Frankreich (Paris)"],c:1,g:1},
    {id:"b1-3",q:"Was bedeutet das Wort 'Konvention'?",o:["Eine Party","Ein Vertrag","Ein Spiel"],c:1,g:1},
    {id:"b1-4",q:"Welches Recht schützt euch vor schwerer Arbeit?",o:["Recht auf Spiel","Schutz vor Kinderarbeit","Recht auf Taschengeld"],c:1,g:1},
    {id:"b1-5",q:"Wie viele Kinder weltweit können nicht zur Schule gehen?",o:["Etwa 1 Million","Etwa 60 Millionen","Etwa 250 Millionen"],c:2,g:1}
  ],
  2:[
    {id:"b2-1",q:"Welcher Ozean liegt östlich von Tansania?",o:["Atlantik","Pazifik","Indischer Ozean"],c:2,g:1},
    {id:"b2-2",q:"Was ist die Hauptstadt von Tansania?",o:["Nairobi","Dodoma","Dar es Salaam"],c:1,g:1},
    {id:"b2-3",q:"Welches berühmte Tier lebt in der Serengeti?",o:["Eisbär","Gnu (Wildebeest)","Känguru"],c:1,g:1},
    {id:"b2-4",q:"Was bedeutet 'Karibu' auf Swahili?",o:["Tschüss","Willkommen","Entschuldigung"],c:1,g:1}
  ],
  3:[
    {id:"b3-1",q:"Was ist 'Vibe Coding'?",o:["Mit Musik programmieren","Zeichnung → KI baut Spiel","Nur gute Laune haben"],c:1,g:1},
    {id:"b3-2",q:"Was braucht ein gutes Spiel IMMER?",o:["Teure Grafik","Klare Regeln","Einen Computer"],c:1,g:1},
    {id:"b3-3",q:"Wofür steht die Abkürzung 'KI'?",o:["Kinder-Internet","Künstliche Intelligenz","Kluge Ideen"],c:1,g:1}
  ],
  4:[
    {id:"b4-1",q:"Was macht eine gute Präsentation aus?",o:["Möglichst schnell reden","Laut, deutlich & Blickkontakt","Alles ablesen"],c:1,g:1},
    {id:"b4-2",q:"Warum sind Kinderrechte für ALLE Kinder wichtig?",o:["Weil es ein Gesetz ist","Weil jedes Kind gleich viel wert ist","Weil Erwachsene es sagen"],c:1,g:1}
  ],
  5:[
    {id:"b5-1",q:"Was bedeutet 'Haki za Watoto' auf Swahili?",o:["Guten Tag","Kinderrechte","Willkommen"],c:1,g:1},
    {id:"b5-2",q:"Was ist das Besondere an Weltverbindern?",o:["Sie reisen viel","Sie verbinden Kinder weltweit","Sie sprechen viele Sprachen"],c:1,g:1}
  ]
};

// ——— SHOP ———
const SHOP = [
  {id:"sh1",name:"Energizer-Pause",icon:"⚡",cost:4,desc:"Sofort eine Energizer-Aktivität starten!"},
  {id:"sh2",name:"Musik beim Arbeiten",icon:"🎵",cost:10,desc:"Musik läuft während der nächsten Arbeitsphase!"},
  {id:"sh3",name:"Wunsch-Pause",icon:"☕",cost:15,desc:"Die Klasse stimmt ab: Was machen wir in der nächsten Pause?"},
  {id:"sh4",name:"Extra Spielzeit",icon:"🎮",cost:20,desc:"10 Minuten extra Spielzeit für die ganze Klasse!"},
  {id:"sh5",name:"Klassen-DJ",icon:"🎧",cost:25,desc:"Ihr dürft die Musik für den Rest des Tages wählen!"},
  {id:"sh6",name:"Snack-Time",icon:"🍿",cost:32,desc:"Snack-Pause für die ganze Klasse!"},
  {id:"sh7",name:"Überraschungs-Box",icon:"🎁",cost:40,desc:"Eine geheime Überraschung von der Lehrkraft!"},
  {id:"sh8",name:"WELTVERBINDER-URKUNDE",icon:"🏆",cost:55,desc:"Offizielle Urkunde für die ganze Klasse — unterschrieben!",ult:true}
];

// ——— DAYS ———
const DAYS = [
  {id:1,name:"Montag",sub:"Kinderrechte entdecken",emoji:"📝",col:"#FF6B35",bg:"linear-gradient(135deg,#FF6B35,#FF9149)",openQuiz:true,
    key:[
      {id:"k1-1",title:"Kinderrechte-Entdecker",icon:"📜",desc:"Lernt die wichtigsten Rechte jedes Kindes auf der Welt kennen!",dur:"30 Min",mode:"whole",keys:1,nrg:8,embed:{type:"pdf",label:"Präsentation öffnen"},inst:"📜 KINDERRECHTE ENTDECKEN!\n\nWir schauen gemeinsam eine interaktive Präsentation an. Darin lernt ihr:\n\n• Was sind Kinderrechte überhaupt?\n• Welche 10 Rechte sind die wichtigsten?\n• Beispiele aus Deutschland und anderen Ländern\n• Wo werden Kinderrechte manchmal verletzt?\n\n💬 Danach besprechen wir zusammen:\n→ Welches Recht findet IHR am wichtigsten und warum?\n→ Kennt ihr Situationen wo Kinderrechte verletzt werden?\n\n⏱ Dauer: ca. 30 Minuten",requires:[]},
      {id:"k1-2",title:"Battle Royale Quiz!",icon:"⚡",desc:"Wer überlebt das ultimative Kinderrechte-Quiz auf Kahoot?",dur:"40 Min",mode:"whole",keys:1,nrg:5,embed:{type:"link",url:"https://kahoot.it",label:"⚡ Kahoot starten"},inst:"⚡ KINDERRECHTE BATTLE ROYALE!\n\nDie ganze Klasse spielt gleichzeitig auf Kahoot!\n\n📱 So funktioniert's:\n1. Geht auf kahoot.it auf eurem Gerät\n2. Gebt den Code ein der am Smartboard steht\n3. Wählt einen coolen Nickname\n4. 20 Fragen über Kinderrechte — schnell & richtig antworten!\n\n🏆 Die Top 3 werden am Ende gezeigt!\n\n💡 Tipp: Lest die Fragen genau — manchmal ist die Antwort tricky!\n\n⏱ Dauer: ca. 40 Minuten",requires:["k1-1"]},
      {id:"k1-3",title:"Pausenspiel-Erfinder",icon:"🎲",desc:"Erfindet ein Pausenspiel, das ihr den Kindern in Tansania zeigt!",dur:"40 Min",mode:"groups",keys:1,nrg:12,embed:{type:"none"},inst:"🎲 ERFINDET EIN PAUSENSPIEL FÜR TANSANIA!\n\n👥 Bildet 4er-Gruppen und erfindet ein Spiel mit diesen Regeln:\n\n✅ MUSS:\n• Draußen auf einem Schulhof spielbar\n• KEIN Internet oder Strom nötig\n• Maximal 5 einfache Regeln\n• Spaß für mindestens 6 Spieler\n• Mit einfachen Materialien (Ball, Kreide, Stöcke...)\n\n📝 Schreibt auf:\n1. Name des Spiels\n2. Was braucht man? (Material)\n3. Die Regeln (max. 5 Stück)\n4. Zeichnung wie das Spiel aussieht\n\n🎤 WICHTIG: 2 Personen aus jeder Gruppe stellen das Spiel MORGEN im Videocall den Kindern in Tansania vor!\n\n⏱ 40 Minuten — am Ende kurz vorstellen!",requires:["k1-2"],requiresWahl:1}
    ],
    star:[
      {id:"s1-1",title:"Kinderrechte-Poster",icon:"🎨",desc:"Malt ein buntes A3-Poster über euer Lieblings-Kinderrecht!",dur:"30 Min",mode:"groups",split:true,gold:4,nrg:8,unlockAfterKey:1,inst:"🎨 POSTER-AUFGABE\n\n👥 In 3er-Gruppen:\n\n1. Wählt EIN Kinderrecht das euch am wichtigsten ist\n2. Schreibt den Namen des Rechts GROSS in die Mitte\n3. Malt Bilder und Zeichnungen drum herum\n4. Schreibt dazu: Warum ist dieses Recht wichtig?\n5. Ein Beispiel aus eurem Alltag\n\n🎨 Format: A3 — bunt und kreativ!\n\n⏱ 30 Minuten"},
      {id:"s1-2",title:"Kinder der Welt",icon:"🌍",desc:"Schaut ein Video: Wie leben Kinder in anderen Ländern?",dur:"25 Min",mode:"whole",gold:3,nrg:5,unlockAfterKey:1,embed:{type:"video"},inst:"🌍 VIDEO: KINDER DER WELT\n\nWir schauen zusammen ein Video darüber, wie Kinder in verschiedenen Ländern leben.\n\n👀 Achtet beim Schauen auf:\n• Was überrascht euch?\n• Was ist anders als bei euch?\n• Was ist gleich?\n\n💬 Danach besprechen wir gemeinsam:\n→ Was fandet ihr am spannendsten?\n→ Was wünscht ihr euch für diese Kinder?\n\n⏱ 25 Minuten"},
      {id:"s1-3",title:"Rechte-Reporter",icon:"🎤",desc:"Interviewt euch gegenseitig über Kinderrechte!",dur:"25 Min",mode:"groups",split:true,gold:4,nrg:7,unlockAfterKey:1,inst:"🎤 REPORTER-AUFGABE\n\n👥 Zu zweit — einer fragt, einer antwortet, dann tauschen!\n\nFragen:\n1. Was ist dein wichtigstes Kinderrecht?\n2. Warum genau dieses?\n3. Kennst du ein Beispiel wo es verletzt wird?\n4. Was würdest du ändern wenn du Präsident wärst?\n\n📝 Schreibt die Antworten eures Partners auf!\n\n💡 Bonus: Stellt euch vor ihr seid echte Reporter für eine Zeitung!\n\n⏱ 25 Minuten"},
      {id:"s1-4",title:"Kinderrechte-Comic",icon:"💬",desc:"Zeichnet einen 4-Panel-Comic über ein Kinderrecht!",dur:"30 Min",mode:"groups",split:true,gold:4,nrg:8,unlockAfterKey:2,inst:"💬 COMIC ZEICHNEN\n\n📝 Erstellt einen Comic mit genau 4 Bildern:\n\nBild 1: Ein Kind hat ein Problem\nBild 2: Sein Recht wird verletzt\nBild 3: Jemand hilft — ein Held!\nBild 4: Happy End — das Recht wird geschützt!\n\n💡 Tipps:\n• Benutzt Sprechblasen!\n• Gebt eurem Comic einen Titel\n• Bunt und groß zeichnen\n\n⏱ 30 Minuten"},
      {id:"s1-5",title:"Rechte-Rap",icon:"🎵",desc:"Schreibt einen Rap oder Song über Kinderrechte!",dur:"25 Min",mode:"groups",split:true,gold:5,nrg:7,unlockAfterKey:2,inst:"🎵 RAP-CHALLENGE!\n\n📝 Schreibt einen Rap mit:\n• Mindestens 4 Zeilen (besser 8!)\n• Thema: Ein Kinderrecht eurer Wahl\n• Es muss sich reimen!\n\n🎤 Beispiel:\n'Jedes Kind hat Rechte, das ist klar,\negal ob arm oder Millionär.\nRecht auf Bildung, Spiel und Schutz,\nwir stehen zusammen, geben niemals auf!'\n\n🌟 Bonus: Tragt euren Rap vor der Klasse vor!\n\n⏱ 25 Minuten"},
      {id:"s1-6",title:"Schnitzeljagd",icon:"🔎",desc:"Findet 10 versteckte Kinderrechte-Karten im Raum!",dur:"20 Min",mode:"whole",gold:3,nrg:6,unlockAfterKey:1,inst:"🔎 SCHNITZELJAGD!\n\n10 Kinderrechte-Karten sind im Klassenzimmer versteckt!\n\n📋 So geht's:\n1. Bildet 4 Teams\n2. Auf 'Los' sucht ihr die Karten!\n3. Wer eine findet, liest sie laut vor\n4. Das Team erklärt kurz was das Recht bedeutet\n5. Welches Team findet die meisten?\n\n⏱ 20 Minuten — viel Spaß beim Suchen!"}
    ]
  },
  {id:2,name:"Dienstag",sub:"Tansania & Videocall",emoji:"🌍",col:"#00B4D8",bg:"linear-gradient(135deg,#00B4D8,#48CAE4)",
    key:[
      {id:"k2-1",title:"Tansania entdecken",icon:"🗺️",desc:"Lernt das Land eurer Partner-Kinder kennen — Natur, Kultur, Schule!",dur:"30 Min",mode:"whole",keys:1,nrg:6,embed:{type:"pdf",label:"Präsentation"},inst:"🗺️ TANSANIA ENTDECKEN!\n\nGemeinsame Präsentation über das Land eurer Partner-Kinder:\n\n🌍 Was wir lernen:\n• Wo liegt Tansania? (Ostafrika, am Indischen Ozean)\n• Natur: Kilimandscharo, Serengeti, Sansibar\n• Kultur: Über 120 verschiedene Sprachen!\n• Schule: Wie sieht ein Schultag in Kayanga aus?\n• Alltag: Was essen, spielen, machen Kinder dort?\n\n💬 Danach besprechen:\n→ Was hat euch am meisten überrascht?\n→ Was wollt ihr die Kinder morgen im Call fragen?\n\n⏱ 30 Minuten",requires:[]},
      {id:"k2-2",title:"Spiel-Bootcamp",icon:"🏃",desc:"Letzte Übung — bereitet eure Spielvorstellung für den Videocall vor!",dur:"25 Min",mode:"groups",keys:1,nrg:8,embed:{type:"none"},inst:"🏃 SPIEL-BOOTCAMP!\n\n⏰ In 25 Minuten müsst ihr bereit sein für den Videocall!\n\n📋 Checkliste für jede Gruppe:\n\n1. Wählt 2 Presenter die das Spiel im Call vorstellen\n2. Übt die Erklärung LAUT — so als wärt ihr im Call\n3. Spielt das Spiel einmal kurz durch als Vorführung\n4. Sind alle Materialien bereit die ihr zeigen wollt?\n5. Probe-Durchlauf: Stellt euch vor ihr erklärt es Kindern die kein Deutsch sprechen!\n\n💡 Tipps:\n• Langsam und deutlich sprechen\n• Einfache Wörter benutzen\n• Zeigt viel mit Händen und Bewegungen\n• Lächeln nicht vergessen! 😊\n\n⏱ 25 Minuten",requires:["k2-1"]},
      {id:"k2-3",title:"📹 LIVE: Tansania-Call!",icon:"📹",desc:"Jetzt trefft ihr die Kinder aus Kayanga live im Videocall!",dur:"50 Min",mode:"whole",keys:2,nrg:15,embed:{type:"link",url:"https://meet.google.com",label:"📹 Videocall starten"},inst:"📹 LIVE-VIDEOCALL MIT TANSANIA!\n\n🔴 Die Kinder aus Kayanga sind live zugeschaltet!\n\n📋 Ablauf:\n1. Begrüßung auf Swahili: 'Jambo!' (5 Min)\n2. Gegenseitige Vorstellung (10 Min)\n3. WIR zeigen UNSER Pausenspiel (10 Min)\n4. TANSANIA zeigt IHR Spiel (10 Min)\n5. Fragen & Austausch (10 Min)\n6. Verabschiedung: 'Kwa heri!' (5 Min)\n\n⚠️ Regeln:\n• Mikrofon AUS wenn ihr nicht sprecht\n• Aufzeigen wenn ihr etwas sagen wollt\n• Freundlich und neugierig sein!\n\n⏱ 50 Minuten — VIEL SPASS!",requires:["k2-1","k2-2"],requiresWahl:1}
    ],
    star:[
      {id:"s2-1",title:"Reflexions-Tagebuch",icon:"📓",desc:"Schreibt auf, was euch am Videocall am meisten beeindruckt hat!",dur:"20 Min",mode:"groups",split:true,gold:4,nrg:5,unlockAfterKey:1,inst:"📓 REFLEXION NACH DEM CALL\n\nSchreibt in euer Tagebuch:\n\n1. Was hat euch am meisten ÜBERRASCHT?\n2. Was war ÄHNLICH wie bei euch in Berlin?\n3. Was war ANDERS als erwartet?\n4. Was wollt ihr beim NÄCHSTEN Call fragen?\n5. Zeichnet euren LIEBLINGS-MOMENT aus dem Call!\n\n⏱ 20 Minuten"},
      {id:"s2-2",title:"Tansania-Experten",icon:"🧭",desc:"Erstellt einen Steckbrief mit mindestens 10 Fakten über Tansania!",dur:"25 Min",mode:"groups",split:true,gold:4,nrg:7,unlockAfterKey:1,inst:"🧭 TANSANIA-STECKBRIEF\n\n📋 Sammelt mindestens 10 Fakten:\n\n• Hauptstadt: ?\n• Einwohner: ?\n• Sprachen: ?\n• Berühmte Tiere: ?\n• Typisches Essen: ?\n• Wie sieht ein Schultag aus?\n• Welche Spiele spielen Kinder?\n• Berühmte Orte: ?\n• Wetter/Klima: ?\n• Was noch? Findet mehr!\n\n🎨 Gestaltet den Steckbrief schön — er kommt an die Wand!\n\n⏱ 25 Minuten"},
      {id:"s2-3",title:"Brief nach Tansania",icon:"✉️",desc:"Schreibt einen persönlichen Brief für die Kinder in Kayanga!",dur:"25 Min",mode:"groups",split:true,gold:3,nrg:6,unlockAfterKey:1,inst:"✉️ BRIEF NACH TANSANIA\n\nSchreibt einen echten Brief an die Kinder in Kayanga!\n\n📝 Was reinkommt:\n• Stellt euch vor (Name, Alter, Hobbys)\n• Erzählt von eurer Schule und eurem Stadtteil\n• Was macht ihr gerne in der Freizeit?\n• Stellt eine Frage an die Kinder in Kayanga\n• Ein Wunsch für sie\n\n🎨 Malt auch ein Bild dazu!\n\n💌 Die Briefe werden wirklich nach Tansania geschickt!\n\n⏱ 25 Minuten"},
      {id:"s2-4",title:"Swahili-Crashkurs",icon:"🗣️",desc:"Lernt 10 wichtige Wörter auf Swahili und baut Sätze!",dur:"20 Min",mode:"whole",gold:4,nrg:4,unlockAfterKey:2,inst:"🗣️ SWAHILI LERNEN!\n\n📖 Diese 10 Wörter lernen wir:\n\nJambo = Hallo\nAsante = Danke\nKaribu = Willkommen\nRafiki = Freund\nShule = Schule\nMaji = Wasser\nChakula = Essen\nMchezo = Spiel\nWatoto = Kinder\nAmani = Frieden\n\n🎯 Challenge: Baut mindestens 3 kleine Sätze!\nBeispiel: 'Jambo Rafiki!' = 'Hallo Freund!'\n\n🗣️ Übt die Aussprache laut!\n\n⏱ 20 Minuten"},
      {id:"s2-5",title:"Vergleichs-Detektive",icon:"🔍",desc:"Berlin vs. Kayanga — findet Gemeinsamkeiten und Unterschiede!",dur:"20 Min",mode:"groups",split:true,gold:4,nrg:6,unlockAfterKey:2,inst:"🔍 DETEKTIV-AUFTRAG!\n\nVergleicht Berlin und Kayanga:\n\n✅ Findet 10 Dinge die GLEICH sind\n❌ Findet 5 Dinge die ANDERS sind\n\n💡 Denkt auch an den Videocall!\n\n📝 Schreibt alles in eine Tabelle:\nGLEICH | ANDERS\n\n⏱ 20 Minuten"}
    ]
  },
  {id:3,name:"Mittwoch",sub:"Game Design Lab",emoji:"🎮",col:"#9B5DE5",bg:"linear-gradient(135deg,#9B5DE5,#C084FC)",
    key:[
      {id:"k3-1",title:"🎮 Game Design Lab",icon:"🎮",desc:"Designt euer eigenes Spiel auf Papier — dann baut es die KI!",dur:"90 Min",mode:"groups",keys:2,nrg:20,embed:{type:"none"},inst:"🎮 GAME DESIGN LAB — EUER EIGENES SPIEL!\n\nHeute baut ihr ein echtes Videospiel! In 3 Phasen:\n\n📝 PHASE 1 — DESIGN (40 Min):\n• Bekommt das Game-Design-Template\n• Füllt es aus: Name, Spielfigur, Ziel, Gegner, Level\n• ZEICHNET den Spielbildschirm\n• Schreibt die Regeln auf\n\n🤖 PHASE 2 — VIBE CODING (30 Min):\n• Fotografiert euer Template\n• Die KI baut daraus ein echtes Spiel!\n• Testet es sofort am Computer\n• Gebt der KI Feedback!\n\n✨ PHASE 3 — POLISH (20 Min):\n• Letzte Verbesserungen\n• Macht es spielbereit für das Spiele-Festival!\n\n📸 WICHTIG: Fotografiert euer Template!\n\n⏱ 90 Minuten — das wird MEGA!",requires:[]},
      {id:"k3-2",title:"Tansania-Spiel draußen!",icon:"🏃‍♂️",desc:"Spielt das Pausenspiel aus Tansania und entwickelt es weiter!",dur:"40 Min",mode:"whole",keys:1,nrg:10,embed:{type:"none"},inst:"🏃‍♂️ AB NACH DRAUSSEN!\n\nDie Kinder aus Tansania haben euch ihr Pausenspiel gezeigt — jetzt spielen WIR es!\n\n📋 Ablauf:\n\n1. Regeln lernen (5 Min)\n2. Ausprobieren (15 Min)\n3. Verbesserungen besprechen (10 Min)\n4. Nochmal spielen mit neuen Ideen (10 Min)\n\n📝 Notiert eure Verbesserungsideen!\n\n⏱ 40 Minuten",requires:["k3-1"]}
    ],
    star:[],
    project:{
      title:"🚀 PROJEKT-PHASE STARTET!",
      sub:"Ab jetzt arbeitet ihr in Gruppen bis Freitag 11:00 Uhr!",
      groups:[
        {id:"pg-poster",name:"Poster-Crew",icon:"🎨",desc:"Erstellt ein großes Kinderrechte-Poster (A2 oder größer)!",gold:10,color:"#FF6B35",dur:"Bis Fr 11:00",tasks:"🎨 POSTER-CREW — AUFGABE\n\nIhr erstellt ein großes Poster über Kinderrechte!\n\n📝 Format: Mindestens A2\n\n📋 Was drauf muss:\n• Titel: Kinderrechte / Haki za Watoto\n• Mindestens 5 wichtige Kinderrechte mit Bildern\n• Was habt ihr diese Woche gelernt?\n• Die Verbindung Berlin ↔ Tansania zeigen\n• Bunt, kreativ, GROSS!\n\n⏰ Deadline: Freitag 11:00 Uhr!"},
        {id:"pg-cospaces",name:"CoSpaces-Team",icon:"🌐",desc:"Baut eine virtuelle 3D-Welt zum Thema Kinderrechte!",gold:10,color:"#9B5DE5",dur:"Bis Fr 11:00",tasks:"🌐 COSPACES-TEAM — AUFGABE\n\nIhr baut eine virtuelle 3D-Welt in CoSpaces!\n\n💻 Was die Welt zeigen soll:\n• Thema: Kinderrechte weltweit\n• Berlin-Szene und Tansania-Szene\n• Interaktive Elemente\n• Infotafeln mit Fakten\n\n⏰ Deadline: Freitag 11:00 Uhr!"}
      ]
    }
  },
  {id:4,name:"Donnerstag",sub:"Projekt-Power",emoji:"🛠️",col:"#F15BB5",bg:"linear-gradient(135deg,#F15BB5,#FF85C8)",
    key:[
      {id:"k4-1",title:"Projekt-Power!",icon:"⚒️",desc:"Heute wird an den Projekten gearbeitet — morgen ist Showtime!",dur:"Ganzer Tag",mode:"groups",keys:1,nrg:20,embed:{type:"none"},inst:"⚒️ PROJEKT-POWER-TAG!\n\nHeute habt ihr den ganzen Tag um eure Projekte fertig zu machen!\n\n📋 POSTER-CREW — Checkliste:\n☐ Poster ist komplett und bunt\n☐ Alle wichtigen Infos drauf\n☐ Berlin-Tansania-Verbindung sichtbar\n☐ Präsentation geübt (5 Min pro Gruppe)\n☐ Jeder sagt mindestens 1 Satz\n\n📋 COSPACES-TEAM — Checkliste:\n☐ Alle Szenen fertig gebaut\n☐ Interaktive Elemente funktionieren\n☐ Texte sind fehlerfrei\n☐ Präsentation geübt\n\n⏰ Deadline: Morgen (Freitag) 11:00 Uhr!",requires:[]}
    ],
    star:[
      {id:"s4-1",title:"Übungs-Pitch",icon:"🎤",desc:"Übt eure Präsentation — max. 5 Min pro Gruppe, jeder sagt was!",dur:"20 Min",mode:"groups",split:true,gold:5,nrg:5,unlockAfterKey:1,inst:"🎤 PROBE-PITCH!\n\nÜbt eure Präsentation so, wie ihr sie morgen halten werdet!\n\n📋 Regeln:\n• Maximal 5 Minuten pro Gruppe\n• JEDER sagt mindestens einen Satz\n• Laut und deutlich sprechen!\n• Blickkontakt zum Publikum\n\n⏱ 20 Minuten"},
      {id:"s4-2",title:"Projekt-Booster",icon:"🚀",desc:"Letzter Check — findet 3 Dinge die ihr noch verbessern könnt!",dur:"15 Min",mode:"groups",split:true,gold:4,nrg:4,unlockAfterKey:1,inst:"🚀 BOOSTER-CHECK!\n\nNehmt euer Projekt genau unter die Lupe:\n\n🔍 Beantwortet diese Fragen:\n1. Was fehlt noch?\n2. Was können wir noch schöner machen?\n3. Gibt es ein Überraschungs-Element?\n\n🎯 Ziel: Macht euer Projekt UNVERGESSLICH!\n\n⏱ 15 Minuten"},
      {id:"s4-3",title:"Kinderrechte weltweit",icon:"🌎",desc:"Untersucht 5 Länder: Wie steht es dort um Kinderrechte?",dur:"25 Min",mode:"groups",split:true,gold:4,nrg:7,unlockAfterKey:1,inst:"🌎 WELT-CHECK: KINDERRECHTE IN 5 LÄNDERN\n\n📋 Wählt 5 verschiedene Länder und untersucht:\n\n❓ Für jedes Land:\n• Gehen ALLE Kinder zur Schule?\n• Dürfen alle Kinder spielen?\n• Gibt es Kinderarbeit?\n• Werden Mädchen und Jungen gleich behandelt?\n\n📊 Erstellt eine Tabelle!\n\n⏱ 25 Minuten"}
    ]
  },
  {id:5,name:"Freitag",sub:"Showtime!",emoji:"🏆",col:"#FFD166",bg:"linear-gradient(135deg,#FFD166,#FFE49A)",closeQuiz:true,
    key:[
      {id:"k5-1",title:"🎮 Spiele-Festival!",icon:"🎮",desc:"Spielt ALLE Spiele — die aus Tansania und eure eigenen!",dur:"45 Min",mode:"whole",keys:1,nrg:12,embed:{type:"none"},inst:"🎮 SPIELE-FESTIVAL!\n\nHeute testen wir ALLE Spiele!\n\n📋 Ablauf:\n\n1. Tansania-Spiele spielen (15 Min)\n2. Eigene Videospiele testen (15 Min)\n3. Feedback-Runde (15 Min)\n\n🏆 Am Ende: Abstimmung über das beste Spiel!\n\n⏱ 45 Minuten",requires:[]},
      {id:"k5-2",title:"📹 Abschluss-Call!",icon:"📹",desc:"Letzter Videocall — zeigt eure Projekte den Kindern in Tansania!",dur:"40 Min",mode:"whole",keys:1,nrg:12,embed:{type:"link",url:"https://meet.google.com",label:"📹 Call starten"},inst:"📹 ABSCHLUSS-VIDEOCALL MIT TANSANIA!\n\n🔴 Letztes Treffen mit den Kindern aus Kayanga!\n\n📋 Ablauf:\n1. Begrüßung: 'Jambo! Habari?' (5 Min)\n2. Spiele-Feedback austauschen (10 Min)\n3. Projekte zeigen (10 Min)\n4. Was haben wir gelernt? (10 Min)\n5. Verabschiedung: 'Asante sana! Kwa heri!' (5 Min)\n\n⏱ 40 Minuten",requires:["k5-1"]},
      {id:"k5-3",title:"🎤 Die große Show!",icon:"🎤",desc:"Präsentiert eure Projekte — das ist euer großer Moment!",dur:"30 Min",mode:"whole",keys:2,nrg:10,embed:{type:"none"},inst:"🎤 DIE GROSSE SHOW — SHOWTIME!\n\n🌟 Das ist EUER Moment!\n\n📋 Pro Gruppe: 5-7 Minuten\n\n🗣️ Was ihr zeigen/erzählen sollt:\n1. Was ist euer Projekt?\n2. Was habt ihr diese Woche gelernt?\n3. Was war euer Highlight?\n4. Was wünscht ihr euch für Kinder weltweit?\n5. Eine Sache die euch für immer in Erinnerung bleibt\n\n🏆 Ihr seid WELTVERBINDER!\n\n⏱ 30 Minuten",requires:["k5-2"],requiresWahl:1}
    ],
    star:[
      {id:"s5-1",title:"Wunsch-Wand",icon:"💫",desc:"Schreibt eure Wünsche für alle Kinder der Welt auf bunte Zettel!",dur:"15 Min",mode:"whole",gold:3,nrg:3,unlockAfterKey:1,inst:"💫 WUNSCH-WAND\n\nSchreibt auf bunte Zettel:\n\n🟡 Ein Wunsch für die Kinder in Tansania\n🟢 Ein Wunsch für ALLE Kinder der Welt\n🔵 Ein Wunsch für euch selbst\n\n📌 Klebt eure Zettel an die große Wunsch-Wand!\n\n⏱ 15 Minuten"},
      {id:"s5-2",title:"Weltverbinder-Brief",icon:"✉️",desc:"Schreibt einen letzten Brief an die Kinder in Kayanga!",dur:"20 Min",mode:"groups",split:true,gold:4,nrg:5,unlockAfterKey:1,inst:"✉️ ABSCHLUSS-BRIEF AN KAYANGA\n\nDas ist euer letzter Brief an die Kinder in Tansania!\n\n📝 Schreibt über:\n• Was war das BESTE Erlebnis der Woche?\n• Was habt ihr Neues gelernt?\n• Was wünscht ihr den Kindern in Kayanga?\n• Wollt ihr in Kontakt bleiben?\n\n💌 Dieser Brief wird wirklich nach Tansania geschickt!\n\n⏱ 20 Minuten"}
    ]
  }
];

// ═══════ CSS ═══════
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=Fredoka:wght@400;500;600;700&family=Baloo+2:wght@500;600;700;800&display=swap');
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
@keyframes popIn{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes glow{0%,100%{box-shadow:0 0 15px rgba(255,220,100,.2)}50%{box-shadow:0 0 35px rgba(255,220,100,.5)}}
@keyframes cardPop{0%{transform:scale(1)}25%{transform:scale(1.08)}50%{transform:scale(.97)}100%{transform:scale(1)}}
@keyframes confDrop{0%{transform:translateY(-30px)rotate(0);opacity:1}100%{transform:translateY(100vh)rotate(720deg);opacity:0}}
@keyframes goldFloat{0%{opacity:1;transform:translate(-50%,-50%)scale(1)}100%{opacity:0;transform:translate(-50%,-50%)translateY(-60px)scale(1.6)}}
@keyframes energyWarn{0%,100%{opacity:.7}50%{opacity:1}}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes slideRight{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:translateX(0)}}
@keyframes bounceIn{0%{transform:scale(0)}50%{transform:scale(1.15)}70%{transform:scale(.95)}100%{transform:scale(1)}}
.mc{transition:all .25s cubic-bezier(.175,.885,.32,1.275)}.mc:hover{transform:translateY(-5px)scale(1.03)!important;box-shadow:0 8px 25px rgba(0,0,0,.4)!important}
*{box-sizing:border-box;margin:0;padding:0}body{margin:0;overflow-x:hidden;background:#0B0D1A}
::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:rgba(255,255,255,.15);border-radius:4px}
`;

// ═══════ SMALL COMPONENTS ═══════
function Confetti({on}){const[p,setP]=useState([]);useEffect(()=>{if(!on)return;const c=['#FF6B35','#00B4D8','#9B5DE5','#F15BB5','#FFD166','#00F5D4'];setP(Array.from({length:70},(_,i)=>({i,x:20+Math.random()*60,c:c[i%6],d:Math.random()*.5,dur:1.5+Math.random()*2,s:6+Math.random()*12,br:Math.random()>.5?'50%':'2px'})));const t=setTimeout(()=>setP([]),4000);return ()=>clearTimeout(t)},[on]);if(!p.length)return null;return (<div style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:10000}}>{p.map(x=><div key={x.i} style={{position:'absolute',left:x.x+'%',top:-30,width:x.s,height:x.s,background:x.c,borderRadius:x.br,animation:`confDrop ${x.dur}s ease-in ${x.d}s forwards`}}/>)}</div>)}
function Ctr({value,size=24,color='#FFF'}){const[d,setD]=useState(0);const prev=useRef(0);useEffect(()=>{const s=prev.current,df=value-s;if(!df){setD(value);return}let f=0;const go=()=>{f++;setD(Math.round(s+(df*f)/12));if(f<12)requestAnimationFrame(go);else prev.current=value};go()},[value]);return (<span style={{fontSize:size,fontWeight:800,color,fontFamily:"'Baloo 2',cursive",textShadow:'0 2px 8px rgba(0,0,0,.3)'}}>{d}</span>)}
function GoldPop({show}){if(!show)return null;return (<div style={{position:'fixed',top:'50%',left:'50%',fontSize:64,animation:'goldFloat 1.2s ease-out forwards',zIndex:9999,pointerEvents:'none',filter:'drop-shadow(0 0 20px rgba(255,209,102,.6))'}}>🪙</div>)}

function EnergyBar({energy,max}){const pct=Math.max(0,Math.min(100,(energy/max)*100));const col=pct>60?'#00F5D4':pct>40?'#FFD166':'#FF4444';
  return (<div style={{display:'flex',alignItems:'center',gap:6,background:'rgba(0,0,0,.3)',borderRadius:12,padding:'4px 10px',border:'2px solid rgba(255,255,255,.1)'}}>
    <span style={{fontSize:18,animation:pct<40?'energyWarn .8s infinite':'none'}}>⚡</span>
    <div style={{width:90,height:12,background:'rgba(0,0,0,.4)',borderRadius:8,overflow:'hidden',border:'1px solid rgba(255,255,255,.1)'}}>
      <div style={{height:'100%',borderRadius:8,background:`linear-gradient(90deg,${col},${col}88)`,width:pct+'%',transition:'all .8s ease',boxShadow:pct<40?'0 0 10px #FF4444':'none'}}/>
    </div>
    <span style={{fontSize:12,color:'white',fontWeight:700,fontFamily:"'Baloo 2'",minWidth:32}}>{Math.round(pct)}%</span>
  </div>)}

// ——— QUIZ ———
function Quiz({quiz,dayCol,onDone}){
  const[qi,setQi]=useState(0);const[sc,setSc]=useState(0);const[sel,setSel]=useState(null);const[sh,setSh]=useState(false);const[fin,setFin]=useState(false);const[str,setStr]=useState(0);
  const q=quiz.qs[qi],tot=quiz.qs.length,ge=Math.max(2,Math.floor(sc*.7)),lt=['A','B','C','D'];
  const pick=(i)=>{if(sel!==null)return;setSel(i);setSh(true);if(i===q.c||q.c===-1){setSc(s=>s+1);setStr(s=>s+1);SND.correct()}else{setStr(0);SND.wrong()}setTimeout(()=>{if(qi<tot-1){setQi(j=>j+1);setSel(null);setSh(false)}else{setFin(true);SND.fanfare()}},1500)};
  if(fin) return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#1A1040)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Fredoka'"}}>
    <div style={{textAlign:'center',animation:'popIn .6s',maxWidth:520,padding:24}}>
      <div style={{fontSize:90,marginBottom:16,animation:'floatY 3s ease-in-out infinite'}}>{sc>=8?'🏆':sc>=5?'⭐':'💪'}</div>
      <h2 style={{fontSize:42,color:'white',fontFamily:"'Lilita One'"}}>Quiz geschafft!</h2>
      <div style={{fontSize:64,fontFamily:"'Baloo 2'",color:'white',margin:'8px 0',fontWeight:800}}>{sc}<span style={{fontSize:28,color:'rgba(255,255,255,.4)'}}>/{tot}</span></div>
      <div style={{background:'linear-gradient(135deg,rgba(255,209,102,.2),rgba(255,107,53,.15))',borderRadius:20,padding:'16px 28px',display:'inline-flex',alignItems:'center',gap:12,marginBottom:28,border:'2px solid rgba(255,209,102,.3)'}}><span style={{fontSize:36}}>🪙</span><span style={{fontSize:28,fontWeight:800,color:'#FFD166',fontFamily:"'Baloo 2'"}}>+{ge} Gold!</span></div><br/>
      <button onClick={()=>{SND.click();onDone(ge)}} style={{background:'linear-gradient(135deg,#FFD166,#FF6B35)',color:'#0B0D1A',border:'none',padding:'18px 50px',fontSize:24,fontWeight:800,borderRadius:22,cursor:'pointer',fontFamily:"'Baloo 2'",boxShadow:'0 6px 25px rgba(255,107,53,.5)'}}>Weiter! →</button>
    </div></div>);
  return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#151030)',fontFamily:"'Fredoka'",display:'flex',flexDirection:'column'}}>
    <div style={{padding:'14px 24px',display:'flex',justifyContent:'space-between',alignItems:'center',background:'rgba(0,0,0,.3)',borderBottom:'2px solid rgba(255,255,255,.08)'}}>
      <div style={{display:'flex',alignItems:'center',gap:10}}><span style={{fontSize:28}}>🧠</span><div><div style={{fontSize:16,fontWeight:700,color:'white',fontFamily:"'Lilita One'"}}>{quiz.title}</div><div style={{fontSize:11,color:'rgba(255,255,255,.5)'}}>{quiz.sub}</div></div></div>
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        {str>=3&&<div style={{background:'linear-gradient(135deg,#FF6B35,#F15BB5)',borderRadius:12,padding:'5px 12px',color:'white',fontWeight:800,fontSize:14,fontFamily:"'Baloo 2'",animation:'cardPop .5s'}}>🔥 {str}x</div>}
        <div style={{background:'rgba(255,255,255,.1)',borderRadius:12,padding:'6px 14px',fontSize:16,fontWeight:700,color:'white',fontFamily:"'Baloo 2'"}}>{qi+1}/{tot}</div>
        <div style={{background:'rgba(0,245,212,.15)',borderRadius:12,padding:'6px 14px',fontSize:16,fontWeight:700,color:'#00F5D4',fontFamily:"'Baloo 2'"}}>✔ {sc}</div>
      </div></div>
    <div style={{height:6,background:'rgba(255,255,255,.08)'}}><div style={{height:'100%',background:dayCol||'#FFD166',width:`${((qi+1)/tot)*100}%`,transition:'width .5s',borderRadius:3}}/></div>
    <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
      <div style={{maxWidth:700,width:'100%',animation:'slideUp .35s'}} key={qi}>
        <div style={{fontSize:14,color:'rgba(255,255,255,.35)',marginBottom:8,letterSpacing:3,fontWeight:600}}>FRAGE {qi+1}</div>
        <h2 style={{fontSize:32,marginBottom:28,fontFamily:"'Lilita One'",color:'white'}}>{q.q}</h2>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          {q.o.map((opt,idx)=>{const isT=sel===idx,isR=idx===q.c||q.c===-1;let bg='rgba(255,255,255,.08)',bd='rgba(255,255,255,.12)',cl='white';
            if(sh&&isT&&isR){bg='rgba(0,245,212,.2)';bd='#00F5D4';cl='#00F5D4'}else if(sh&&isT&&!isR){bg='rgba(255,68,68,.2)';bd='#FF4444';cl='#FF4444'}else if(sh&&isR){bg='rgba(0,245,212,.08)';bd='rgba(0,245,212,.3)'}
            return (<button key={idx} onClick={()=>pick(idx)} disabled={sel!==null} style={{background:bg,border:`3px solid ${bd}`,borderRadius:18,padding:'16px 20px',cursor:sel!==null?'default':'pointer',textAlign:'left',color:cl,fontSize:18,fontWeight:600,fontFamily:"'Fredoka'",transition:'all .2s',display:'flex',alignItems:'center',gap:12}}>
              <span style={{width:40,height:40,borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',background:isT?(sh?(isR?'#00F5D4':'#FF4444'):dayCol||'#FFD166'):'rgba(255,255,255,.1)',color:isT?'#0B0D1A':'rgba(255,255,255,.5)',fontWeight:800,fontSize:16,flexShrink:0,fontFamily:"'Baloo 2'"}}>{lt[idx]}</span>{opt}
            </button>)})}
        </div>
        {sh&&<div style={{textAlign:'center',marginTop:20,animation:'popIn .3s',fontSize:30,fontFamily:"'Lilita One'"}}>{(sel===q.c||q.c===-1)?(q.fun?'🎉 ALLE RICHTIG! 🎉':'✅ RICHTIG!'):'❌ Knapp daneben!'}</div>}
      </div></div></div>)}

// ——— ENERGIZER (with music!) ———
function EnergizerScreen({onDone}){
  const[pk,setPk]=useState(null);const[run,setRun]=useState(false);const[tmr,setTmr]=useState(0);
  useEffect(()=>{if(!run||tmr<=0)return;const t=setTimeout(()=>setTmr(s=>s-1),1000);return ()=>clearTimeout(t)},[run,tmr]);
  // start/stop energizer music when running
  useEffect(()=>{if(run){SND.startEnergizerMusic()}return ()=>{SND.stopEnergizerMusic()}},[run]);
  const r3=useRef([...ENERGIZERS].sort(()=>Math.random()-.5).slice(0,3)).current;
  if(!pk) return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#1A0A2E)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Fredoka'",padding:24}}>
    <div style={{textAlign:'center',maxWidth:620,animation:'popIn .5s'}}>
      <div style={{fontSize:80,marginBottom:16,animation:'floatY 3s ease-in-out infinite'}}>⚡</div>
      <h2 style={{fontSize:38,fontFamily:"'Lilita One'",color:'white',marginBottom:4}}>ENERGIZER-ZEIT!</h2>
      <p style={{fontSize:18,color:'rgba(255,255,255,.6)',marginBottom:28}}>Wählt eine Aktivität!</p>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        {r3.map(e=>(<div key={e.id} className="mc" onClick={()=>{SND.click();setPk(e);setTmr(parseInt(e.dur)*60||300)}} style={{background:'linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.03))',border:'3px solid rgba(255,209,102,.2)',borderRadius:22,padding:'18px 24px',cursor:'pointer',display:'flex',alignItems:'center',gap:16,textAlign:'left'}}>
          <div style={{width:60,height:60,borderRadius:16,background:'linear-gradient(135deg,rgba(255,209,102,.2),rgba(255,107,53,.15))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,flexShrink:0}}>{e.icon}</div>
          <div><div style={{fontSize:20,fontWeight:700,color:'white',fontFamily:"'Lilita One'"}}>{e.name}</div><div style={{fontSize:14,color:'rgba(255,255,255,.6)',marginTop:2}}>{e.desc}</div><div style={{fontSize:12,color:'rgba(255,255,255,.35)',marginTop:4}}>⏱ {e.dur}</div></div>
        </div>))}</div></div></div>);
  return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#1A0A2E)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Fredoka'",padding:24}}>
    <div style={{textAlign:'center',maxWidth:520,animation:'popIn .4s'}}>
      <div style={{fontSize:90,marginBottom:20,animation:run?'shake .4s ease-in-out infinite':'floatY 3s ease-in-out infinite'}}>{pk.icon}</div>
      <h2 style={{fontSize:34,fontFamily:"'Lilita One'",color:'white',marginBottom:10}}>{pk.name}</h2>
      <p style={{fontSize:18,color:'rgba(255,255,255,.7)',marginBottom:28,lineHeight:1.6}}>{pk.desc}</p>
      {run?(<div><div style={{fontSize:72,fontFamily:"'Baloo 2'",fontWeight:800,color:tmr<=10?'#FF4444':'#00F5D4',marginBottom:24,animation:tmr<=10?'energyWarn .5s infinite':'none'}}>{Math.floor(tmr/60)}:{String(tmr%60).padStart(2,'0')}</div>
        {run&&<div style={{fontSize:13,color:'rgba(255,255,255,.3)',marginBottom:12}}>🎵 Musik läuft...</div>}
        <button onClick={()=>{SND.stopEnergizerMusic();SND.success();onDone()}} style={{background:'linear-gradient(135deg,#00F5D4,#00B4D8)',color:'#0B0D1A',border:'none',padding:'16px 40px',fontSize:22,fontWeight:800,borderRadius:20,cursor:'pointer',fontFamily:"'Baloo 2'"}}>⚡ Energie geladen! Weiter!</button></div>
      ):(<button onClick={()=>{SND.click();setRun(true)}} style={{background:'linear-gradient(135deg,#FFD166,#FF6B35)',color:'#0B0D1A',border:'none',padding:'20px 52px',fontSize:26,fontWeight:800,borderRadius:24,cursor:'pointer',fontFamily:"'Baloo 2'",boxShadow:'0 6px 30px rgba(255,107,53,.5)',animation:'glow 2s infinite'}}>LOS GEHT'S! 🚀</button>)}
    </div></div>)}

// ——— LERNKARTEN ———
function LernkartenScreen({onDone}){
  const[ci,setCi]=useState(0);const[fl,setFl]=useState(false);const tot=LERNKARTEN.length;const cd=LERNKARTEN[ci];
  const nxt=()=>{if(ci<tot-1){setCi(i=>i+1);setFl(false)}else onDone()};
  return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#0A1628)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Fredoka'",padding:24}}>
    <div style={{textAlign:'center',maxWidth:600,width:'100%'}}>
      <h2 style={{fontSize:32,fontFamily:"'Lilita One'",color:'white',marginBottom:4}}>📚 Wichtige Wörter</h2>
      <p style={{fontSize:14,color:'rgba(255,255,255,.4)',marginBottom:4}}>Begriffe die euch diese Woche begegnen werden!</p>
      <div style={{fontSize:16,color:'rgba(255,255,255,.4)',marginBottom:24}}>Karte {ci+1} von {tot}</div>
      <div style={{display:'flex',justifyContent:'center',gap:8,marginBottom:24}}>{LERNKARTEN.map((_,i)=><div key={i} style={{width:i===ci?32:10,height:10,borderRadius:6,background:i<ci?'#00F5D4':i===ci?cd.color:'rgba(255,255,255,.12)',transition:'all .3s'}}/>)}</div>
      <div onClick={()=>{if(!fl){setFl(true);SND.flip()}}} style={{background:fl?'linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.05))':`linear-gradient(135deg,${cd.color}22,${cd.color}08)`,border:`3px solid ${fl?'rgba(255,255,255,.15)':cd.color+'44'}`,borderRadius:28,padding:'40px 32px',cursor:fl?'default':'pointer',minHeight:220,display:'flex',alignItems:'center',justifyContent:'center',transition:'all .4s',marginBottom:24,animation:'popIn .4s'}} key={ci}>
        {!fl?(<div style={{animation:'bounceIn .5s'}}><div style={{fontSize:64,marginBottom:16}}>{cd.icon}</div><div style={{fontSize:36,fontWeight:800,color:'white',fontFamily:"'Lilita One'",marginBottom:8}}>{cd.word}</div><div style={{fontSize:16,color:'rgba(255,255,255,.4)',animation:'pulse 2s infinite'}}>👆 Tippen!</div></div>
        ):(<div style={{animation:'popIn .3s'}}><div style={{fontSize:48,marginBottom:12}}>{cd.icon}</div><div style={{fontSize:24,fontWeight:800,color:cd.color,fontFamily:"'Lilita One'",marginBottom:12}}>{cd.word}</div><div style={{fontSize:20,color:'white',lineHeight:1.6,fontWeight:500}}>{cd.def}</div></div>)}
      </div>
      {fl&&<button onClick={()=>{SND.click();nxt()}} style={{background:`linear-gradient(135deg,${cd.color},${cd.color}CC)`,color:'white',border:'none',padding:'16px 44px',fontSize:22,fontWeight:800,borderRadius:20,cursor:'pointer',fontFamily:"'Baloo 2'",animation:'bounceIn .4s'}}>{ci<tot-1?'Nächste Karte →':'Fertig! Weiter! 🚀'}</button>}
    </div></div>)}

// ——— KENNENLERNEN SCREEN ———
function KennenlernenScreen({onDone}){
  const[act,setAct]=useState(null);const[started,setStarted]=useState(false);const[tmr,setTmr]=useState(0);
  useEffect(()=>{if(!started||tmr<=0)return;const t=setTimeout(()=>setTmr(s=>s-1),1000);return ()=>clearTimeout(t)},[started,tmr]);
  const r3=useRef([...KENNENLERNEN_ACTIVITIES].sort(()=>Math.random()-.5)).current;
  if(!act) return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#0A2040)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Fredoka'",padding:24}}>
    <div style={{textAlign:'center',maxWidth:620,animation:'popIn .5s'}}>
      <div style={{fontSize:80,marginBottom:16,animation:'floatY 3s ease-in-out infinite'}}>👋</div>
      <h2 style={{fontSize:38,fontFamily:"'Lilita One'",color:'white',marginBottom:4}}>KENNENLERNEN!</h2>
      <p style={{fontSize:18,color:'rgba(255,255,255,.6)',marginBottom:28}}>Zuerst lernen wir uns kennen! Wählt eine Aktivität:</p>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        {r3.map(a=>(<div key={a.id} className="mc" onClick={()=>{SND.click();setAct(a);setTmr(300)}} style={{background:'linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.03))',border:'3px solid rgba(0,180,216,.25)',borderRadius:22,padding:'18px 24px',cursor:'pointer',display:'flex',alignItems:'center',gap:16,textAlign:'left'}}>
          <div style={{width:60,height:60,borderRadius:16,background:'linear-gradient(135deg,rgba(0,180,216,.2),rgba(0,245,212,.15))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,flexShrink:0}}>{a.icon}</div>
          <div><div style={{fontSize:20,fontWeight:700,color:'white',fontFamily:"'Lilita One'"}}>{a.name}</div><div style={{fontSize:14,color:'rgba(255,255,255,.6)',marginTop:2}}>{a.desc}</div></div>
        </div>))}</div></div></div>);
  return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#0A2040)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Fredoka'",padding:24}}>
    <div style={{textAlign:'center',maxWidth:520,animation:'popIn .4s'}}>
      <div style={{fontSize:90,marginBottom:20,animation:started?'pulse 1.5s ease-in-out infinite':'floatY 3s ease-in-out infinite'}}>{act.icon}</div>
      <h2 style={{fontSize:34,fontFamily:"'Lilita One'",color:'white',marginBottom:10}}>{act.name}</h2>
      <p style={{fontSize:18,color:'rgba(255,255,255,.7)',marginBottom:16,lineHeight:1.6}}>{act.desc}</p>
      <div style={{background:'rgba(0,180,216,.1)',borderRadius:16,padding:'12px 20px',marginBottom:24,border:'2px solid rgba(0,180,216,.2)'}}>
        <p style={{fontSize:14,color:'#48CAE4',fontWeight:600}}>💡 {act.tip}</p>
      </div>
      {started?(<div>
        <div style={{fontSize:56,fontFamily:"'Baloo 2'",fontWeight:800,color:'#00F5D4',marginBottom:20}}>{Math.floor(tmr/60)}:{String(tmr%60).padStart(2,'0')}</div>
        <button onClick={()=>{SND.success();onDone()}} style={{background:'linear-gradient(135deg,#00F5D4,#00B4D8)',color:'#0B0D1A',border:'none',padding:'16px 40px',fontSize:22,fontWeight:800,borderRadius:20,cursor:'pointer',fontFamily:"'Baloo 2'"}}>✅ Fertig! Weiter geht's!</button>
      </div>):(<button onClick={()=>{SND.click();setStarted(true)}} style={{background:'linear-gradient(135deg,#00B4D8,#00F5D4)',color:'#0B0D1A',border:'none',padding:'20px 52px',fontSize:26,fontWeight:800,borderRadius:24,cursor:'pointer',fontFamily:"'Baloo 2'",boxShadow:'0 6px 30px rgba(0,180,216,.5)',animation:'glow 2s infinite'}}>LOS GEHT'S! 👋</button>)}
    </div></div>)}

// ——— WEEK OVERVIEW ———
function WeekOverviewScreen({onDone}){return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#0A1628)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Fredoka'",padding:24}}>
  <div style={{maxWidth:700,width:'100%',animation:'slideUp .5s'}}>
    <div style={{textAlign:'center',marginBottom:28}}><div style={{fontSize:52,marginBottom:8,animation:'floatY 3s ease-in-out infinite'}}>🗓️</div><h2 style={{fontSize:34,fontFamily:"'Lilita One'",color:'white'}}>Eure Woche</h2><p style={{fontSize:16,color:'rgba(255,255,255,.5)'}}>5 Tage voller Abenteuer!</p></div>
    <div style={{display:'flex',flexDirection:'column',gap:10}}>{WEEK_OV.map((w,i)=>(<div key={i} style={{background:`linear-gradient(135deg,${DAYS[i].col}18,${DAYS[i].col}08)`,border:`2px solid ${DAYS[i].col}33`,borderRadius:20,padding:'16px 22px',display:'flex',alignItems:'center',gap:16,animation:`slideRight .4s ease-out ${i*.1}s both`}}>
      <div style={{width:56,height:56,borderRadius:16,background:DAYS[i].bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,flexShrink:0}}>{w.emoji}</div>
      <div><div style={{fontSize:18,fontWeight:700,color:'white',fontFamily:"'Lilita One'"}}>{w.day}: {w.title}</div><div style={{fontSize:13,color:'rgba(255,255,255,.55)',marginTop:3}}>{w.items.join(' → ')}</div></div>
    </div>))}</div>
    <div style={{textAlign:'center',marginTop:28}}><button onClick={()=>{SND.click();onDone()}} style={{background:'linear-gradient(135deg,#FFD166,#FF6B35)',color:'#0B0D1A',border:'none',padding:'16px 48px',fontSize:22,fontWeight:800,borderRadius:20,cursor:'pointer',fontFamily:"'Baloo 2'",boxShadow:'0 6px 25px rgba(255,107,53,.4)'}}>Verstanden! Los geht's! 🚀</button></div>
  </div></div>)}

// ——— MISSION CARD ———
function MCard({m,type,dCol,isDone,isLocked,anim,i,onClick}){const isP=type==='project',isK=type==='key';
  return (<div className={isLocked?'':'mc'} onClick={()=>!isLocked&&onClick()} style={{background:isDone?'linear-gradient(135deg,rgba(0,245,212,.08),rgba(0,180,216,.04))':isLocked?'rgba(255,255,255,.02)':isP?`linear-gradient(135deg,${m.color}12,${m.color}06)`:'linear-gradient(135deg,rgba(255,255,255,.07),rgba(255,255,255,.03))',borderRadius:22,padding:'18px 20px',cursor:isLocked?'not-allowed':isDone?'default':'pointer',border:isDone?'3px solid rgba(0,245,212,.25)':isLocked?'3px solid rgba(255,255,255,.05)':anim?`3px solid ${dCol}`:isP?`3px solid ${m.color}33`:'3px solid rgba(255,255,255,.08)',position:'relative',overflow:'hidden',animation:anim?'cardPop .5s':`slideUp .35s ease-out ${i*.07}s both`,opacity:isLocked?.35:isDone?.6:1,filter:isLocked?'grayscale(.5)':'none'}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
      <div style={{fontSize:10,background:'rgba(255,255,255,.08)',borderRadius:8,padding:'3px 8px',color:'rgba(255,255,255,.5)',fontWeight:600}}>{m.mode==='whole'?'👥 Klasse':'👥 Gruppen'}{m.split?' · ✂️':''}</div>
      <div style={{background:isK?'linear-gradient(135deg,rgba(255,209,102,.2),rgba(255,107,53,.15))':isP?`${m.color}22`:'linear-gradient(135deg,rgba(0,180,216,.2),rgba(0,245,212,.1))',borderRadius:10,padding:'3px 10px',fontSize:12,fontWeight:800,color:isK?'#FFD166':isP?m.color:'#00F5D4',fontFamily:"'Baloo 2'"}}>{isK?`🔑 ${m.keys}`:`🪙 ${m.gold||0}`}</div>
    </div>
    <div style={{display:'flex',gap:14,alignItems:'flex-start'}}>
      <div style={{width:52,height:52,borderRadius:16,background:isDone?'rgba(0,245,212,.1)':isP?`${m.color}15`:'rgba(255,255,255,.06)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,flexShrink:0}}>{isLocked?'🔒':isDone?'✅':m.icon}</div>
      <div style={{flex:1}}><h4 style={{fontSize:16,fontWeight:700,margin:'0 0 4px',fontFamily:"'Fredoka'",color:isDone?'#00F5D4':'white'}}>{m.title||m.name}</h4><p style={{fontSize:13,color:'rgba(255,255,255,.5)',margin:0,lineHeight:1.4}}>{m.desc}</p>
        <div style={{display:'flex',gap:8,marginTop:6}}><span style={{fontSize:11,color:'rgba(255,255,255,.35)',fontWeight:600}}>⏱ {m.dur}</span>{m.nrg&&<span style={{fontSize:11,color:'rgba(255,107,53,.6)',fontWeight:600}}>⚡-{m.nrg}</span>}</div></div>
    </div>
    {isLocked&&<div style={{position:'absolute',inset:0,background:'rgba(0,0,0,.15)',borderRadius:20}}/>}
    {isDone&&<div style={{position:'absolute',inset:0,background:'rgba(0,0,0,.1)',borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center'}}><div style={{background:'rgba(0,245,212,.15)',borderRadius:14,padding:'8px 20px',color:'#00F5D4',fontWeight:800,fontFamily:"'Baloo 2'",fontSize:16}}>✅ Geschafft!</div></div>}
  </div>)}

// ═══════ MAIN APP ═══════
export default function App(){
  const[phase,setPhase]=useState('splash');
  const[aDay,setADay]=useState(0);
  const[unlocked,setUnlocked]=useState([0]);
  const[done,setDone]=useState(new Set());
  const[tKeys,setTKeys]=useState(0);
  const[gold,setGold]=useState(0);
  const[spent,setSpent]=useState(0);
  const[energy,setEnergy]=useState(100);
  const maxNrg=100;
  const[selM,setSelM]=useState(null);
  const[mType,setMType]=useState(null);
  const[conf,setConf]=useState(false);
  const[showB,setShowB]=useState(false);
  const[bi,setBi]=useState(0);
  const[bSel,setBSel]=useState(null);
  const[bSh,setBSh]=useState(false);
  const[bUsed,setBUsed]=useState(new Set());
  const[pop,setPop]=useState(null);
  const[gPop,setGPop]=useState(false);
  const[shop,setShop]=useState(false);
  const[bought,setBought]=useState({});
  const[qMode,setQMode]=useState(null);
  const[qDone,setQDone]=useState({o:false,c:false});
  const[pgDone,setPgDone]=useState(new Set());
  const[energizerMode,setEnergizerMode]=useState(null);
  const[music,setMusic]=useState(false);
  const[loaded,setLoaded]=useState(false);
  const[forcedE,setForcedE]=useState(false);

  const d=DAYS[aDay];
  const rk=d.key.reduce((s,m)=>s+(m.keys||0),0);
  const ek=d.key.reduce((s,m)=>done.has(m.id)?s+(m.keys||0):s,0);
  const dk=ek>=rk;
  const av=gold-spent;
  const bonus=BONUS_DATA[d.id]||[];

  // Count completed key and star missions for current day
  const doneKeyCount=d.key.filter(m=>done.has(m.id)).length;
  const doneStarCount=(d.star||[]).filter(s=>done.has(s.id)).length;
  // Bonus unlocks after 2 key missions + 1 star mission done
  const bonusUnlocked=doneKeyCount>=2&&doneStarCount>=1;

  // —— PERSISTENCE ——
  const doSave=useCallback(async()=>{
    await saveState({aDay,unlocked,done:[...done],tKeys,gold,spent,energy,qDone,pgDone:[...pgDone],bUsed:[...bUsed],bought,phase:phase==='dashboard'?'dashboard':phase})
  },[aDay,unlocked,done,tKeys,gold,spent,energy,qDone,pgDone,bUsed,bought,phase]);

  useEffect(()=>{if(loaded&&phase==='dashboard')doSave()},[done,gold,spent,energy,aDay,unlocked,qDone,pgDone,bUsed,bought,loaded,phase,doSave]);

  useEffect(()=>{
    (async()=>{
      const s=await loadState();
      if(s){
        if(s.aDay!==undefined)setADay(s.aDay);
        if(s.unlocked)setUnlocked(s.unlocked);
        if(s.done)setDone(new Set(s.done));
        if(s.tKeys!==undefined)setTKeys(s.tKeys);
        if(s.gold!==undefined)setGold(s.gold);
        if(s.spent!==undefined)setSpent(s.spent);
        if(s.energy!==undefined)setEnergy(s.energy);
        if(s.qDone)setQDone(s.qDone);
        if(s.pgDone)setPgDone(new Set(s.pgDone));
        if(s.bUsed)setBUsed(new Set(s.bUsed));
        if(s.bought)setBought(s.bought);
        if(s.phase==='dashboard')setPhase('dashboard');
      }
      setLoaded(true);
    })()
  },[]);

  // —— FORCED ENERGIZER at <40% ——
  useEffect(()=>{
    if(phase==='dashboard'&&energy<40&&energy>0&&!forcedE&&!energizerMode){
      SND.warn();setForcedE(true);
    }
  },[energy,phase,forcedE,energizerMode]);

  // —— LOCKING LOGIC ——
  // Key missions: sequential via requires[], plus requiresWahl check
  // Star missions: locked until their unlockAfterKey-th key mission is done
  // Bonus: locked until 2 key + 1 star done
  const isKeyLocked=(m)=>{
    if(m.requires&&m.requires.length){for(const r of m.requires){if(!done.has(r))return true}}
    if(m.requiresWahl){
      const sd=(d.star||[]).filter(s=>done.has(s.id)).length;
      if(sd<m.requiresWahl)return true;
    }
    return false;
  };
  const isStarLocked=(m)=>{
    const needed=m.unlockAfterKey||1;
    return doneKeyCount<needed;
  };

  const compM=useCallback((m,t)=>{
    if(done.has(m.id))return;setPop(m.id);SND.success();
    setTimeout(()=>{const n=new Set(done);n.add(m.id);setDone(n);if(t==='key')setTKeys(k=>k+(m.keys||0));const g=m.gold||0;if(g>0){setGold(s=>s+g);setGPop(true);SND.coin();setTimeout(()=>setGPop(false),1200)}if(m.nrg)setEnergy(e=>Math.max(0,e-m.nrg));setPop(null);
      const nk=d.key.reduce((s,x)=>n.has(x.id)?s+(x.keys||0):s,0);if(nk>=rk&&aDay<DAYS.length-1&&!unlocked.includes(aDay+1)){setConf(true);SND.unlock();setTimeout(()=>{setUnlocked(u=>[...u,aDay+1]);setConf(false)},2500)}
    },400);setSelM(null)},[done,d,aDay,rk,unlocked]);

  const compPG=(id,g)=>{if(pgDone.has(id))return;setPgDone(p=>{const n=new Set(p);n.add(id);return n});setGold(x=>x+g);setGPop(true);SND.success();SND.coin();setTimeout(()=>setGPop(false),1200)};
  const buyItem=(item)=>{if(av<item.cost)return;setSpent(s=>s+item.cost);setBought(b=>({...b,[item.id]:(b[item.id]||0)+1}));if(item.id==='sh1')setEnergizerMode('bought');SND.buy();setConf(true);setTimeout(()=>setConf(false),2000)};

  const Fonts=()=>(<><link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Fredoka:wght@400;500;600;700&family=Baloo+2:wght@500;600;700;800&display=swap" rel="stylesheet"/><style>{CSS}</style></>);

  // —— ROUTING ——
  if(qMode==='o')return (<><Fonts/><Quiz quiz={Q_OPEN} dayCol={d.col} onDone={g=>{SND.coin();setGold(s=>s+g);setQDone(x=>({...x,o:true}));setQMode(null)}}/></>);
  if(qMode==='c')return (<><Fonts/><Quiz quiz={Q_CLOSE} dayCol="#FFD166" onDone={g=>{SND.coin();SND.fanfare();setGold(s=>s+g);setQDone(x=>({...x,c:true}));setQMode(null);setConf(true);setTimeout(()=>setConf(false),4000)}}/></>);
  if(energizerMode)return (<><Fonts/><EnergizerScreen onDone={()=>{setEnergy(Math.min(maxNrg,energy+40));setEnergizerMode(null);setForcedE(false)}}/></>);

  // FORCED ENERGIZER OVERLAY
  if(forcedE&&phase==='dashboard')return (<><Fonts/>
    <div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#2A0A1E)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Fredoka'",padding:24}}>
      <div style={{textAlign:'center',maxWidth:520,animation:'popIn .5s'}}>
        <div style={{fontSize:90,marginBottom:16,animation:'shake .6s ease-in-out infinite'}}>⚡</div>
        <h2 style={{fontSize:36,fontFamily:"'Lilita One'",color:'#FF4444',marginBottom:8}}>ENERGIE KRITISCH!</h2>
        <p style={{fontSize:20,color:'rgba(255,255,255,.7)',marginBottom:6}}>Eure Energie ist unter 40%!</p>
        <p style={{fontSize:16,color:'rgba(255,255,255,.45)',marginBottom:28}}>Ihr MÜSST einen Energizer machen bevor es weitergeht!</p>
        <div style={{background:'rgba(255,68,68,.1)',borderRadius:20,padding:'16px 24px',marginBottom:24,border:'2px solid rgba(255,68,68,.2)'}}>
          <EnergyBar energy={energy} max={maxNrg}/>
        </div>
        <button onClick={()=>{SND.click();setEnergizerMode('forced')}} style={{background:'linear-gradient(135deg,#FF4444,#FF6B35)',color:'white',border:'none',padding:'18px 48px',fontSize:24,fontWeight:800,borderRadius:22,cursor:'pointer',fontFamily:"'Baloo 2'",boxShadow:'0 6px 25px rgba(255,68,68,.5)',animation:'glow 2s infinite'}}>⚡ Energizer starten!</button>
      </div></div></>);

  if(phase==='kennenlernen')return (<><Fonts/><KennenlernenScreen onDone={()=>setPhase('energizer')}/></>);
  if(phase==='energizer')return (<><Fonts/><EnergizerScreen onDone={()=>{setEnergy(100);setPhase('lernkarten')}}/></>);
  if(phase==='lernkarten')return (<><Fonts/><LernkartenScreen onDone={()=>setPhase('weekOverview')}/></>);
  if(phase==='weekOverview')return (<><Fonts/><WeekOverviewScreen onDone={()=>setPhase('dashboard')}/></>);

  // —— SPLASH ——
  if(phase==='splash')return (
    <div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#15082E,#0B0D1A)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Lilita One'",overflow:'hidden',position:'relative'}}>
      <Fonts/>
      {['🌍','🎮','📜','✨','🤝','🎨','🏆','🔍','🎲','📹','⚡','🎵'].map((e,i)=><div key={i} style={{position:'absolute',fontSize:20+Math.random()*30,left:`${3+i*8}%`,top:`${8+Math.random()*84}%`,animation:`floatY ${3+Math.random()*4}s ease-in-out infinite ${i*.4}s`,opacity:.06}}>{e}</div>)}
      <div style={{textAlign:'center',animation:'popIn .8s',position:'relative',zIndex:2,padding:24}}>
        <div style={{width:140,height:140,margin:'0 auto 24px',background:'linear-gradient(135deg,#FFD166,#FF6B35)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:72,boxShadow:'0 0 60px rgba(255,209,102,.3)',animation:'floatY 4s ease-in-out infinite',border:'4px solid rgba(255,255,255,.2)'}}>🌍</div>
        <div style={{fontSize:14,letterSpacing:6,color:'#FFD166',opacity:.6,marginBottom:10,fontFamily:"'Fredoka'",fontWeight:600}}>ANDERSON-GRUNDSCHULE · KLASSE 5</div>
        <h1 style={{fontSize:52,color:'white',margin:0,lineHeight:1.1}}>MISSION:</h1>
        <h1 style={{fontSize:64,margin:'0 0 12px',background:'linear-gradient(135deg,#FFD166,#FF6B35,#F15BB5,#9B5DE5)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',lineHeight:1.1}}>WELTVERBINDER</h1>
        <p style={{color:'rgba(255,255,255,.5)',fontSize:18,marginBottom:36,fontFamily:"'Fredoka'",maxWidth:500}}>Kinderrechte · Tansania · Game Design · 5 Tage Abenteuer</p>
        <div style={{display:'flex',flexDirection:'column',gap:12,alignItems:'center'}}>
          <button onClick={()=>{SND.init().then(()=>{SND.click();setPhase('kennenlernen')})}} style={{background:'linear-gradient(135deg,#FFD166,#FF6B35)',color:'#0B0D1A',border:'none',padding:'20px 56px',fontSize:28,fontWeight:800,borderRadius:26,cursor:'pointer',fontFamily:"'Baloo 2'",boxShadow:'0 8px 35px rgba(255,107,53,.4)',animation:'glow 2s infinite',letterSpacing:1}}>Abenteuer starten! 🚀</button>
          <button onClick={()=>{SND.init().then(()=>{SND.click();setPhase('kennenlernen')})}} style={{background:'linear-gradient(135deg,#00B4D8,#00F5D4)',color:'#0B0D1A',border:'none',padding:'16px 44px',fontSize:22,fontWeight:800,borderRadius:22,cursor:'pointer',fontFamily:"'Baloo 2'",boxShadow:'0 6px 25px rgba(0,180,216,.4)'}}>👋 Kennenlernen</button>
          {loaded&&<button onClick={()=>{SND.init().then(()=>{SND.click();setPhase('dashboard')})}} style={{background:'none',border:'2px solid rgba(255,255,255,.15)',padding:'10px 30px',borderRadius:14,color:'rgba(255,255,255,.5)',fontSize:14,fontWeight:600,cursor:'pointer',fontFamily:"'Fredoka'"}}>↩ Weitermachen wo ihr aufgehört habt</button>}
        </div>
      </div></div>);

  // ═══════ DASHBOARD ═══════
  return (
    <div style={{minHeight:'100vh',background:'linear-gradient(180deg,#0B0D1A,#111428)',fontFamily:"'Fredoka'",color:'white'}}>
      <Fonts/><Confetti on={conf}/><GoldPop show={gPop}/>

      {/* TOP BAR */}
      <div style={{background:'linear-gradient(180deg,rgba(11,13,26,.98),rgba(11,13,26,.92))',backdropFilter:'blur(16px)',borderBottom:'2px solid rgba(255,255,255,.08)',padding:'10px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',position:'sticky',top:0,zIndex:100}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div style={{width:40,height:40,borderRadius:'50%',background:'linear-gradient(135deg,#FFD166,#FF6B35)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,cursor:'pointer'}} onClick={()=>setPhase('splash')}>🌍</div>
          <div><div style={{fontSize:16,fontWeight:700,color:'white',fontFamily:"'Lilita One'"}}>MISSION: WELTVERBINDER</div><div style={{fontSize:10,color:'rgba(255,255,255,.35)'}}>Anderson-Grundschule</div></div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
          <EnergyBar energy={energy} max={maxNrg}/>
          <div style={{background:'rgba(255,255,255,.08)',borderRadius:12,padding:'5px 12px',display:'flex',alignItems:'center',gap:5}}><span style={{fontSize:16}}>🔑</span><Ctr value={tKeys} size={18} color="#FFD166"/></div>
          <div onClick={()=>{SND.pop();setShop(!shop)}} style={{background:'linear-gradient(135deg,rgba(255,209,102,.15),rgba(255,107,53,.1))',borderRadius:12,padding:'5px 12px',display:'flex',alignItems:'center',gap:5,border:'2px solid rgba(255,209,102,.2)',cursor:'pointer'}}><span style={{fontSize:16}}>🪙</span><Ctr value={av} size={18} color="#FFD166"/></div>
          <button onClick={()=>{if(!bonusUnlocked){SND.warn();return}SND.pop();setShowB(true);setBi(0);setBSel(null);setBSh(false)}} style={{background:bonusUnlocked?'linear-gradient(135deg,#9B5DE5,#F15BB5)':'rgba(255,255,255,.05)',border:bonusUnlocked?'2px solid rgba(255,255,255,.15)':'2px solid rgba(255,255,255,.06)',borderRadius:12,padding:'6px 14px',cursor:bonusUnlocked?'pointer':'not-allowed',display:'flex',alignItems:'center',gap:5,color:bonusUnlocked?'white':'rgba(255,255,255,.25)',fontSize:13,fontWeight:700,fontFamily:"'Baloo 2'",opacity:bonusUnlocked?1:.4}}><span style={{fontSize:16}}>{bonusUnlocked?'🎁':'🔒'}</span>Bonus</button>
          <button onClick={()=>{const p=SND.toggleMusic();setMusic(p)}} style={{background:music?'linear-gradient(135deg,#00F5D4,#00B4D8)':'rgba(255,255,255,.08)',border:'2px solid '+(music?'rgba(0,245,212,.3)':'rgba(255,255,255,.1)'),borderRadius:12,padding:'6px 12px',cursor:'pointer',color:music?'#0B0D1A':'rgba(255,255,255,.4)',fontSize:13,fontWeight:700,fontFamily:"'Baloo 2'"}}>{music?'🎵':'🔇'}</button>
        </div>
      </div>

      {/* DAY TABS */}
      <div style={{display:'flex',gap:5,padding:'14px 20px 0',overflowX:'auto'}}>
        {DAYS.map((x,i)=>{const act=i===aDay,lck=!unlocked.includes(i),ak=x.key.every(m=>done.has(m.id));
          return (<button key={x.id} onClick={()=>{if(!lck){SND.nav();setADay(i)}}} disabled={lck} style={{background:act?x.bg:lck?'rgba(255,255,255,.03)':'rgba(255,255,255,.06)',border:act?'3px solid rgba(255,255,255,.25)':'3px solid transparent',borderRadius:16,padding:'8px 18px',cursor:lck?'not-allowed':'pointer',opacity:lck?.3:1,display:'flex',alignItems:'center',gap:8,color:'white',fontFamily:"'Fredoka'",whiteSpace:'nowrap',boxShadow:act?`0 4px 18px ${x.col}40`:'none'}}>
            <span style={{fontSize:22}}>{lck?'🔒':ak?'✅':x.emoji}</span>
            <div style={{textAlign:'left'}}><div style={{fontSize:14,fontWeight:700,fontFamily:"'Lilita One'"}}>{x.name}</div><div style={{fontSize:10,opacity:.6}}>{x.sub}</div></div>
          </button>)})}
      </div>

      {/* CONTENT */}
      <div style={{padding:'16px 20px',maxWidth:1300,margin:'0 auto'}} key={aDay}>
        <div style={{display:'flex',alignItems:'center',gap:14,marginBottom:8,animation:'slideUp .35s'}}>
          <div style={{width:56,height:56,borderRadius:18,background:d.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,boxShadow:`0 4px 20px ${d.col}35`}}>{d.emoji}</div>
          <div><h2 style={{fontSize:28,margin:0,fontFamily:"'Lilita One'",color:'white'}}>{d.name}: {d.sub}</h2><div style={{fontSize:13,color:'rgba(255,255,255,.45)',marginTop:2}}>🔑 {ek}/{rk} Schlüssel{dk&&aDay<4?' · ✅ Nächster Tag freigeschaltet!':''}</div></div>
        </div>
        <div style={{background:'rgba(255,255,255,.08)',borderRadius:8,height:10,marginBottom:22,overflow:'hidden'}}><div style={{height:'100%',borderRadius:8,background:dk?'linear-gradient(90deg,#00F5D4,#00D4AA)':d.bg,width:`${rk>0?(ek/rk)*100:0}%`,transition:'width .7s'}}/></div>

        {/* QUIZ BUTTONS */}
        {d.openQuiz&&!qDone.o&&<div onClick={()=>{SND.click();setQMode('o')}} className="mc" style={{background:`linear-gradient(135deg,${d.col}18,${d.col}08)`,border:`3px solid ${d.col}33`,borderRadius:22,padding:'18px 24px',marginBottom:18,cursor:'pointer',display:'flex',alignItems:'center',gap:16,animation:'glow 2s infinite'}}>
          <div style={{width:56,height:56,borderRadius:16,background:`linear-gradient(135deg,${d.col}33,${d.col}18)`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,animation:'floatY 3s ease-in-out infinite'}}>🧠</div>
          <div><div style={{fontSize:18,fontWeight:700,color:'white',fontFamily:"'Lilita One'"}}>Einstiegs-Quiz</div><div style={{fontSize:13,color:'rgba(255,255,255,.5)'}}>10 Fragen · Testet euer Wissen! · 🪙 Gold</div></div>
          <div style={{marginLeft:'auto',fontSize:28,animation:'pulse 2s infinite'}}>▶️</div>
        </div>}
        {d.openQuiz&&qDone.o&&<div style={{background:'rgba(0,245,212,.06)',border:'2px solid rgba(0,245,212,.15)',borderRadius:14,padding:'10px 18px',marginBottom:14,fontSize:14,color:'#00F5D4',fontWeight:600}}>✅ Einstiegs-Quiz erledigt!</div>}
        {d.closeQuiz&&!qDone.c&&<div onClick={()=>{SND.click();setQMode('c')}} className="mc" style={{background:'linear-gradient(135deg,rgba(255,209,102,.12),rgba(241,91,181,.06))',border:'3px solid rgba(255,209,102,.25)',borderRadius:22,padding:'18px 24px',marginBottom:18,cursor:'pointer',display:'flex',alignItems:'center',gap:16,animation:'glow 2s infinite'}}>
          <div style={{width:56,height:56,borderRadius:16,background:'linear-gradient(135deg,rgba(255,209,102,.25),rgba(241,91,181,.15))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,animation:'floatY 3s ease-in-out infinite'}}>🏆</div>
          <div><div style={{fontSize:18,fontWeight:700,color:'white',fontFamily:"'Lilita One'"}}>Final-Quiz</div><div style={{fontSize:13,color:'rgba(255,255,255,.5)'}}>10 Fragen · Abschluss · 🪙 Gold</div></div>
          <div style={{marginLeft:'auto',fontSize:28,animation:'pulse 2s infinite'}}>▶️</div>
        </div>}
        {d.closeQuiz&&qDone.c&&<div style={{background:'rgba(0,245,212,.06)',border:'2px solid rgba(0,245,212,.15)',borderRadius:14,padding:'10px 18px',marginBottom:14,fontSize:14,color:'#00F5D4',fontWeight:600}}>✅ Final-Quiz erledigt!</div>}

        {/* KEY MISSIONS */}
        <div style={{marginBottom:26}}>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:12}}>
            <div style={{width:32,height:32,borderRadius:10,background:'linear-gradient(135deg,rgba(255,209,102,.2),rgba(255,107,53,.15))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>🔑</div>
            <h3 style={{fontSize:18,margin:0,fontFamily:"'Lilita One'",color:'white'}}>Pflicht-Missionen</h3>
            <span style={{fontSize:11,background:'rgba(255,209,102,.15)',color:'#FFD166',padding:'3px 10px',borderRadius:8,fontWeight:700}}>Muss gemacht werden</span>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:12}}>
            {d.key.map((m,i)=>(<MCard key={m.id} m={m} type="key" dCol={d.col} isDone={done.has(m.id)} isLocked={isKeyLocked(m)} anim={pop===m.id} i={i} onClick={()=>{SND.click();setSelM(m);setMType('key')}}/>))}
          </div></div>

        {/* STAR MISSIONS */}
        {d.star&&d.star.length>0&&<div style={{marginBottom:26}}>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:12}}>
            <div style={{width:32,height:32,borderRadius:10,background:'linear-gradient(135deg,rgba(0,180,216,.2),rgba(0,245,212,.1))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>🪙</div>
            <h3 style={{fontSize:18,margin:0,fontFamily:"'Lilita One'",color:'white'}}>Wahl-Missionen</h3>
            <span style={{fontSize:11,background:'rgba(0,180,216,.15)',color:'#00F5D4',padding:'3px 10px',borderRadius:8,fontWeight:700}}>Gold sammeln!</span>
            {doneKeyCount<1&&<span style={{fontSize:11,background:'rgba(255,255,255,.06)',color:'rgba(255,255,255,.35)',padding:'3px 10px',borderRadius:8,fontWeight:600}}>🔒 Erste Pflicht-Mission nötig</span>}
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:12}}>
            {d.star.map((m,i)=>(<MCard key={m.id} m={m} type="star" dCol={d.col} isDone={done.has(m.id)} isLocked={isStarLocked(m)} anim={pop===m.id} i={i} onClick={()=>{SND.click();setSelM(m);setMType('star')}}/>))}
          </div></div>}

        {/* PROJECT */}
        {d.project&&<div style={{marginBottom:26}}>
          <div style={{background:'linear-gradient(135deg,rgba(155,93,229,.1),rgba(241,91,181,.06))',border:'3px solid rgba(155,93,229,.2)',borderRadius:24,padding:'20px 24px',marginBottom:14,animation:'slideUp .4s'}}>
            <div style={{display:'flex',alignItems:'center',gap:12}}><div style={{width:48,height:48,borderRadius:14,background:'linear-gradient(135deg,#9B5DE5,#F15BB5)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>🚀</div>
              <div><h3 style={{fontSize:22,margin:0,fontFamily:"'Lilita One'",color:'white'}}>{d.project.title}</h3><div style={{fontSize:13,color:'rgba(255,255,255,.5)'}}>{d.project.sub}</div></div></div></div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:12}}>
            {d.project.groups.map((g,i)=>{const pd=pgDone.has(g.id);return (<MCard key={g.id} m={{...g,title:g.name,dur:g.dur}} type="project" dCol={d.col} isDone={pd} isLocked={false} anim={false} i={i} onClick={()=>!pd&&setSelM({...g,title:g.name,inst:g.tasks,embed:{type:'none'},mode:'groups',dur:g.dur,icon:g.icon,desc:g.desc})}/>)})}
          </div></div>}

        {/* BONUS UNLOCK HINT */}
        {!bonusUnlocked&&<div style={{background:'rgba(155,93,229,.06)',border:'2px dashed rgba(155,93,229,.2)',borderRadius:16,padding:'12px 18px',display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
          <span style={{fontSize:20}}>🔒</span>
          <div style={{fontSize:13,color:'rgba(255,255,255,.4)'}}>Bonus-Quiz: Schließt mindestens 2 Pflicht-Missionen und 1 Wahl-Mission ab um es freizuschalten!</div>
        </div>}

        {dk&&<div style={{background:'linear-gradient(135deg,rgba(0,245,212,.1),rgba(0,180,216,.06))',border:'3px solid rgba(0,245,212,.2)',borderRadius:20,padding:'16px 22px',display:'flex',alignItems:'center',gap:14,animation:'popIn .5s',marginBottom:16}}>
          <span style={{fontSize:32,animation:'floatY 3s ease-in-out infinite'}}>🎉</span>
          <div><div style={{fontSize:18,fontWeight:700,color:'#00F5D4',fontFamily:"'Lilita One'"}}>Alle Schlüssel gesammelt!</div><div style={{fontSize:13,color:'rgba(255,255,255,.5)'}}>{aDay<4?`${DAYS[aDay+1].name} ist freigeschaltet!`:'Projektwoche geschafft! 🏆'}</div></div>
        </div>}
      </div>

      {/* MISSION MODAL */}
      {selM&&<div onClick={()=>setSelM(null)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.75)',backdropFilter:'blur(12px)',zIndex:200,display:'flex',alignItems:'center',justifyContent:'center',padding:16,animation:'fadeIn .15s'}}>
        <div onClick={e=>e.stopPropagation()} style={{background:'linear-gradient(135deg,#13162E,#1C2045)',borderRadius:28,padding:'32px 36px',maxWidth:580,width:'100%',border:`3px solid ${d.col}33`,animation:'popIn .3s',maxHeight:'85vh',overflowY:'auto',position:'relative'}}>
          <button onClick={()=>setSelM(null)} style={{position:'absolute',top:14,right:14,background:'rgba(255,255,255,.1)',border:'none',borderRadius:12,width:36,height:36,color:'white',fontSize:16,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>✕</button>
          <div style={{width:72,height:72,borderRadius:20,background:`${d.col}22`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:40,marginBottom:12}}>{selM.icon}</div>
          <h2 style={{fontSize:26,margin:'0 0 6px',fontFamily:"'Lilita One'",color:'white'}}>{selM.title||selM.name}</h2>
          <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:16}}>
            {mType==='key'&&<span style={{background:'rgba(255,209,102,.2)',color:'#FFD166',padding:'4px 12px',borderRadius:10,fontSize:13,fontWeight:700,fontFamily:"'Baloo 2'"}}>🔑 {selM.keys}</span>}
            {(selM.gold>0)&&<span style={{background:'rgba(0,245,212,.12)',color:'#00F5D4',padding:'4px 12px',borderRadius:10,fontSize:13,fontWeight:700,fontFamily:"'Baloo 2'"}}>🪙 {selM.gold}</span>}
            {selM.dur&&<span style={{background:'rgba(255,255,255,.08)',color:'rgba(255,255,255,.6)',padding:'4px 12px',borderRadius:10,fontSize:13,fontWeight:600}}>⏱ {selM.dur}</span>}
            {selM.nrg&&<span style={{background:'rgba(255,107,53,.12)',color:'#FF8F65',padding:'4px 12px',borderRadius:10,fontSize:13,fontWeight:600}}>⚡ -{selM.nrg}</span>}
            <span style={{background:selM.mode==='whole'?'rgba(241,91,181,.12)':'rgba(155,93,229,.12)',color:selM.mode==='whole'?'#F15BB5':'#B983FF',padding:'4px 12px',borderRadius:10,fontSize:13,fontWeight:600}}>{selM.mode==='whole'?'👥 Ganze Klasse':'👥 Gruppen'}</span>
            {selM.split&&<span style={{background:'rgba(0,245,212,.1)',color:'#00F5D4',padding:'4px 12px',borderRadius:10,fontSize:13,fontWeight:600}}>✂️ Teilbar</span>}
          </div>
          <div style={{background:'rgba(0,0,0,.25)',borderRadius:18,padding:24,marginBottom:18}}><div style={{fontSize:16,lineHeight:1.8,color:'rgba(255,255,255,.85)',whiteSpace:'pre-line',fontWeight:500}}>{selM.inst||selM.tasks}</div></div>
          {selM.embed?.type==='link'&&selM.embed.url&&<a href={selM.embed.url} target="_blank" rel="noopener noreferrer" style={{display:'block',background:d.bg,color:'white',textDecoration:'none',padding:'14px 22px',borderRadius:16,fontSize:18,fontWeight:800,textAlign:'center',fontFamily:"'Baloo 2'",marginBottom:12,boxShadow:`0 4px 18px ${d.col}40`}}>🔗 {selM.embed.label}</a>}
          {selM.embed?.type==='pdf'&&<div style={{background:'rgba(255,255,255,.04)',borderRadius:16,padding:20,textAlign:'center',marginBottom:12,border:'2px dashed rgba(255,255,255,.1)'}}><span style={{fontSize:36}}>📄</span><div style={{fontSize:14,color:'rgba(255,255,255,.4)',marginTop:4}}>{selM.embed.label}</div></div>}
          {selM.embed?.type==='video'&&<div style={{background:'#000',borderRadius:16,aspectRatio:'16/9',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:12}}><span style={{fontSize:44}}>▶️</span></div>}
          {!done.has(selM.id)&&!pgDone.has(selM.id)?<button onClick={()=>{if(selM.tasks&&!selM.inst){compPG(selM.id,selM.gold);setSelM(null)}else compM(selM,mType)}} style={{width:'100%',background:mType==='key'?'linear-gradient(135deg,#FFD166,#FF6B35)':'linear-gradient(135deg,#00B4D8,#00F5D4)',color:'#0B0D1A',border:'none',padding:'16px 22px',borderRadius:18,fontSize:20,fontWeight:800,cursor:'pointer',fontFamily:"'Baloo 2'"}}>
            {mType==='key'?`🔑 Abschließen! (+${selM.keys} Schlüssel)`:`🪙 Abschließen! (+${selM.gold||0} Gold)`}
          </button>:<div style={{textAlign:'center',padding:14,fontSize:18,color:'#00F5D4',fontFamily:"'Baloo 2'",fontWeight:700}}>✅ Bereits abgeschlossen!</div>}
        </div></div>}

      {/* SHOP */}
      {shop&&<div onClick={()=>setShop(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.8)',backdropFilter:'blur(12px)',zIndex:300,display:'flex',alignItems:'center',justifyContent:'center',padding:16,animation:'fadeIn .12s'}}>
        <div onClick={e=>e.stopPropagation()} style={{background:'linear-gradient(135deg,#0F1535,#1A1050)',borderRadius:28,padding:'28px 32px',maxWidth:560,width:'100%',border:'3px solid rgba(255,209,102,.2)',animation:'popIn .3s',maxHeight:'85vh',overflowY:'auto'}}>
          <div style={{textAlign:'center',marginBottom:20}}><span style={{fontSize:48}}>🪅</span><h2 style={{fontSize:28,fontFamily:"'Lilita One'",color:'white',margin:'6px 0'}}>Belohnungs-Shop</h2><p style={{fontSize:14,color:'rgba(255,255,255,.5)'}}>🪙 <span style={{color:'#FFD166',fontWeight:700}}>{av}</span> Gold verfügbar</p></div>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {SHOP.map(item=>{const can=av>=item.cost,cnt=bought[item.id]||0;
              return (<div key={item.id} onClick={()=>can&&buyItem(item)} className={can?'mc':''} style={{background:item.ult?'linear-gradient(135deg,rgba(255,209,102,.1),rgba(241,91,181,.06))':'rgba(255,255,255,.04)',border:item.ult?'3px solid rgba(255,209,102,.25)':'3px solid rgba(255,255,255,.06)',borderRadius:18,padding:'14px 18px',cursor:can?'pointer':'default',display:'flex',alignItems:'center',gap:12,opacity:can?1:.3,animation:item.ult?'glow 3s infinite':'none'}}>
                <div style={{width:48,height:48,borderRadius:14,background:item.ult?'rgba(255,209,102,.2)':'rgba(255,255,255,.06)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,flexShrink:0}}>{item.icon}</div>
                <div style={{flex:1}}><div style={{fontSize:16,fontWeight:700,color:item.ult?'#FFD166':'white',fontFamily:"'Lilita One'"}}>{item.name} {cnt>0&&<span style={{fontSize:12,color:'#00F5D4'}}>×{cnt}</span>}</div><div style={{fontSize:13,color:'rgba(255,255,255,.5)'}}>{item.desc}</div></div>
                <div style={{background:'rgba(255,209,102,.15)',borderRadius:12,padding:'6px 14px',fontWeight:800,fontSize:16,color:'#FFD166',fontFamily:"'Baloo 2'",whiteSpace:'nowrap'}}>🪙 {item.cost}</div>
              </div>)})}
          </div>
          <button onClick={()=>setShop(false)} style={{marginTop:14,width:'100%',background:'rgba(255,255,255,.06)',border:'2px solid rgba(255,255,255,.1)',borderRadius:14,padding:'10px',color:'rgba(255,255,255,.5)',cursor:'pointer',fontSize:14,fontFamily:"'Fredoka'",fontWeight:600}}>Schließen</button>
        </div></div>}

      {/* BONUS CARDS (mini-quiz) */}
      {showB&&<div onClick={()=>setShowB(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.8)',backdropFilter:'blur(12px)',zIndex:300,display:'flex',alignItems:'center',justifyContent:'center',padding:16,animation:'fadeIn .12s'}}>
        <div onClick={e=>e.stopPropagation()} style={{background:'linear-gradient(135deg,#1A1040,#251560)',borderRadius:28,padding:'32px 36px',maxWidth:520,width:'100%',border:'3px solid rgba(155,93,229,.25)',animation:'popIn .3s',textAlign:'center'}}>
          <div style={{fontSize:14,color:'#B983FF',fontWeight:700,letterSpacing:3,fontFamily:"'Baloo 2'"}}>BONUS-QUIZ · {d.name}</div>
          <div style={{fontSize:13,color:'rgba(255,255,255,.4)',marginBottom:20}}>{bonus.length>0?`${bi+1} / ${bonus.length}`:'Keine Karten'}</div>
          {bonus[bi]&&<div style={{marginBottom:20}}>
            <div style={{background:'linear-gradient(135deg,rgba(155,93,229,.12),rgba(155,93,229,.06))',borderRadius:22,padding:'28px 24px',border:'3px solid rgba(155,93,229,.25)',marginBottom:16}}>
              <div style={{fontSize:20,fontWeight:700,color:'white',lineHeight:1.5,marginBottom:20}}>{bonus[bi].q}</div>
              <div style={{display:'flex',flexDirection:'column',gap:8}}>
                {bonus[bi].o.map((opt,oi)=>{
                  const used=bUsed.has(bonus[bi].id);const isSel=bSel===oi;const isCorr=oi===bonus[bi].c;
                  let bg='rgba(255,255,255,.06)',bd='rgba(255,255,255,.1)',cl='white';
                  if(bSh&&isSel&&isCorr){bg='rgba(0,245,212,.2)';bd='#00F5D4';cl='#00F5D4'}
                  else if(bSh&&isSel&&!isCorr){bg='rgba(255,68,68,.2)';bd='#FF4444';cl='#FF4444'}
                  else if(bSh&&isCorr){bg='rgba(0,245,212,.08)';bd='rgba(0,245,212,.3)'}
                  return (<button key={oi} disabled={used||bSh} onClick={()=>{
                    setBSel(oi);setBSh(true);
                    if(oi===bonus[bi].c){SND.correct();setTimeout(()=>{setGold(g=>g+bonus[bi].g);setBUsed(u=>{const n=new Set(u);n.add(bonus[bi].id);return n});setGPop(true);SND.coin();setTimeout(()=>setGPop(false),1200)},800)}
                    else{SND.wrong();setTimeout(()=>{setBUsed(u=>{const n=new Set(u);n.add(bonus[bi].id);return n})},800)}
                  }} style={{background:used?'rgba(255,255,255,.03)':bg,border:`2px solid ${used?'rgba(255,255,255,.05)':bd}`,borderRadius:14,padding:'12px 16px',cursor:used||bSh?'default':'pointer',color:used?'rgba(255,255,255,.3)':cl,fontSize:16,fontWeight:600,fontFamily:"'Fredoka'",textAlign:'left',transition:'all .2s',opacity:used?.4:1}}>
                    {used?'✅ ':''}{opt}
                  </button>)})}
              </div>
              {bSh&&<div style={{marginTop:14,animation:'popIn .3s',fontSize:20,fontFamily:"'Lilita One'"}}>
                {bSel===bonus[bi].c?<span style={{color:'#00F5D4'}}>✅ Richtig! +{bonus[bi].g} 🪙</span>:<span style={{color:'#FF4444'}}>❌ Falsch! Richtig: {bonus[bi].o[bonus[bi].c]}</span>}
              </div>}
            </div>
          </div>}
          <div style={{display:'flex',gap:8,justifyContent:'center'}}>
            <button disabled={bi===0} onClick={()=>{setBi(i=>i-1);setBSel(null);setBSh(false)}} style={{background:bi===0?'rgba(255,255,255,.04)':'rgba(255,255,255,.1)',border:'2px solid rgba(255,255,255,.08)',borderRadius:12,padding:'10px 22px',color:bi===0?'rgba(255,255,255,.15)':'white',cursor:bi===0?'not-allowed':'pointer',fontSize:14,fontWeight:700,fontFamily:"'Baloo 2'"}}>← Zurück</button>
            <button disabled={bi>=bonus.length-1} onClick={()=>{setBi(i=>i+1);setBSel(null);setBSh(false)}} style={{background:bi>=bonus.length-1?'rgba(255,255,255,.04)':'rgba(255,255,255,.1)',border:'2px solid rgba(255,255,255,.08)',borderRadius:12,padding:'10px 22px',color:bi>=bonus.length-1?'rgba(255,255,255,.15)':'white',cursor:bi>=bonus.length-1?'not-allowed':'pointer',fontSize:14,fontWeight:700,fontFamily:"'Baloo 2'"}}>Weiter →</button>
          </div>
          <button onClick={()=>setShowB(false)} style={{marginTop:12,background:'none',border:'2px solid rgba(255,255,255,.1)',borderRadius:10,padding:'8px 22px',color:'rgba(255,255,255,.4)',cursor:'pointer',fontSize:13,fontFamily:"'Fredoka'"}}>Schließen</button>
        </div></div>}
    </div>);
}
