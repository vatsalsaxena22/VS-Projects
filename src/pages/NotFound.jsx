
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSpider } from "@fortawesome/free-solid-svg-icons";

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
      <svg className="pointer-events-none absolute -right-16 -top-16 w-80 text-white/15 sm:right-0 sm:top-0 sm:w-96" viewBox="0 0 300 300" fill="none">
        <g className="spider-web" stroke="currentColor" strokeWidth="1.5">
          <path d="M300 0 L0 300 M300 0 L150 300 M300 0 L300 300 M300 0 L0 150 M300 0 L150 150 M300 0 L300 150 M300 0 L150 0" />
          <path d="M250 0 Q240 100 150 150 Q100 220 0 250 M200 0 Q190 80 150 100 Q80 190 0 200" />
        </g>
      </svg>

      {/* Bottom left web */}
      <svg className="pointer-events-none absolute -bottom-12 -left-12 w-64 rotate-180 text-white/10" viewBox="0 0 300 300" fill="none">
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
          <circle className="spider-shot" r="65" fill="none" stroke="#fff" strokeWidth="2" />
          <circle className="spider-shot" r="35" fill="none" stroke="#dc2626" strokeWidth="2" />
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
          <FontAwesomeIcon icon={faArrowLeft} className="relative transition-transform duration-300 group-hover:-translate-x-2" />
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
