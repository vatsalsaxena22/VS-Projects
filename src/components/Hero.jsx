import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCode,
  faGraduationCap,
  faLayerGroup,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

import heroImg from "../assets/programming.svg";

const stack = ["React", "Vite", "Tailwind CSS", "JavaScript"];

export default function Hero() {
  return (
    <section className="hero-section relative isolate overflow-hidden bg-white">
      {/* Background layers */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#233dff]/10 blur-3xl sm:h-[28rem] sm:w-md"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:gap-14 sm:px-8 sm:py-10 lg:grid-cols-2 lg:gap-16 lg:py-12">
        {/* CONTENT */}
        <div className="flex flex-col items-start text-start lg:items-start lg:text-left">
          {/* Eyebrow pill */}
          <p
            className=" mb-5 inline-flex items-center gap-2 rounded-full border border-[#233dff]/20 bg-[#233dff]/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#233dff] sm:text-xs"
          
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#233dff] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#233dff]" />
            </span>
            Build. Create. Innovate.
          </p>

          {/* Heading */}
          <h1 className="mb-5 max-w-2xl text-balance text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl lg:text-[4.25rem]">
            Ideas, experiments{" "}
            <span className="text-[#233dff]">&amp; products.</span>
          </h1>

          {/* Description */}
          <p className=" mb-8 max-w-xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Welcome to{" "}
            <strong className="font-semibold text-gray-900">
              VS Projects
            </strong>
            . Ideas, experiments, and real-world products built along my coding journey each one a problem explored and brought to life with code.
          </p>

          {/* Actions: stacked & full-width on mobile, inline from sm up */}
          <div
            className=" flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            style={{ "--d": "240ms" }}
          >
            <NavLink
              to="/projects"
              className="main-btn group w-full justify-center sm:w-auto"
            >
              Explore Projects
              <FontAwesomeIcon
                icon={faArrowRight}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </NavLink>

            <NavLink
              to="/about"
              className="main-btn btn-white group w-full justify-center sm:w-auto"
            >
              <FontAwesomeIcon icon={faCode} aria-hidden="true" />
              About Me
            </NavLink>
          </div>

          {/* Tech stack */}
          <div
            className=" mt-9 flex flex-col items-center gap-3 lg:items-start"
            style={{ "--d": "320ms" }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
              Built with
            </span>
            <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-gray-200 bg-white/80 px-3 py-1 text-xs font-medium text-gray-700 shadow-sm backdrop-blur sm:text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* VISUAL */}
        <div className=" relative mx-auto w-full max-w-[19rem] sm:max-w-md lg:max-w-xl">
          <img
            src={heroImg}
            alt="Programming illustration representing web development"
            className="hero-float relative z-10 h-auto w-full object-contain drop-shadow-xl"
            fetchPriority="high"
            decoding="async"
            width="640"
            height="520"
          />

          {/* Floating badges */}
          <FloatBadge
            icon={faGraduationCap}
            label="Learning"
            className="left-0 top-3 sm:-left-4"
          />
          <FloatBadge
            icon={faLayerGroup}
            label="Side Projects"
            className="hero-float-delay right-0 top-1/2 sm:-right-4"
          />
          <FloatBadge
            icon={faRocket}
            label="Products"
            className="bottom-4 left-2 sm:left-6"
          />
        </div>
      </div>
    </section>
  );
}

function FloatBadge({ icon, label, className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`hero-float absolute z-20 flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-gray-800 shadow-lg shadow-[#233dff]/10 backdrop-blur sm:px-4 sm:py-2.5 sm:text-sm ${className}`}
    >
      <span className="grid h-6 w-6 place-items-center rounded-lg bg-[#233dff] text-[10px] text-white sm:h-7 sm:w-7 sm:text-xs">
        <FontAwesomeIcon icon={icon} />
      </span>
      {label}
    </div>
  );
}
