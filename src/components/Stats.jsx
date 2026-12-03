import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolderOpen,
  faCode,
  faCalendarCheck,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";

import projects from "../data/projects";
import skills from "../data/skills";

const getDaysOfExperience = () => {
  const startDate = Date.UTC(2023, 9, 1);
  const now = new Date();

  const today = Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  return Math.floor((today - startDate) / 86400000);
};

const stats = [
  {
    end: projects.length,
    suffix: "+",
    label: "Projects",
    description: "Ideas brought to life",
    icon: faFolderOpen,
  },
  {
    end: skills.length,
    suffix: "+",
    label: "Technologies & Skills",
    description: "Tools in my developer toolkit",
    icon: faCode,
  },
  {
    end: getDaysOfExperience(),
    suffix: "+",
    label: "Days of Building",
    description: "Since October 2023",
    icon: faCalendarCheck,
  },
  {
    end: 100,
    suffix: "%",
    label: "Passion for Development",
    description: "Driven by curiosity",
    icon: faBolt,
  },
];

export default function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-gray-100 bg-gray-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* SECTION HEADER */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">

    

          <h2 className="display-title mb-5">
            A little progress,
            <span className="display-title__accent"> a lot of learning.</span>
          </h2>

          <p className="mx-auto max-w-full text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Every project is another opportunity to learn,
            experiment, and turn ideas into something real.
            Here's a snapshot of my journey so far.
          </p>
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {stats.map(
            ({ end, suffix, label, description, icon }, index) => (
              <div
                key={label}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-4 shadow-stats-card transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-card-hover sm:p-7"
              >
                {/* TOP ROW */}
                <div className="mb-5 flex items-center justify-between sm:mb-7">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 transition-transform duration-300 group-hover:scale-105 sm:size-12">
                    <FontAwesomeIcon
                      icon={icon}
                      className="text-xl"
                      aria-hidden="true"
                    />
                  </div>

                </div>

                {/* VALUE */}
                <div
                  className="mb-2 text-3xl leading-none font-bold tracking-tight text-gray-950 sm:text-5xl"
                  aria-label={`${end}${suffix} ${label}`}
                >
                  <span className="text-brand">
                    {inView ? (
                      <CountUp
                        end={end}
                        suffix={suffix}
                        duration={2.5}
                        separator=","
                        enableScrollSpy={false}
                      />
                    ) : (
                      "0"
                    )}
                  </span>
                </div>

                {/* LABEL */}
                <h3 className="mb-2 text-sm font-semibold tracking-tight text-gray-900 sm:text-lg">
                  {label}
                </h3>

                <p className="mt-auto mb-0 text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
                  {description}
                </p>

              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
