import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CalendarDays,
  Sun,
  Users,
  Flag,
  Trophy,
  Coffee,
  ArrowUpRight,
  Clock3,
  MapPin,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const BOOKING_URL =
  "https://jointheevent.com/events/run-for-nature-like-pari-season-1-5x3263";

const schedule = [
  {
    number: "01",
    title: "Runner Check-in",
    description:
      "Arrive at the venue, complete your check-in and get ready for the experience ahead.",
    time: "To Be Announced",
    icon: Users,
    tag: "GET READY",
  },
  {
    number: "02",
    title: "Warm-up Session",
    description:
      "Get your body moving, loosen up and prepare yourself for an energetic morning.",
    time: "To Be Announced",
    icon: Sun,
    tag: "GET MOVING",
  },
  {
    number: "03",
    title: "Race Flag-off",
    description:
      "The moment everyone has been waiting for. Step forward and make every stride count.",
    time: "To Be Announced",
    icon: Flag,
    tag: "THE MAIN EVENT",
  },
  {
    number: "04",
    title: "Finish & Celebrate",
    description:
      "Cross the finish line, collect your finisher medal and celebrate your achievement.",
    time: "During Event",
    icon: Trophy,
    tag: "YOU DID IT",
  },
  {
    number: "05",
    title: "Refresh & Recharge",
    description:
      "Enjoy breakfast, refreshments and memorable moments with the running community.",
    time: "During Event",
    icon: Coffee,
    tag: "WELL EARNED",
  },
];

export default function EventSchedule() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        ".schedule-heading-item",
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Timeline cards animation
      gsap.fromTo(
        ".schedule-card",
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".schedule-list",
            start: "top 78%",
            once: true,
          },
        }
      );

      // Green timeline progress animation
      gsap.fromTo(
        ".schedule-progress-line",
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".schedule-list",
            start: "top 65%",
            end: "bottom 65%",
            scrub: 1,
          },
        }
      );

      // Bottom CTA animation
      gsap.fromTo(
        ".schedule-bottom",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".schedule-bottom",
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
      id="schedule"
      className="relative overflow-hidden bg-[var(--background)] py-24 text-[var(--text-primary)] sm:py-28 lg:py-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[var(--accent)]/25 blur-[130px]" />

      <div className="pointer-events-none absolute -left-40 bottom-10 h-[350px] w-[350px] rounded-full bg-[var(--accent-dark)]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-16 grid gap-10 lg:mb-20 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="schedule-heading-item mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full bg-[#789A32]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#789A32]">
                Mark Your Calendar
              </span>
            </div>

            <h2 className="schedule-heading-item text-5xl font-black uppercase leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              THE DAY
              <br />
              <span className="text-[#789A32]">UNFOLDS.</span>
            </h2>
          </div>

          <div className="schedule-heading-item max-w-md lg:justify-self-end">
            <p className="mb-4 text-base font-medium leading-8 tracking-wide text-[var(--text-primary)]/70 sm:text-lg">
              Every great run begins with a single step. Here's a glimpse of
              how your race-day experience comes together.
            </p>

            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#789A32]">
              <CalendarDays size={16} />
              Sunday · 31 January 2027
            </div>
          </div>
        </div>

        {/* Event information strip */}
        <div className="schedule-heading-item mb-14 grid gap-4 rounded-2xl border border-[var(--text-primary)]/10 bg-white/65 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/50">
              <CalendarDays size={20} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-primary)]/45">
                Race Day
              </p>
              <p className="mt-1 text-sm font-extrabold">
                31 January 2027
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/50">
              <Clock3 size={20} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-primary)]/45">
                Event Window
              </p>
              <p className="mt-1 text-sm font-extrabold">
                5:00 AM – 9:00 AM
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:col-span-2 lg:col-span-1">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/50">
              <MapPin size={20} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-primary)]/45">
                Location
              </p>
              <p className="mt-1 text-sm font-extrabold">
                Chhatrapati Sambhaji Nagar
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="schedule-list relative">
          {/* Background timeline line */}
          <div className="absolute bottom-8 left-[23px] top-8 w-[2px] overflow-hidden bg-[var(--text-primary)]/15 sm:left-[31px]">
            {/* Animated green progress line */}
            <div className="schedule-progress-line absolute left-0 top-0 h-full w-full origin-top bg-[var(--accent-dark)]" />
          </div>

          <div className="space-y-5 sm:space-y-6">
            {schedule.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="schedule-card group relative grid grid-cols-[48px_1fr] gap-4 sm:grid-cols-[64px_1fr] sm:gap-7"
                >
                  {/* Timeline icon */}
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--text-primary)]/10 bg-[var(--background)] transition-all duration-300 group-hover:border-[var(--accent-dark)] group-hover:bg-[var(--accent)] sm:h-16 sm:w-16">
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      className="text-[var(--text-primary)] sm:h-6 sm:w-6"
                    />
                  </div>

                  {/* Schedule card */}
                  <div className="rounded-2xl border border-[var(--text-primary)]/10 bg-white/75 p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[var(--accent-dark)]/50 group-hover:shadow-[0_15px_40px_rgba(16,43,32,0.07)] sm:p-7 lg:p-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="max-w-2xl">
                        <div className="mb-3 flex flex-wrap items-center gap-3">
                          <span className="text-[10px] font-black tracking-[0.2em] text-[#789A32]">
                            STEP {item.number}
                          </span>

                          <span className="rounded-full bg-[var(--accent)]/35 px-3 py-1 text-[9px] font-extrabold tracking-[0.15em] text-[#526D22]">
                            {item.tag}
                          </span>
                        </div>

                        <h3 className="text-xl font-black uppercase tracking-tight sm:text-2xl">
                          {item.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[var(--text-primary)]/60 sm:text-base">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--text-primary)]/10 px-4 py-2">
                        <Clock3
                          size={13}
                          className="text-[#789A32]"
                        />

                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-primary)]/65">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="schedule-bottom mt-16 flex flex-col justify-between gap-7 rounded-3xl bg-[var(--primary)] p-7 text-white sm:p-10 lg:mt-20 lg:flex-row lg:items-center lg:p-12">
          <div>
            <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--accent)]">
              One Morning. Countless Memories.
            </p>

            <h3 className="max-w-xl text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
              YOUR MORNING.
              <br />
              <span className="text-[var(--accent)]">YOUR MOMENT.</span>
            </h3>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/55">
              Get ready to move, connect and make a difference with every
              step.
            </p>
          </div>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-4 rounded-full bg-[var(--accent)] px-6 py-4 text-xs font-black uppercase tracking-wider text-[var(--primary)] transition-all duration-300 hover:bg-white"
          >
            Be Part Of It

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--accent)] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={17} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}