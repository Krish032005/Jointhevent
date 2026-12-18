
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  CalendarDays,
} from "lucide-react";

const BOOKING_URL =
  "https://jointheevent.com/events/run-for-nature-like-pari-season-1-5x3263";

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
      className="relative isolate flex min-h-[750px] h-screen w-full flex-col justify-center overflow-hidden bg-[#102B20] text-white"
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
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071B12]/95 via-[#102B20]/65 to-[#102B20]/20" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071B12] via-transparent to-[#071B12]/30" />

      {/* DECORATIVE GLOW */}
      <div className="absolute -right-32 top-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-[#C9ED62]/10 blur-[130px]" />

      {/* MAIN CONTENT */}
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-28 pt-36 sm:px-8 lg:px-16">

        {/* TOP LABEL */}
        <div className="hero-tag mb-7 inline-flex w-fit items-center rounded-full border border-[#D7F36A]/70 bg-[#D7F36A] px-4 py-2">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#102B20] sm:text-xs">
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
              className="hero-title-line font-black uppercase leading-[0.9] tracking-[-0.065em] text-transparent text-[clamp(4rem,10vw,9rem)]"
              style={{
                WebkitTextStroke: "2px #D7F36A",
              }}
            >
              NATURE<span className="text-[#D7F36A]">.</span>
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
            className="group flex items-center gap-3 rounded-full bg-[#D7F36A] py-1.5 pl-6 pr-1.5 text-xs font-extrabold uppercase tracking-wide text-[#102B20] shadow-lg shadow-black/10 transition-all duration-300 hover:scale-[1.03] hover:bg-white"
          >
            Register Now

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#102B20] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </a>

          <a
            href="#about"
            className="group flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:border-[#D7F36A] hover:bg-[#D7F36A]/10 hover:text-[#D7F36A]"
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
      <div className="hero-bottom absolute bottom-0 left-0 w-full border-t border-white/15 bg-[#071B12]/35 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-16">

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">

            <div className="flex items-center gap-3">
              <CalendarDays size={19} className="text-[#D7F36A]" />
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
              <MapPin size={19} className="text-[#D7F36A]" />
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
            <span className="h-2 w-2 rounded-full bg-[#D7F36A]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D7F36A]">
              Season 01 · 2027
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
