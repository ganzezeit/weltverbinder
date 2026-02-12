import * as Tone from "tone";

export const SND = {
  _ok:false,_s:null,_m:null,_p:null,

  // ——— BGM state ———
  _bgm:null,        // menu music Audio element
  _bgmPlaying:false, // is menu music active (playing or paused-for-energizer)
  _bgmPaused:false,  // was menu music paused for energizer
  _bgmVol:0.3,      // 0–1 range, default 30%

  // ——— Energizer music state ———
  _enrg:null,        // energizer Audio element
  _enrgPlaying:false,

  async init(){if(this._ok)return;try{await Tone.start();const rv=new Tone.Reverb({decay:2.5,wet:.25}).toDestination();const fl=new Tone.Filter(4000,"lowpass").connect(rv);this._s=new Tone.Synth({oscillator:{type:"sine"},envelope:{attack:.005,decay:.15,sustain:0,release:.3},volume:-14}).connect(fl);this._m=new Tone.MetalSynth({envelope:{attack:.001,decay:.25,release:.1},harmonicity:5.1,modulationIndex:16,resonance:3200,octaves:1,volume:-24}).connect(rv);this._p=new Tone.PolySynth(Tone.Synth,{oscillator:{type:"triangle"},envelope:{attack:.04,decay:.5,sustain:.15,release:1},volume:-18}).connect(fl);this._ok=true}catch(e){}},

  // ——— Tone.js SFX (unchanged) ———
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

  // ——— GENERIC BGM (HTML5 Audio, any MP3 from public/) ———
  playBGM(filename, loop = true) {
    if (this._bgmPlaying && this._bgm && this._bgm._src === filename) return;
    this.stopBGM();
    try {
      const a = new Audio("/" + filename);
      a._src = filename;
      a.loop = loop;
      a.volume = this._bgmVol;
      a.play().catch(() => {});
      this._bgm = a;
      this._bgmPlaying = true;
      this._bgmPaused = false;
    } catch (e) { console.log(e); }
  },
  stopBGM() {
    if (!this._bgm) return;
    try { this._bgm.pause(); this._bgm.currentTime = 0; } catch (e) {}
    this._bgmPlaying = false;
    this._bgmPaused = false;
  },
  pauseBGM() {
    if (!this._bgmPlaying || !this._bgm || this._bgmPaused) return;
    try { this._bgm.pause(); } catch (e) {}
    this._bgmPaused = true;
  },
  resumeBGM() {
    if (!this._bgmPaused || !this._bgm) return;
    try { this._bgm.play().catch(() => {}); } catch (e) {}
    this._bgmPaused = false;
  },

  // ——— Volume control (shared for menu + energizer) ———
  setBGMVolume(v) {
    this._bgmVol = v / 100;
    if (this._bgm) this._bgm.volume = this._bgmVol;
    if (this._enrg) this._enrg.volume = this._bgmVol;
  },
  getBGMVolume() {
    return Math.round(this._bgmVol * 100);
  },

  // ——— Convenience wrappers for menu music ———
  startMusic() { this.playBGM("menu-music.mp3"); },
  stopMusic() { this.stopBGM(); },
  toggleMusic() { if (this._bgmPlaying) this.stopMusic(); else this.startMusic(); return this._bgmPlaying; },

  // ——— Energizer music (HTML5 Audio) ———
  playEnergizerMusic() {
    if (this._enrgPlaying) return;
    // Pause menu music so it can resume later
    this.pauseBGM();
    try {
      if (!this._enrg) {
        this._enrg = new Audio("/energizer-music.mp3");
        this._enrg.loop = true;
      }
      this._enrg.volume = this._bgmVol;
      this._enrg.currentTime = 0;
      this._enrg.play().catch(() => {});
      this._enrgPlaying = true;
    } catch (e) { console.log(e); }
  },
  stopEnergizerMusic() {
    if (!this._enrgPlaying || !this._enrg) return;
    try { this._enrg.pause(); this._enrg.currentTime = 0; } catch (e) {}
    this._enrgPlaying = false;
    // Resume menu music if it was playing before
    this.resumeBGM();
  },

  // ——— GENERIC SFX (one-shot MP3 from public/) ———
  playSFX(filename, volume = 0.5) {
    try {
      const a = new Audio("/" + filename);
      a.volume = volume;
      a.play().catch(() => {});
    } catch (e) { console.log(e); }
  },
};
