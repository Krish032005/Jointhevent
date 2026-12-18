
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ArrowDownRight,
  Footprints,
  Trophy,
  Clock3,
  Users,
  Check,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const BOOKING_URL =
  "https://jointhevent.com/events/run-for-nature-like-pari-season-1-5x3263";

const races = [
  {
    distance: "05",
    suffix: "K",
    name: "The Fun Run",
    category: "Open For Everyone",
    price: "₹499",
    description:
      "Start your journey, enjoy the energy and experience the joy of running together.",
    age: "All age groups",
    image:
      "https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=1200&q=90",
    features: [
      "Open to all age groups",
      "Race BIB",
      "Finisher medal",
      "Digital certificate",
    ],
    theme: "light",
  },
  {
    distance: "10",
    suffix: "K",
    name: "The Competitive Run",
    category: "For The Challengers",
    price: "₹699",
    description:
      "Push your limits, challenge your pace and compete for an unforgettable finish.",
    age: "18 years and above",
    image:
      "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=1200&q=90",
    features: [
      "Electronic chip timing",
      "Race BIB",
      "Finisher medal",
      "Digital certificate",
    ],
    theme: "dark",
  },
];

export default function RaceCategories() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".race-heading-item", {
        y: 45,
        opacity: 0,
      });

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      })
        .to(".race-heading-item", {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        });

      gsap.from(".race-card", {
        y: 65,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".race-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="races"
      className="relative overflow-hidden bg-[var(--primary)] py-24 text-white sm:py-28 lg:py-20"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* SECTION HEADING */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">

          <div>
            <div className="race-heading-item mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[var(--accent)]" />
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--accent)]">
                Find Your Distance
              </span>
            </div>

            <div className="overflow-hidden">
              <h2 className="race-heading-item text-[clamp(3rem,7vw,6rem)] font-black uppercase leading-[0.88] tracking-[-0.065em]">
                TWO WAYS.
                <br />
                <span
                  className="text-transparent"
                  style={{
                    WebkitTextStroke: "1.5px var(--accent)",
                  }}
                >
                  ONE SPIRIT.
                </span>
              </h2>
            </div>
          </div>
                <div className="race-heading-item max-w-md">
                    <span className="mb-3 block h-[3px] w-12 rounded-full bg-[var(--accent)]" />

                    <p className="text-base font-medium leading-8 tracking-wide text-white/75 sm:text-lg">
                        Whether you're running for the{" "}
                        <span className="font-bold text-[var(--accent)]">experience</span> or chasing
                        your <span className="font-bold text-white">personal best</span>, choose
                        your distance and be part of something{" "}
                        <span className="font-bold text-[var(--accent)]">bigger.</span>
                    </p>
                </div>
          
        </div>

        {/* RACE CARDS */}
        <div className="race-grid grid grid-cols-1 gap-6 lg:grid-cols-2">

          {races.map((race, index) => {
            const isDark = race.theme === "dark";

            return (
              <div
                key={race.distance}
                className={`race-card group relative overflow-hidden rounded-3xl ${
                  isDark
                    ? "bg-[var(--accent)] text-[var(--primary)]"
                    : "border border-white/15 bg-[var(--primary-light)] text-white"
                }`}
              >
                {/* IMAGE */}
                <div className="relative h-[260px] overflow-hidden sm:h-[320px]">

                  <img
                    src={race.image}
                    alt={`${race.distance}${race.suffix} running event`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div
                    className={`absolute inset-0 ${
                      isDark
                        ? "bg-gradient-to-t from-[var(--primary)]/80 via-[var(--primary)]/10 to-transparent"
                        : "bg-gradient-to-t from-[var(--primary-dark)]/85 via-[var(--primary-dark)]/10 to-transparent"
                    }`}
                  />

                  {/* DISTANCE */}
                  <div className="absolute left-6 top-6 flex items-baseline gap-1">
                    <span className="text-6xl font-black leading-none tracking-tighter text-white sm:text-7xl">
                      {race.distance}
                    </span>
                    <span className="text-2xl font-black text-[var(--accent)]">
                      {race.suffix}
                    </span>
                  </div>

                  {/* CATEGORY TAG */}
                  <span className="absolute right-5 top-6 rounded-full border border-white/40 bg-black/20 px-4 py-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                    {race.category}
                  </span>

                  {/* IMAGE BOTTOM TITLE */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                      Race Category 0{index + 1}
                    </p>

                    <h3 className="text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
                      {race.name}
                    </h3>
                  </div>
                </div>

                {/* CARD CONTENT */}
                <div className="p-6 sm:p-8">

                  <div className="mb-7 flex flex-wrap items-end justify-between gap-4">

                    <div>
                      <p
                        className={`mb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                          isDark
                            ? "text-[var(--primary)]/60"
                            : "text-white/50"
                        }`}
                      >
                        Registration Fee
                      </p>

                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black tracking-tight sm:text-5xl">
                          {race.price}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            isDark
                              ? "text-[var(--primary)]/55"
                              : "text-white/50"
                          }`}
                        >
                          / participant
                        </span>
                      </div>
                    </div>

                    <div
                      className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
                        isDark
                          ? "bg-[var(--primary)]/10"
                          : "bg-white/10"
                      }`}
                    >
                      <Users size={15} />
                      {race.age}
                    </div>
                  </div>

                  <p
                    className={`mb-7 max-w-md text-sm leading-7 ${
                      isDark
                        ? "text-[var(--primary)]/70"
                        : "text-white/60"
                    }`}
                  >
                    {race.description}
                  </p>

                  {/* FEATURES */}
                  <div
                    className={`mb-8 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2 ${
                      isDark
                        ? "border-[var(--primary)]/15"
                        : "border-white/15"
                    }`}
                  >
                    {race.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2"
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isDark
                              ? "bg-[var(--primary)]/10"
                              : "bg-[var(--accent)]/15"
                          }`}
                        >
                          <Check
                            size={12}
                            className={
                              isDark
                                ? "text-[var(--primary)]"
                                : "text-[var(--accent)]"
                            }
                          />
                        </span>

                        <span
                          className={`text-xs font-semibold ${
                            isDark
                              ? "text-[var(--primary)]/75"
                              : "text-white/75"
                          }`}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* REGISTER BUTTON */}
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/button flex w-full items-center justify-between rounded-full px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
                      isDark
                        ? "bg-[var(--primary)] text-white hover:bg-white hover:text-[var(--primary)]"
                        : "bg-[var(--accent)] text-[var(--primary)] hover:bg-white"
                    }`}
                  >
                    Register For {race.distance}{race.suffix}

                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover/button:rotate-45 ${
                        isDark
                          ? "bg-[var(--accent)] text-[var(--primary)]"
                          : "bg-[var(--primary)] text-white"
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </a>

                </div>
              </div>
            );
          })}

        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">
            <Trophy size={19} className="text-[var(--accent)]" />
            <p className="text-xs font-bold uppercase tracking-wider text-white/70">
              Run Your Race. Make Every Step Count.
            </p>
          </div>

          <p className="text-xs text-white/40">
            Registration fees are subject to the official event terms.
          </p>

        </div>

      </div>
    </section>
  );
}
