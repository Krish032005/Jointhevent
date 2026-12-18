
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Trophy,
  Medal,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const BOOKING_URL =
  "https://jointhevent.com/events/run-for-nature-like-pari-season-1-5x3263";

const prizeCategories = [
  {
    category: "10K MEN",
    subtitle: "Competitive Run",
    prizes: [
      { position: "01", amount: "₹10,000", label: "1st Prize" },
      { position: "02", amount: "₹7,000", label: "2nd Prize" },
      { position: "03", amount: "₹5,000", label: "3rd Prize" },
    ],
    featured: true,
  },
  {
    category: "10K WOMEN",
    subtitle: "Competitive Run",
    prizes: [
      { position: "01", amount: "₹10,000", label: "1st Prize" },
      { position: "02", amount: "₹7,000", label: "2nd Prize" },
      { position: "03", amount: "₹5,000", label: "3rd Prize" },
    ],
    featured: true,
  },
  {
    category: "5K RUN",
    subtitle: "Competitive Run",
    prizes: [
      { position: "01", amount: "₹5,000", label: "1st Prize" },
      { position: "02", amount: "₹3,000", label: "2nd Prize" },
      { position: "03", amount: "₹2,000", label: "3rd Prize" },
    ],
    featured: false,
  },
];

export default function PrizePool() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // SECTION HEADING ANIMATION
      gsap.fromTo(
        ".prize-label, .prize-title, .prize-description",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // PRIZE CARDS ANIMATION
      gsap.fromTo(
        ".prize-card",
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".prize-grid",
            start: "top 85%",
            once: true,
          },
        }
      );

      // PRIZE NOTE ANIMATION
      gsap.fromTo(
        ".prize-note",
        {
          y: 25,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".prize-note",
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="prizes"
      className="relative overflow-hidden bg-[var(--background)] py-24 text-[var(--text-primary)] sm:py-28 lg:py-20"
    >
      {/* SOFT GREEN RADIAL BACKGROUND */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[var(--accent)]/25 blur-[130px]" />

      <div className="pointer-events-none absolute right-[-120px] top-[35%] h-[380px] w-[380px] rounded-full bg-[var(--accent-dark)]/15 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-[-100px] left-[35%] h-[300px] w-[300px] rounded-full bg-[var(--accent)]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* SECTION HEADING */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">

          {/* LEFT HEADING */}
          <div>
            <div className="prize-label mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[var(--accent-dark)]" />

              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--accent-dark)]">
                The Reward Of Every Stride
              </span>
            </div>

            <h2 className="prize-title text-[clamp(3.5rem,8vw,7.5rem)] font-black uppercase leading-[0.85] tracking-[-0.07em]">
              RUN FOR
              <br />

              <span
                className="text-transparent"
                style={{
                  WebkitTextStroke: "1.5px var(--text-primary)",
                }}
              >
                GLORY.
              </span>
            </h2>
          </div>

          {/* RIGHT DESCRIPTION */}
          <div className="prize-description max-w-md">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full bg-[var(--accent-dark)]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--accent-dark)]">
                Chase The Extraordinary
              </span>
            </div>

            <p className="text-base font-medium leading-8 tracking-wide text-[var(--text-primary)]/70 sm:text-lg">
              Every finish line tells a{" "}
              <span className="font-extrabold text-[var(--text-primary)]">
                story.
              </span>{" "}
              Push your limits, chase your{" "}
              <span className="font-extrabold text-[var(--accent-dark)]">
                personal best
              </span>{" "}
              and earn a reward worth{" "}
              <span className="font-extrabold text-[var(--text-primary)]">
                running for.
              </span>
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--text-primary)]/40">
              <Trophy size={15} className="text-[var(--accent-dark)]" />
              Every stride brings you closer
            </div>

          </div>
        </div>

        {/* PRIZE CARDS */}
        <div className="prize-grid grid grid-cols-1 gap-5 lg:grid-cols-3">
          {prizeCategories.map((item, index) => (
            <div
              key={item.category}
              className={`prize-card group relative overflow-hidden rounded-3xl border p-6 transition-all duration-500 hover:-translate-y-2 sm:p-8 ${
                item.featured
                  ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                  : "border-[var(--border)] bg-white/70 text-[var(--text-primary)]"
              }`}
            >
              {/* CARD DECORATION */}
              {item.featured && (
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--accent)]/10 blur-3xl" />
              )}

              <div className="relative">

                {/* CARD TOP */}
                <div className="mb-10 flex items-start justify-between">
                  <div>
                    <span
                      className={`mb-2 block text-xs font-extrabold tracking-[0.2em] ${
                        item.featured
                          ? "text-[var(--accent)]"
                          : "text-[var(--accent-dark)]"
                      }`}
                    >
                      CATEGORY 0{index + 1}
                    </span>

                    <h3 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                      {item.category}
                    </h3>

                    <p
                      className={`mt-1 text-sm ${
                        item.featured
                          ? "text-white/50"
                          : "text-[var(--text-primary)]/50"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      item.featured
                        ? "bg-[var(--accent)] text-[var(--primary)]"
                        : "bg-[var(--accent)]/40 text-[var(--primary)]"
                    }`}
                  >
                    {index === 0 ? (
                      <Trophy size={22} />
                    ) : (
                      <Medal size={22} />
                    )}
                  </div>
                </div>

                {/* PRIZE LIST */}
                <div className="space-y-3">
                  {item.prizes.map((prize, prizeIndex) => (
                    <div
                      key={prize.position}
                      className={`flex items-center justify-between gap-3 rounded-xl p-4 transition-colors duration-300 ${
                        prizeIndex === 0
                          ? item.featured
                            ? "bg-[var(--accent)] text-[var(--primary)]"
                            : "bg-[var(--accent)]/50 text-[var(--primary)]"
                          : item.featured
                            ? "bg-white/[0.07] text-white"
                            : "bg-[var(--primary)]/[0.04] text-[var(--text-primary)]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-black opacity-50">
                          {prize.position}
                        </span>

                        <div>
                          <p className="text-sm font-extrabold">
                            {prize.label}
                          </p>

                          {prizeIndex === 0 && (
                            <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">
                              Champion
                            </span>
                          )}
                        </div>
                      </div>

                      <span className="whitespace-nowrap text-xl font-black tracking-tight sm:text-2xl">
                        {prize.amount}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CARD FOOTER */}
                <div
                  className={`mt-8 flex items-center justify-between border-t pt-5 ${
                    item.featured
                      ? "border-white/15"
                      : "border-[var(--border)]"
                  }`}
                >
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-[0.18em] ${
                      item.featured
                        ? "text-white/45"
                        : "text-[var(--text-primary)]/40"
                    }`}
                  >
                    Earn Your Place
                  </span>

                  <Sparkles
                    size={18}
                    className={
                      item.featured
                        ? "text-[var(--accent)]"
                        : "text-[var(--accent-dark)]"
                    }
                  />
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* PRIZE NOTE */}
        <div className="prize-note mt-8 rounded-2xl border border-[var(--border)] bg-white/50 p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <Trophy
              size={20}
              className="shrink-0 text-[var(--accent-dark)]"
            />

            <p className="text-sm leading-7 text-[var(--text-primary)]/65">
              Prize categories are subject to a minimum of 15 participants
              in each category. Age-group eligibility and other prize
              conditions apply as specified by the event organisers.
            </p>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[var(--border)] pt-8 sm:flex-row sm:items-center">

          <div>
            <p className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
              YOUR MOMENT. YOUR VICTORY.
            </p>

            <p className="mt-2 text-sm text-[var(--text-primary)]/55">
              The finish line is waiting. Are you ready?
            </p>
          </div>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 rounded-full bg-[var(--primary)] px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[var(--accent-dark)]"
          >
            Register Now

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>
      </div>
    </section>
  );
}
