
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  CalendarDays,
} from "lucide-react";

const BOOKING_URL =
  "https://jointhevent.com/events/run-for-nature-like-pari-season-1-5x3263";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      tl.from(".hero-image", {
        scale: 1.2,
        duration: 1.8,
      })
        .from(
          ".hero-tag",
          { y: 25, opacity: 0, duration: 0.7 },
          "-=1"
        )
        .from(
          ".hero-title-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
          },
          "-=0.5"
        )
        .from(
          ".hero-description, .hero-actions",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
          },
          "-=0.5"
        )
        .from(
          ".hero-bottom",
          { y: 20, opacity: 0, duration: 0.8 },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate flex min-h-[750px] h-screen w-full flex-col justify-center overflow-hidden bg-[var(--primary)] text-white"
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          className="hero-image h-full w-full object-cover object-center"
          src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=2400&q=90"
          alt="Runners participating in a marathon"
        />
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--primary-dark)]/95 via-[var(--primary)]/65 to-[var(--primary)]/20" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--primary-dark)] via-transparent to-[var(--primary-dark)]/30" />

      {/* DECORATIVE GLOW */}
      <div className="absolute -right-32 top-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/10 blur-[130px]" />

      {/* MAIN CONTENT */}
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-28 pt-36 sm:px-8 lg:px-16">

        {/* TOP LABEL */}
        <div className="hero-tag mb-7 inline-flex w-fit items-center rounded-full border border-[var(--accent)]/70 bg-[var(--accent)] px-4 py-2">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[var(--primary)] sm:text-xs">
            A Movement Beyond Running
          </span>
        </div>

        {/* HEADING */}
        <div className="mb-6">
          <div className="overflow-hidden">
            <h1 className="hero-title-line font-black uppercase leading-[0.85] tracking-[-0.065em] text-white text-[clamp(4rem,10vw,9rem)]">
              RUN FOR
            </h1>
          </div>

          <div className="overflow-hidden">
            <h1
              className="hero-title-line whitespace-nowrap font-black uppercase leading-[0.95] tracking-[-0.055em] text-transparent text-[clamp(3.2rem,10vw,9rem)] sm:text-[clamp(4rem,10vw,9rem)]"
              style={{
                WebkitTextStroke: "2px var(--accent)",
              }}
            >
              NATURE<span className="text-[var(--accent)]">.</span>
            </h1>
          </div>
        </div>

        {/* SUBTITLE */}
        <div className="hero-description max-w-lg">
          <p className="text-sm font-medium leading-relaxed text-white/75 sm:text-base lg:text-lg">
            Every step tells a story. Every stride makes
            a difference. Come together and run for a
            greener tomorrow.
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="hero-actions mt-8 flex flex-wrap items-center gap-3">

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full bg-[var(--accent)] py-1.5 pl-6 pr-1.5 text-xs font-extrabold uppercase tracking-wide text-[var(--primary)] shadow-lg shadow-black/10 transition-all duration-300 hover:scale-[1.03] hover:bg-white"
          >
            Register Now

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--primary)] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </a>

          <a
            href="#about"
            className="group flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]"
          >
            Explore Event
            <ArrowDown
              size={15}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>

        </div>
      </div>

      {/* BOTTOM INFORMATION */}
      <div className="hero-bottom absolute bottom-0 left-0 w-full border-t border-white/15 bg-[var(--primary-dark)]/35 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-16">

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">

            <div className="flex items-center gap-3">
              <CalendarDays size={19} className="text-[var(--accent)]" />
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                  Race Day
                </p>
                <p className="text-sm font-bold">
                  31 January 2027
                </p>
              </div>
            </div>

            <div className="hidden h-9 w-px bg-white/20 sm:block" />

            <div className="flex items-center gap-3">
              <MapPin size={19} className="text-[var(--accent)]" />
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                  Location
                </p>
                <p className="text-sm font-bold">
                  Chhatrapati Sambhaji Nagar
                </p>
              </div>
            </div>

          </div>

          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              Season 01 · 2027
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
