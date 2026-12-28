// Procedural Web Audio music box + room echo + SFX synthesizer (Parts 11 & 22)

const NOTE_FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
};

const CHORDS = {
  C: [130.81, 164.81, 196.0],
  G: [196.0, 246.94, 293.66],
  F: [174.61, 220.0, 261.63],
  Am: [220.0, 261.63, 329.63],
  Dm: [146.83, 174.61, 220.0],
  Bb: [233.08, 293.66, 349.23],
};

function parseMelody(str) {
  return str.trim().split(/\s+/).map((tok) => {
    const [note, beats] = tok.split(':');
    return { freq: NOTE_FREQ[note] || 440, beats: parseFloat(beats) || 1 };
  });
}

const TRACKS = {
  lullaby: {
    vol: 0.05,
    beatSec: 0.56,
    notes: parseMelody('G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3'),
    chords: ['C', 'G'],
  },
  playful: {
    vol: 0.075,
    beatSec: 0.21,
    notes: parseMelody('E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2'),
    chords: ['C', 'F'],
  },
  tender: {
    vol: 0.08,
    beatSec: 0.78,
    notes: parseMelody('G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3'),
    chords: ['C', 'Am', 'F', 'G'],
  },
  finale: {
    vol: 0.09,
    beatSec: 0.46,
    notes: parseMelody('C4:1 F4:1.5 F4:.5 F4:1 A4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 F4:.5 A4:1 C5:1 D5:3 D5:1 C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1 A4:1 F4:1.5 D4:.5 D4:1 C4:1 F4:4'),
    chords: ['F', 'C', 'Dm', 'Bb'],
  },
};

export function createAudio() {
  let ctx = null;
  let master = null;
  let musicBus = null;
  let sfxBus = null;
  let reverb = null;
  let noiseBuf = null;
  let muted = false;
  let started = false;

  // Sequencer state
  let currentTrack = null;
  let trackTimer = null;
  let nextNoteTime = 0;
  let noteIdx = 0;
  let chordIdx = 0;
  let nextChordTime = 0;

  function makeNoiseBuffer(c) {
    const len = c.sampleRate * 2.0;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function makeReverb(c) {
    const len = Math.floor(c.sampleRate * 2.0);
    const ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
      }
    }
    const conv = c.createConvolver();
    conv.buffer = ir;
    return conv;
  }

  function unlock() {
    if (started) {
      if (ctx && ctx.state === 'suspended' && !document.hidden) {
        ctx.resume().catch(() => {});
      }
      return true;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.9;

      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 3;

      reverb = makeReverb(ctx);
      const revSend = ctx.createGain();
      revSend.gain.value = 0.35;

      musicBus = ctx.createGain();
      musicBus.gain.value = 1;
      sfxBus = ctx.createGain();
      sfxBus.gain.value = 1;

      musicBus.connect(master);
      sfxBus.connect(master);
      musicBus.connect(revSend);
      sfxBus.connect(revSend);
      revSend.connect(reverb);
      reverb.connect(master);

      master.connect(comp);
      comp.connect(ctx.destination);

      noiseBuf = makeNoiseBuffer(ctx);
      started = true;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  function setMuted(m) {
    muted = !!m;
    if (master && ctx) {
      master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.04);
    }
  }

  function handleVisibility() {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else if (!muted) ctx.resume().catch(() => {});
  }
  document.addEventListener('visibilitychange', handleVisibility);

  function scheduleMusicNote(freq, start, dur, vol) {
    // Octave up sine ringing 1.5s
    const o1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    o1.type = 'sine';
    o1.frequency.value = freq * 2;
    g1.gain.setValueAtTime(0.0001, start);
    g1.gain.linearRampToValueAtTime(vol * 0.9, start + 0.012);
    g1.gain.exponentialRampToValueAtTime(0.0001, start + 1.5);
    o1.connect(g1).connect(musicBus);
    o1.start(start);
    o1.stop(start + 1.55);

    // Two octaves up short quiet sine
    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    o2.type = 'sine';
    o2.frequency.value = freq * 4;
    g2.gain.setValueAtTime(0.0001, start);
    g2.gain.linearRampToValueAtTime(vol * 0.22, start + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
    o2.connect(g2).connect(musicBus);
    o2.start(start);
    o2.stop(start + 0.5);

    // Soft triangle at written pitch
    const o3 = ctx.createOscillator();
    const g3 = ctx.createGain();
    o3.type = 'triangle';
    o3.frequency.value = freq;
    g3.gain.setValueAtTime(0.0001, start);
    g3.gain.linearRampToValueAtTime(vol * 0.48, start + 0.03);
    g3.gain.exponentialRampToValueAtTime(0.0001, start + Math.max(0.25, dur));
    o3.connect(g3).connect(musicBus);
    o3.start(start);
    o3.stop(start + Math.max(0.3, dur + 0.08));
  }

  function scheduleChord(chordName, start, dur, vol) {
    const freqs = CHORDS[chordName];
    if (!freqs) return;
    for (const f of freqs) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(vol * 0.22, start + dur * 0.35);
      g.gain.linearRampToValueAtTime(0.0001, start + dur);
      o.connect(g).connect(musicBus);
      o.start(start);
      o.stop(start + dur + 0.05);
    }
  }

  function tickScheduler() {
    if (!ctx || !currentTrack) return;
    const t = TRACKS[currentTrack];
    const horizon = ctx.currentTime + 0.55;
    while (nextNoteTime < horizon) {
      if (noteIdx >= t.notes.length) {
        noteIdx = 0;
        nextNoteTime += t.beatSec * 2;
      }
      const n = t.notes[noteIdx++];
      const dur = n.beats * t.beatSec;
      scheduleMusicNote(n.freq, nextNoteTime, dur, t.vol);
      nextNoteTime += dur;
    }
    while (nextChordTime < horizon) {
      const cname = t.chords[chordIdx % t.chords.length];
      chordIdx++;
      const dur = t.beatSec * 6;
      scheduleChord(cname, nextChordTime, dur, t.vol);
      nextChordTime += dur;
    }
  }

  function playMusic(name, fadeSec = 0.6) {
    if (!ctx || !TRACKS[name]) return;
    if (currentTrack === name) return;
    currentTrack = name;
    noteIdx = 0;
    chordIdx = 0;
    nextNoteTime = ctx.currentTime + 0.08;
    nextChordTime = ctx.currentTime + 0.08;
    musicBus.gain.cancelScheduledValues(ctx.currentTime);
    musicBus.gain.setValueAtTime(0.001, ctx.currentTime);
    musicBus.gain.linearRampToValueAtTime(1.0, ctx.currentTime + fadeSec);
    if (!trackTimer) {
      trackTimer = setInterval(tickScheduler, 120);
    }
    tickScheduler();
  }

  function stopMusicDead() {
    currentTrack = null;
    if (trackTimer) {
      clearInterval(trackTimer);
      trackTimer = null;
    }
    if (musicBus && ctx) {
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setValueAtTime(0.0001, ctx.currentTime);
    }
  }

  // ---- SFX helpers ----
  function tone(type, f0, f1, dur, vol = 0.2, delay = 0) {
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t0);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(sfxBus);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  }

  function noise(f0, f1, dur, vol = 0.16, delay = 0, q = 2.0, type = 'bandpass') {
    if (!ctx || !noiseBuf) return;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(f0, t0);
    if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.04, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(sfxBus);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
  }

  const sfx = {
    tap() {
      tone('sine', 760, 980, 0.09, 0.11);
    },
    snoreIn() {
      if (!ctx) return;
      noise(180, 430, 1.35, 0.14, 0, 2.2);
      // Flutter modulation
      for (let i = 0; i < 8; i++) noise(240 + i * 22, 320 + i * 18, 0.09, 0.06, i * 0.15, 4);
    },
    snoreOut() {
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const o = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(1250, t0);
      o.frequency.exponentialRampToValueAtTime(620, t0 + 1.15);
      lfo.frequency.value = 6.5;
      lfoG.gain.value = 28;
      lfo.connect(lfoG).connect(o.frequency);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.055, t0 + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.2);
      o.connect(g).connect(sfxBus);
      o.start(t0); lfo.start(t0);
      o.stop(t0 + 1.25); lfo.stop(t0 + 1.25);
      noise(700, 380, 1.1, 0.06, 0, 1.2);
    },
    whistle() {
      tone('sine', 1900, 420, 0.85, 0.14);
    },
    bonk() {
      tone('triangle', 330, 70, 0.24, 0.45);
      tone('sine', 1180, 920, 0.16, 0.18);
      noise(2200, 600, 0.06, 0.28, 0, 1.5);
    },
    birds() {
      const freqs = [2250, 2650, 2400, 2850, 2150];
      freqs.forEach((f, i) => {
        tone('sine', f, f * 1.22, 0.09, 0.08, i * 0.13);
      });
    },
    meow() {
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const o = ctx.createOscillator();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(480, t0);
      o.frequency.exponentialRampToValueAtTime(790, t0 + 0.16);
      o.frequency.exponentialRampToValueAtTime(420, t0 + 0.46);
      f.type = 'bandpass';
      f.frequency.value = 1100;
      f.Q.value = 2.5;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.14, t0 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.48);
      o.connect(f).connect(g).connect(sfxBus);
      o.start(t0);
      o.stop(t0 + 0.5);
    },
    pop() {
      tone('sine', 380, 1300, 0.1, 0.18);
    },
    click() {
      noise(2800, 1200, 0.03, 0.18, 0, 2);
      tone('square', 680, 420, 0.04, 0.08);
    },
    creak() {
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const o = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(170, t0);
      o.frequency.linearRampToValueAtTime(330, t0 + 0.85);
      lfo.frequency.value = 22;
      lfoG.gain.value = 25;
      lfo.connect(lfoG).connect(o.frequency);
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 540;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.1, t0 + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
      o.connect(f).connect(g).connect(sfxBus);
      o.start(t0); lfo.start(t0);
      o.stop(t0 + 0.92); lfo.stop(t0 + 0.92);
    },
    step() {
      tone('sine', 130, 70, 0.12, 0.22);
      noise(900, 350, 0.07, 0.08, 0, 2);
      tone('sine', 1650, 2100, 0.05, 0.04, 0.01);
    },
    thud() {
      tone('triangle', 110, 45, 0.24, 0.36);
      noise(280, 90, 0.16, 0.18, 0, 1.2, 'lowpass');
    },
    flip() {
      noise(500, 2400, 0.34, 0.18, 0, 1.4);
    },
    rustle() {
      for (let i = 0; i < 9; i++) {
        noise(1400 + Math.random() * 1400, 800, 0.06, 0.09, i * 0.075, 2.5);
      }
    },
    crinkle() {
      for (let i = 0; i < 5; i++) {
        noise(2400 + Math.random() * 1600, 1400, 0.045, 0.12, i * 0.05, 3);
      }
    },
    squeak() {
      [1400, 1750, 2100].forEach((f, i) => tone('sine', f, f * 1.18, 0.07, 0.07, i * 0.12));
    },
    rattle() {
      for (let i = 0; i < 6; i++) {
        tone('triangle', 480 + (i % 2) * 140, 220, 0.06, 0.14, i * 0.09);
        noise(1600, 900, 0.04, 0.1, i * 0.09, 2);
      }
    },
    chime() {
      const notes = [1047, 1319, 1568, 2093, 2637];
      notes.forEach((f, i) => tone('sine', f, f, 0.9, 0.11, i * 0.075));
    },
    aww() {
      [392, 494, 587].forEach((f) => tone('triangle', f, f * 0.95, 0.9, 0.07));
    },
    sniff() {
      noise(1100, 2600, 0.14, 0.12, 0, 2.2);
      noise(1300, 2800, 0.16, 0.11, 0.22, 2.2);
    },
    wail() {
      [0, 0.34, 0.68].forEach((d, i) => {
        if (!ctx) return;
        const t0 = ctx.currentTime + d;
        const o = ctx.createOscillator();
        const f = ctx.createBiquadFilter();
        const g = ctx.createGain();
        o.type = 'sawtooth';
        const startF = 430 - i * 18;
        o.frequency.setValueAtTime(startF, t0);
        o.frequency.exponentialRampToValueAtTime(260 - i * 15, t0 + 0.32);
        f.type = 'bandpass';
        f.frequency.value = 920;
        f.Q.value = 2;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.14, t0 + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.33);
        o.connect(f).connect(g).connect(sfxBus);
        o.start(t0);
        o.stop(t0 + 0.35);
      });
    },
    honk() {
      tone('square', 196, 190, 0.22, 0.14, 0);
      tone('square', 228, 182, 0.28, 0.14, 0.25);
    },
    splash() {
      noise(2200, 320, 0.38, 0.18, 0, 1.2, 'lowpass');
    },
    heartbeat() {
      tone('sine', 88, 42, 0.14, 0.35, 0);
      tone('sine', 78, 38, 0.16, 0.28, 0.22);
    },
    boing() {
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const o = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(150, t0);
      o.frequency.exponentialRampToValueAtTime(640, t0 + 0.42);
      lfo.frequency.value = 18;
      lfoG.gain.value = 48;
      lfo.connect(lfoG).connect(o.frequency);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 1600;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.16, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.46);
      o.connect(f).connect(g).connect(sfxBus);
      o.start(t0); lfo.start(t0);
      o.stop(t0 + 0.48); lfo.stop(t0 + 0.48);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => tone('triangle', f, f, 0.45, 0.18, i * 0.11));
    },
  };

  return {
    unlock,
    setMuted,
    isMuted: () => muted,
    playMusic,
    stopMusicDead,
    sfx,
  };
}
