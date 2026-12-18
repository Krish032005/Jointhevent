
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Ticket,
  Shirt,
  Medal,
  Award,
  Coffee,
  Droplets,
  HeartPulse,
  Camera,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    number: "01",
    title: "Race BIB",
    description: "Your official identity at the starting line.",
    icon: Ticket,
  },
  {
    number: "02",
    title: "Event T-Shirt",
    description: "Wear the spirit of the movement.",
    icon: Shirt,
  },
  {
    number: "03",
    title: "Finisher Medal",
    description: "A keepsake for every step you conquer.",
    icon: Medal,
  },
  {
    number: "04",
    title: "Digital Certificate",
    description: "A digital reminder of your achievement.",
    icon: Award,
  },
  {
    number: "05",
    title: "Breakfast",
    description: "Refuel and recharge after your run.",
    icon: Coffee,
  },
  {
    number: "06",
    title: "Hydration Support",
    description: "Water and energy drinks along the event.",
    icon: Droplets,
  },
  {
    number: "07",
    title: "Medical Support",
    description: "Medical assistance available during the event.",
    icon: HeartPulse,
  },
  {
    number: "08",
    title: "Event Photography",
    description: "Capture moments worth remembering.",
    icon: Camera,
  },
];

export default function RunnerBenefits() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".benefits-heading-item",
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

      gsap.fromTo(
        ".benefit-card",
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".benefits-grid",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".benefits-bottom",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".benefits-bottom",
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
      id="benefits"
      className="relative overflow-hidden bg-[var(--primary)] py-24 text-[var(--background)] sm:py-28 lg:py-20"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[var(--accent)]/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[var(--accent-dark)]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* SECTION HEADING */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">

          <div className="max-w-3xl">
            <div className="benefits-heading-item mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[var(--accent)]" />

              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--accent)]">
                More Than Just A Finish Line
              </span>
            </div>

            <h2 className="benefits-heading-item text-[clamp(3.5rem,8vw,7.5rem)] font-black uppercase leading-[0.85] tracking-[-0.07em]">
              EVERY STEP.
              <br />
              <span
                className="text-transparent"
                style={{
                  WebkitTextStroke: "1.5px var(--accent)",
                }}
              >
                REWARDED.
              </span>
            </h2>
          </div>

          <div className="benefits-heading-item max-w-md">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full bg-[var(--accent)]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--accent)]">
                Your Race Day Essentials
              </span>
            </div>

            <p className="text-base font-medium leading-8 tracking-wide text-white/65 sm:text-lg">
              From the moment you arrive to the moment you cross the finish
              line, we've got the essentials to make your running experience
              <span className="font-extrabold text-[var(--accent)]">
                {" "}worth remembering.
              </span>
            </p>
          </div>
        </div>

        {/* BENEFITS GRID */}
        <div className="benefits-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.number}
                className="benefit-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--accent)]/40 hover:bg-white/[0.08] sm:p-7"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[var(--accent)]/0 blur-3xl transition-all duration-500 group-hover:bg-[var(--accent)]/15" />

                <div className="relative">
                  <div className="mb-12 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] transition-all duration-300 group-hover:bg-[var(--accent)] group-hover:text-[var(--primary)]">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <span className="text-xs font-bold tracking-widest text-white/25">
                      / {benefit.number}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-7 text-white/50 transition-colors duration-300 group-hover:text-white/75">
                    {benefit.description}
                  </p>

                  <div className="mt-7 h-[2px] w-8 bg-[var(--accent)]/40 transition-all duration-500 group-hover:w-full group-hover:bg-[var(--accent)]" />
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="benefits-bottom mt-14 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center lg:mt-20">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[var(--accent)]">
              <Sparkles size={16} />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em]">
                Made For Every Runner
              </span>
            </div>

            <h3 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
              YOU BRING THE ENERGY.
              <span className="text-[var(--accent)]"> WE BRING THE EXPERIENCE.</span>
            </h3>
          </div>

          <a
            href="https://jointhevent.com/events/run-for-nature-like-pari-season-1-5x3263"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-[var(--accent)] px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] transition-all duration-300 hover:bg-white"
          >
            Join The Run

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
