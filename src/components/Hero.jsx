import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWandMagicSparkles,
  faArrowRight,
  faCode,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";

import heroImg from "../assets/programming.svg";

const techStack = ["React.js", "Vite", "Tailwind CSS"];

export default function Hero() {
  return (
    <section className="hero-section relative overflow-hidden bg-white">
      {/* Subtle background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-20">
        {/* CONTENT */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          {/* HEADING */}
          <h1 className="display-title mb-6 max-w-2xl">
            Ideas, experiments{" "}
            <span className="display-title__accent">&amp; products.</span>
          </h1>

          <p className="-mt-3 mb-6 text-sm font-semibold tracking-[0.08em] text-gray-500 uppercase sm:text-base">
            BUILD. CREATE. INNOVATE.
          </p>

          {/* DESCRIPTION */}
          <p className="mb-8 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            I'm Vatsal Saxena. A collection of projects built throughout my
            journey from learning experiments and tutorials to real-world web
            applications and products. Each one reflects something I explored,
            learned, and brought to life with code.
          </p>

          {/* ACTIONS */}
          <div className="mb-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <NavLink to="/projects" className="main-btn">
              Explore Projects
              <FontAwesomeIcon
                icon={faArrowRight}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </NavLink>

            <NavLink to="/about" className="main-btn btn-white">
              <FontAwesomeIcon icon={faCode} aria-hidden="true" />
              About Me
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                aria-hidden="true"
                className="text-xs"
              />
            </NavLink>
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="relative flex items-center justify-center">
          {/* Decorative frame */}
          <div aria-hidden="true" className="absolute inset-4  sm:inset-8" />

          <img
            src={heroImg}
            alt="Programming illustration representing web development"
            className="relative z-10 h-auto w-full max-w-xl object-contain"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
