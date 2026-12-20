import { useState, useRef, useEffect, useCallback } from "react";

import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faSpider,
  faVolumeHigh,
  faVolumeXmark,
} from "@fortawesome/free-solid-svg-icons";

export default function NotFound() {
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [web, setWeb] = useState(null);
  const [shot, setShot] = useState(0);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleWebShot = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setWeb({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: shot + 1,
    });
    setShot((s) => s + 1);
  };

  const musicRef = useRef(null);
  const [music, setMusic] = useState(false);

  const toggleMusic = async (e) => {
    e.stopPropagation();

    try {
      if (!musicRef.current) {
        musicRef.current = createSpiderMusic();
      }

      if (music) {
        musicRef.current.stop();
        setMusic(false);
      } else {
        await musicRef.current.start();
        setMusic(true);
      }
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  };

  useEffect(() => {
    return () => musicRef.current?.destroy();
  }, []);

  return (
    <section
      onPointerMove={handleMove}
      onClick={handleWebShot}
      className="spider-page relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#080b18] px-5 py-20 text-white"
    >
      <style>{`
        @keyframes spider-float {
          0%,100% { transform: translateY(0) rotate(-6deg); }
          50% { transform: translateY(-13px) rotate(6deg); }
        }
        @keyframes spider-glow {
          0%,100% { box-shadow: 0 0 15px #dc262633, 0 0 35px #dc262622; }
          50% { box-shadow: 0 0 30px #dc262688, 0 0 65px #dc262644; }
        }
        @keyframes number-float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }
        @keyframes number-glitch {
          0%,100% { transform: translate(0); }
          20% { transform: translate(-4px,2px); }
          40% { transform: translate(4px,-2px); }
          60% { transform: translate(-2px,-1px); }
          80% { transform: translate(3px,1px); }
        }
        @keyframes thwip {
          0%,100% { transform: rotate(12deg) translateY(0); }
          50% { transform: rotate(17deg) translateY(-8px); }
        }
        @keyframes web-draw {
          from { stroke-dashoffset: 500; opacity: 0; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes web-shot {
          0% { transform: scale(0); opacity: 1; }
          75% { opacity: .8; }
          100% { transform: scale(1); opacity: 0; }
        }
        @keyframes web-line {
          0% { stroke-dashoffset: 300; opacity: 0; }
          20% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
        @keyframes button-pulse {
          0%,100% { box-shadow: 5px 5px 0 #dc2626; }
          50% { box-shadow: 5px 5px 0 #dc2626, 0 0 25px #2563eb88; }
        }
        .spider-emblem { animation: spider-float 4s ease-in-out infinite, spider-glow 3s ease-in-out infinite; }
        .spider-number { animation: number-float 5s ease-in-out infinite; }
        .spider-page:has(.spider-number:hover) .spider-number { animation: number-glitch .35s linear infinite; }
        .spider-thwip { animation: thwip 2s ease-in-out infinite; }
        .spider-web { stroke-dasharray: 500; animation: web-draw 2.5s ease-out both; }
        .spider-shot { animation: web-shot .65s ease-out forwards; }
        .spider-shot-line { stroke-dasharray: 300; animation: web-line .7s ease-out forwards; }
        .spider-button { animation: button-pulse 3s ease-in-out infinite; }
        .spider-button:hover { animation: none; }
        @media (prefers-reduced-motion: reduce) {
          .spider-page *, .spider-page *::before, .spider-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <button
        onClick={toggleMusic}
        aria-label={music ? "Pause background music" : "Play background music"}
        className="absolute right-5 top-5 z-30 flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-red-500 hover:bg-red-600"
      >
        <FontAwesomeIcon icon={music ? faVolumeHigh : faVolumeXmark} />
        {music && (
          <span className="absolute -bottom-1 -right-1 size-3 animate-pulse rounded-full border-2 border-[#080b18] bg-green-400" />
        )}
      </button>

      {/* Background dots */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Mouse-following spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-150"
        style={{
          background: `radial-gradient(350px circle at ${pointer.x}% ${pointer.y}%, rgba(220,38,38,0.13), transparent 75%)`,
        }}
      />

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-32 -top-32 size-96 animate-pulse rounded-full bg-red-600/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 size-96 animate-pulse rounded-full bg-blue-600/20 blur-[100px]" />

      {/* Top right animated web */}
      <svg
        className="pointer-events-none absolute -right-16 -top-16 w-80 text-white/15 sm:right-0 sm:top-0 sm:w-96"
        viewBox="0 0 300 300"
        fill="none"
      >
        <g className="spider-web" stroke="currentColor" strokeWidth="1.5">
          <path d="M300 0 L0 300 M300 0 L150 300 M300 0 L300 300 M300 0 L0 150 M300 0 L150 150 M300 0 L300 150 M300 0 L150 0" />
          <path d="M250 0 Q240 100 150 150 Q100 220 0 250 M200 0 Q190 80 150 100 Q80 190 0 200" />
        </g>
      </svg>

      {/* Bottom left web */}
      <svg
        className="pointer-events-none absolute -bottom-12 -left-12 w-64 rotate-180 text-white/10"
        viewBox="0 0 300 300"
        fill="none"
      >
        <g className="spider-web" stroke="currentColor" strokeWidth="2">
          <path d="M300 0 L0 300 M300 0 L150 300 M300 0 L300 300 M300 0 L0 150 M300 0 L150 150 M300 0 L300 150" />
          <circle cx="300" cy="0" r="8" fill="currentColor" />
        </g>
      </svg>

      {/* Click web-shooting effect */}
      {web && (
        <svg
          key={web.id}
          className="pointer-events-none absolute z-20 overflow-visible"
          style={{ left: web.x, top: web.y }}
          width="1"
          height="1"
        >
          <circle
            className="spider-shot"
            r="65"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
          />
          <circle
            className="spider-shot"
            r="35"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2"
          />
          <path
            className="spider-shot-line"
            d="M0 0 L-90 -90 M0 0 L90 -90 M0 0 L-90 90 M0 0 L90 90 M0 0 L0 -120 M0 0 L0 120"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>
      )}

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        {/* Spider emblem */}
        <div className="spider-emblem relative mx-auto mb-7 flex size-20 items-center justify-center rounded-2xl border-2 border-red-500 bg-red-600 text-4xl text-white shadow-[5px_5px_0px_#2563eb]">
          <FontAwesomeIcon icon={faSpider} />
        </div>

        <p className="mb-3 text-sm font-black uppercase tracking-[0.4em] text-red-500">
          Your friendly neighborhood
        </p>

        {/* Animated 404 */}
        <div className="relative mb-2">
          <h1
            className="spider-number select-none text-[clamp(7rem,22vw,15rem)] font-black italic leading-[0.85] tracking-[-0.09em] text-white"
            style={{ textShadow: "7px 7px 0 #dc2626, 14px 14px 0 #2563eb" }}
          >
            404
          </h1>

          <span className="spider-thwip absolute -right-1 top-0 rounded-md bg-yellow-400 px-3 py-1 text-xs font-black uppercase text-black shadow-lg sm:right-12">
            THWIP!
          </span>
        </div>

        {/* Heading */}
        <div className="mx-auto mb-5 mt-10 inline-block -rotate-2 border-2 border-white bg-red-600 px-5 py-2 shadow-[5px_5px_0px_#2563eb] transition-transform duration-300 hover:rotate-2 hover:scale-105">
          <h2 className="text-2xl font-black uppercase italic tracking-tight sm:text-4xl">
            PAGE NOT FOUND!
          </h2>
        </div>

        <p className="mx-auto mb-8 max-w-md text-base leading-7 text-slate-300 sm:text-lg">
          Looks like this page got caught in a web...
          <br />
          <span className="font-bold text-white">
            Even Spider-Man can't find it!
          </span>
          <br />
          Let's swing back to somewhere safe.
        </p>

        {/* Interactive CTA */}
        <NavLink
          to="/"
          onClick={(e) => e.stopPropagation()}
          className="spider-button group relative inline-flex items-center gap-3 overflow-hidden border-2 border-white bg-blue-600 px-7 py-4 font-black uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-600 hover:shadow-[7px_7px_0px_#2563eb] active:translate-y-0"
        >
          <span className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-500 group-hover:translate-x-full" />
          <FontAwesomeIcon
            icon={faArrowLeft}
            className="relative transition-transform duration-300 group-hover:-translate-x-2"
          />
          <span className="relative">Swing back home</span>
        </NavLink>

        <p className="mt-12 text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
          With great power comes great navigation.
        </p>

        <p className="mt-4 text-[10px] font-medium tracking-wider text-slate-600">
          Psst... click anywhere to shoot a web. 🕸️
        </p>
      </div>
    </section>
  );
}

// Spiderman Music
// Original 90s superhero-cartoon rock theme (E minor, ~150 BPM)
// Style: distorted power chords, palm-muted chug, brass hook, rock drums.
// Same API as before: const m = createSpiderMusic(); m.start(); m.stop(); m.destroy();
const createSpiderMusic = () => {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioContext();
  const master = ctx.createGain();
  const compressor = ctx.createDynamicsCompressor();

  master.gain.value = 0.0001;
  compressor.threshold.value = -16;
  compressor.ratio.value = 5;
  master.connect(compressor);
  compressor.connect(ctx.destination);

  const BPM = 150;
  const STEP = 60 / BPM / 2; // eighth note
  const E4 = 329.63;
  const semi = (n, base = E4) => base * Math.pow(2, n / 12);

  // Chord roots per bar, in semitones from E (Em Em C D | Em Em C B)
  const roots = [0, 0, -4, -2, 0, 0, -4, -5];

  // Lead hook per bar (8 eighth-notes each), semitones from E4, null = rest
  const lead = [
    [7, null, 7, 10, 12, null, 10, 7],
    [12, null, 14, 12, 10, 7, null, null],
    [7, null, 7, 12, 15, null, 12, 7],
    [14, null, 12, 10, 9, 7, 9, 10],
    [7, null, 7, 10, 12, 14, 15, 14],
    [15, null, 14, 12, 10, null, 7, 10],
    [12, null, 12, 15, 19, null, 15, 12],
    [14, 12, 11, 9, 7, null, null, null],
  ];

  // Distortion curve for the "electric guitar" sound
  const makeCurve = (k) => {
    const n = 1024,
      curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
    }
    return curve;
  };
  const distCurve = makeCurve(60);

  const env = (gain, t, peak, attack, dur) => {
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  };

  const tone = (
    freq,
    t,
    dur,
    type,
    vol,
    { detune = 0, cutoff = 4000, attack = 0.01 } = {},
  ) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    osc.detune.value = detune;
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    env(gain, t, vol, attack, dur);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  };

  // Distorted power chord (root + fifth + octave)
  const guitar = (rootFreq, t, dur, vol, muted = false) => {
    const shaper = ctx.createWaveShaper();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    shaper.curve = distCurve;
    shaper.oversample = "4x";
    filter.type = "lowpass";
    filter.frequency.value = muted ? 900 : 2600;
    env(gain, t, vol, 0.005, dur);
    [1, 1.5, 2].forEach((mult, i) => {
      [-7, 7].forEach((d) => {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(rootFreq * mult, t);
        osc.detune.value = d + i;
        osc.connect(shaper);
        osc.start(t);
        osc.stop(t + dur + 0.05);
      });
    });
    shaper.connect(filter);
    filter.connect(gain);
    gain.connect(master);
  };

  const kick = (t) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.14);
    env(gain, t, 0.55, 0.004, 0.22);
    osc.connect(gain);
    gain.connect(master);
    osc.start(t);
    osc.stop(t + 0.25);
  };

  const noiseHit = (t, dur, vol, hp) => {
    const buffer = ctx.createBuffer(
      1,
      Math.ceil(ctx.sampleRate * dur),
      ctx.sampleRate,
    );
    const d = buffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    src.buffer = buffer;
    filter.type = "highpass";
    filter.frequency.value = hp;
    env(gain, t, vol, 0.003, dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    src.start(t);
  };
  const snare = (t) => {
    noiseHit(t, 0.17, 0.3, 1500);
    tone(190, t, 0.1, "triangle", 0.2);
  };
  const hat = (t, open = false) => noiseHit(t, open ? 0.12 : 0.04, 0.07, 7000);

  // Brass-style hook voice (saw stack, bright attack)
  const brass = (freq, t, dur, vol) => {
    tone(freq, t, dur, "sawtooth", vol, {
      detune: -6,
      cutoff: 3200,
      attack: 0.02,
    });
    tone(freq, t, dur, "sawtooth", vol * 0.8, {
      detune: 6,
      cutoff: 3200,
      attack: 0.02,
    });
    tone(freq * 2, t, dur, "square", vol * 0.25, {
      cutoff: 5000,
      attack: 0.02,
    });
  };

  // Rising "web swing" sweep to mark the end of a phrase
  const sweep = (t) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(1760, t + STEP * 2);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(600, t);
    filter.frequency.exponentialRampToValueAtTime(5000, t + STEP * 2);
    env(gain, t, 0.05, 0.05, STEP * 2.2);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    osc.start(t);
    osc.stop(t + STEP * 2.3);
  };

  let step = 0;
  let nextTime = 0;
  let timer = null;
  let playing = false;

  const scheduleStep = (t) => {
    const bar = Math.floor(step / 8) % roots.length;
    const beat = step % 8;
    const rootSemi = roots[bar];
    const rootFreq = semi(rootSemi, E4 / 4); // E2 region for guitar/bass

    // Palm-muted chug on every eighth, open ring on the downbeat
    guitar(
      rootFreq,
      t,
      beat === 0 ? STEP * 1.8 : STEP * 0.55,
      beat === 0 ? 0.07 : 0.055,
      beat !== 0,
    );
    // Bass doubles the root an octave down
    tone(rootFreq / 2, t, STEP * 0.9, "triangle", 0.2, { cutoff: 600 });

    // Drums: rock beat with a driving kick pattern
    if (beat === 0 || beat === 3 || (beat === 4 && bar % 2 === 1)) kick(t);
    if (beat === 2 || beat === 6) snare(t);
    hat(t, beat % 4 === 3);

    // Lead hook, doubled with brass and a quieter octave above
    const n = lead[bar][beat];
    if (n !== null) {
      const f = semi(n);
      brass(f, t, STEP * 0.95, 0.06);
      tone(f * 2, t, STEP * 0.6, "square", 0.012, { cutoff: 5000 });
    }

    // Big brass stab on the first beat of every second bar
    if (beat === 0 && bar % 2 === 0) {
      brass(semi(rootSemi, E4 / 2), t, STEP * 2, 0.05);
      brass(semi(rootSemi + 7, E4 / 2), t, STEP * 2, 0.04);
    }

    // Swing sweep + crash at the turnaround
    if (bar === 7 && beat === 6) sweep(t);
    if (bar === 0 && beat === 0 && step > 0) noiseHit(t, 0.6, 0.09, 5000);

    step++;
  };

  // Look-ahead scheduler keeps the tempo tight (setInterval alone drifts)
  const scheduler = () => {
    while (nextTime < ctx.currentTime + 0.15) {
      scheduleStep(nextTime);
      nextTime += STEP;
    }
  };

  const start = async () => {
    await ctx.resume();
    if (playing) return;
    playing = true;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.3);
    nextTime = ctx.currentTime + 0.05;
    scheduler();
    timer = setInterval(scheduler, 25);
  };

  const stop = () => {
    playing = false;
    clearInterval(timer);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
  };

  const destroy = () => {
    stop();
    ctx.close();
  };

  return { start, stop, destroy };
};
