"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Person = {
  name: string;
  role: string;
  focus: string;
};

type Department = {
  name: string;
  description: string;
  people: Person[];
};

const departments: Department[] = [
  {
    name: "Management",
    description: "Providing direction and overseeing business operations.",
    people: [
      {
        name: "Ayomiposi Micheal",
        role: "Executive Officer",
        focus: "Management & administration",
      },
    ],
  },
  {
    name: "Human Resources",
    description: "Supporting people, development, and organizational growth.",
    people: [
      {
        name: "Happiness Ogbeifun",
        role: "Human Resources",
        focus: "People & administration",
      },
    ],
  },
  {
    name: "Engineering & Project Management",
    description: "Turning plans into structures that last.",
    people: [
      {
        name: "Samuel Oyinloye",
        role: "Surveyor",
        focus: "Surveying",
      },
      {
        name: "Kamaldeen Ojulari",
        role: "Architect Intern",
        focus: "Architecture",
      },
      {
        name: "Ojomolade Toyosi",
        role: "Civil Engineer",
        focus: "Engineering ",
      },
    ],
  },
  {
    name: "Creative",
    description: "Communicating ideas through creativity and design.",
    people: [
      {
        name: "Mariam Ogunbayo",
        role: "Creative Communications & Social Media",
        focus: "Communications & social media",
      },
      {
        name: "Rejoicing Daniel",
        role: "Creative Communications & Social Media",
        focus: "Communications & social media",
      },
      {
        name: "Micheal Uwokpen",
        role: "Creative Graphic Officer",
        focus: "Graphic design",
      },
      {
        name: "Mariam Ganiu",
        role: "Creative Coordinator Intern",
        focus: "Creative support",
      },
    ],
  },
  {
    name: "Sales & Marketing",
    description: "Connecting clients with opportunities.",
    people: [
      {
        name: "Lucia Egbujor",
        role: "Growth Executive",
        focus: "Business growth",
      },
      {
        name: "Chioma Ikeionwu",
        role: "Sales Executive",
        focus: "Sales growth",
      },
    ],
  },
  {
    name: "Client Relations",
    description: "Building lasting relationships through service.",
    people: [
      {
        name: "Morenikeji Kolade",
        role: "Customer Care",
        focus: "Client relations",
      },
      {
        name: "Jennifer Uba",
        role: "Customer Care",
        focus: "Client support",
      },
    ],
  },
  {
    name: "Business Development",
    description: "Identifying opportunities and building partnerships.",
    people: [
      {
        name: "Olayinka Adaramoye",
        role: "Business Development",
        focus: "Business development",
      },
    ],
  },
  {
    name: "IT",
    description: "Supporting the systems and technology behind our operations.",
    people: [
      {
        name: "Favour Adebimpe",
        role: "IT Officer",
        focus: "Technology & IT support",
      },
    ],
  },
  {
    name: "Legal",
    description: "Providing legal guidance and professional support.",
    people: [
      {
        name: "Ayotoye Olajumoke Muinat",
        role: "Legal Officer",
        focus: "Legal services",
      },
    ],
  },
  {
    name: "Accounting",
    description: "Managing financial records and accountability.",
    people: [
      {
        name: "Elizabeth Ajilore",
        role: "Account Officer",
        focus: "Accounting & finance",
      },
    ],
  },
  {
    name: "Administration",
    description: "Keeping daily operations organized and efficient.",
    people: [
      {
        name: "Odunayo Ekunjesu",
        role: "Personal Assistant",
        focus: "Administrative support",
      },
      {
        name: "Boluwatife Atomode",
        role: "Intern",
        focus: "Administrative support",
      },
    ],
  },
];

export default function People() {
  const [active, setActive] = useState("All");
  const reduce = useReducedMotion();

  const visibleDepartments =
    active === "All"
      ? departments
      : departments.filter((department) => department.name === active);

  const reveal = (delay = 0) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: {
      once: true,
      amount: 0.15,
    },
    transition: {
      duration: reduce ? 0 : 0.5,
      delay: reduce ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <main className="min-h-screen overflow-x-clip bg-neutral-50 text-neutral-900">
      {/* HERO SECTION */}
      <section className="border-b border-neutral-200 px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40 lg:pb-32 lg:pt-44">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-6xl">
            <h1 className="font-serif text-[clamp(3.4rem,8vw,8rem)] font-light leading-[1.02] tracking-[-0.055em]">
              <motion.span {...reveal(0.05)} className="block">
                Great things are
              </motion.span>

              <motion.span {...reveal(0.15)} className="block text-neutral-400">
                built by people.
              </motion.span>
            </h1>
          </div>
        </div>
      </section>

      {/* PEOPLE DIRECTORY */}
      <section id="our-people" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid min-w-0 gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-20">
            {/* DEPARTMENT SIDEBAR */}
            <aside className="min-w-0 self-start lg:sticky lg:top-28">
              <motion.div {...reveal()}>
                <h2 className="font-serif text-4xl font-light leading-tight tracking-[-0.035em] sm:text-5xl">
                  Meet our
                  <span className="block text-neutral-400">people</span>
                </h2>

                <div className="mt-8 hidden h-px bg-neutral-200 lg:block" />
              </motion.div>

              {/* Department Navigation */}
              <nav
                aria-label="Filter by department"
                className="mt-8 flex min-w-0 gap-2 overflow-x-auto pb-3 lg:mt-9 lg:flex-col lg:overflow-visible lg:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {[
                  "All",
                  ...departments.map((department) => department.name),
                ].map((name) => {
                  const isActive = active === name;

                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setActive(name)}
                      aria-pressed={isActive}
                      className={`shrink-0 rounded-xl border px-5 py-3.5 text-left text-xs font-medium leading-relaxed tracking-[0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#091e3b] lg:w-full ${
                        isActive
                          ? "border-[#091e3b] bg-[#091e3b] text-white"
                          : "border-neutral-200 bg-white text-neutral-600 hover:border-[#091e3b] hover:bg-[#091e3b] hover:text-white"
                      }`}
                    >
                      {name}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* RIGHT CONTENT */}
            <div className="min-w-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.25,
                    ease: EASE,
                  }}
                  className="space-y-20 lg:space-y-28"
                >
                  {visibleDepartments.map((department) => {
                    const singlePerson = department.people.length === 1;

                    return (
                      <section
                        key={department.name}
                        aria-label={department.name}
                        className="min-w-0"
                      >
                        {/* DEPARTMENT HEADING */}
                        <motion.div {...reveal()} className="mb-9 sm:mb-11">
                          <h3 className="max-w-2xl break-words font-serif text-4xl font-light leading-[1.1] tracking-[-0.04em] sm:text-5xl">
                            {department.name}
                          </h3>

                          <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-500">
                            {department.description}
                          </p>
                        </motion.div>

                        {/* EMPLOYEE CARDS */}
                        <ul className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
                          {department.people.map((person, index) => (
                            <motion.li
                              key={`${department.name}-${person.name}`}
                              {...reveal(Math.min(index * 0.05, 0.15))}
                              className={`min-w-0 ${
                                singlePerson ? "md:col-span-2" : ""
                              }`}
                            >
                              <article className="group flex h-full min-h-[260px] min-w-0 flex-col justify-between rounded-[22px] border border-neutral-200 bg-white p-7 transition-colors duration-200 ease-out hover:border-[#091e3b] hover:bg-[#091e3b] sm:min-h-[285px] sm:p-9">
                                <div className="mt-10">
                                  <h4
                                    className={`max-w-xl break-words font-serif font-light leading-[1.15] tracking-[-0.035em] text-neutral-900 transition-colors duration-200 group-hover:text-white ${
                                      singlePerson
                                        ? "text-3xl sm:text-4xl"
                                        : "text-3xl"
                                    }`}
                                  >
                                    {person.name}
                                  </h4>

                                  <p className="mt-3 break-words text-sm leading-relaxed text-neutral-500 transition-colors duration-200 group-hover:text-white">
                                    {person.role}
                                  </p>
                                </div>

                                {/* STAFF FOCUS */}
                                <div className="mt-9">
                                  <div className="mb-5 h-px w-full bg-neutral-200 transition-colors duration-200 group-hover:bg-white/30" />

                                  <p className="break-words text-[11px] font-medium uppercase leading-relaxed tracking-[0.13em] text-neutral-400 transition-colors duration-200 group-hover:text-white">
                                    {person.focus}
                                  </p>
                                </div>
                              </article>
                            </motion.li>
                          ))}
                        </ul>
                      </section>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
