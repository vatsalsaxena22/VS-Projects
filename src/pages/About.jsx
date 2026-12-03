import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCode,
  faDatabase,
  faServer,
} from "@fortawesome/free-solid-svg-icons";

import myPic from "../assets/Profile.jpg";
import PageIntro from "../components/PageIntro";
import VSTrio from "../components/VSTrio";
import skills from "../data/skills";

const buildAreas = [
  {
    icon: faCode,
    title: "Frontend",
    text: "Responsive interfaces and modern web experiences, with care for usability and detail.",
  },
  {
    icon: faServer,
    title: "Backend",
    text: "APIs and application logic that keep products reliable and easy to extend.",
  },
  {
    icon: faDatabase,
    title: "Data & deployment",
    text: "Database design, hosting, and the steps that take an application into production.",
  },
];

const highlights = [
  { value: "3+", label: "Years building" },
  { value: "100+", label: "Projects" },
  { value: "50+", label: "Live projects" },
];

export default function About() {
  return (
    <section id="about" className="page-section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <PageIntro
          eyebrow="About me"
          title="Full-Stack Developer"
          accent="building for the web."
          description="I turn ideas into practical digital products, from the first interface to the systems behind it."
          className="mb-10 sm:mb-14"
        />

        {/* PROFILE */}
        <article className="surface-card relative isolate overflow-hidden rounded-2xl p-4 sm:rounded-3xl sm:p-6 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-brand/10 blur-3xl"
          />

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[minmax(16rem,0.8fr)_1.5fr] lg:items-center lg:gap-12">
            <div className="relative overflow-hidden rounded-xl bg-gray-100 sm:rounded-2xl">
              <img
                src={myPic}
                alt="Portrait of Vatsal Saxena"
                width={600}
                height={700}
                loading="lazy"
                decoding="async"
                className="aspect-4/5 w-full object-cover object-center sm:aspect-16/10 lg:aspect-4/5"
              />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm backdrop-blur sm:bottom-4 sm:left-4">
                Based in India
              </span>
            </div>

            <div className="px-1 pb-1 sm:px-2 lg:px-0">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-brand">
                The person behind the projects
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
                Hi, I'm Vatsal Saxena
              </h2>

              <div className="mt-4 max-w-2xl space-y-3 text-sm leading-7 text-gray-600 sm:text-base">
                <p>
                  I’m a Full-Stack Developer who enjoys turning ideas into
                  practical digital products.
                </p>
                <p>
                  My work spans frontend development, backend systems, APIs,
                  databases, and deployment. I’ve worked on personal projects,
                  freelance work, and professional applications.
                </p>
                <p>
                  I care about clean implementation, useful interfaces, and
                  building software that is easy to maintain.
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-3 divide-x divide-gray-200 border-t border-gray-200 pt-5 sm:mt-8 sm:pt-6">
                {highlights.map(({ value, label }) => (
                  <div key={label} className="px-2 first:pl-0 sm:px-4">
                    <dd className="text-xl font-bold tracking-tight text-gray-950 sm:text-2xl">
                      {value}
                    </dd>
                    <dt className="mt-1 text-[0.68rem] leading-4 text-gray-500 sm:text-xs">
                      {label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </article>

        {/* EXPERTISE */}
        <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="expertise-heading">
          <div className="mb-6 max-w-2xl sm:mb-8">
            <p className="eyebrow mb-3">What I do</p>
            <h2 id="expertise-heading" className="section-title text-2xl sm:text-3xl">
              From idea to production.
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
              I work across the stack to build complete, dependable web
              experiences.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {buildAreas.map(({ icon, title, text }, index) => (
              <article
                key={title}
                className="surface-card flex gap-4 rounded-2xl p-5 sm:flex-col sm:p-6"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand sm:size-12">
                  <FontAwesomeIcon icon={icon} aria-hidden="true" />
                </span>
                <div>
                  <p className="mb-1 text-xs font-semibold tracking-[0.12em] text-gray-400">
                    0{index + 1}
                  </p>
                  <h3 className="text-base font-bold text-gray-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TOOLKIT */}
        <section
          className="border-y border-gray-200 py-10 sm:py-12"
          aria-labelledby="toolkit-heading"
        >
          <div className="grid gap-5 sm:gap-8 lg:grid-cols-[minmax(14rem,0.65fr)_1.35fr] lg:items-center">
            <div>
              <p className="eyebrow mb-3">My toolkit</p>
              <h2 id="toolkit-heading" className="section-title text-2xl sm:text-3xl">
                Tools I work with.
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Technologies I use to shape, build, and ship ideas.
              </p>
            </div>

            <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Technologies and skills">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-medium text-gray-600 sm:text-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* WORK LINKS */}
        <section className="pt-12 sm:pt-16 lg:pt-20" aria-labelledby="work-heading">
          <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-3">Across the web</p>
              <h2 id="work-heading" className="section-title text-2xl sm:text-3xl">
                Explore my work.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
                A few connected spaces for my profile, projects, and software
                experiments.
              </p>
            </div>
            <NavLink to="/projects" className="main-btn w-full sm:w-auto">
              Browse projects
              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </NavLink>
          </div>

          <VSTrio />
        </section>
      </div>
    </section>
  );
}
