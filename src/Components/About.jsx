
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Heart,
  Footprints,
  Users,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const BOOKING_URL =
  "https://jointhevent.com/events/run-for-nature-like-pari-season-1-5x3263";

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // INITIAL TEXT STATE
      gsap.set(
        ".about-label, .about-title-line, .about-description",
        {
          y: 45,
          opacity: 0,
        }
      );

      // TEXT ANIMATION ON SCROLL
      const textTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      textTimeline
        .to(".about-label", {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
        })
        .to(
          ".about-title-line",
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .to(
          ".about-description",
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.4"
        );

      // IMAGE ANIMATION
      gsap.from(".about-image", {
        scale: 1.15,
        opacity: 0,
        duration: 1.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-image-wrapper",
          start: "top 80%",
          once: true,
        },
      });

      // FLOATING BADGE ANIMATION
      gsap.from(".about-badge", {
        scale: 0,
        rotation: 35,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".about-image-wrapper",
          start: "top 75%",
          once: true,
        },
      });

      // HIGHLIGHT CARDS ANIMATION
      gsap.fromTo(
        ".about-stat",
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const highlights = [
    {
      icon: Footprints,
      number: "05K / 10K",
      title: "Race Categories",
      description: "Choose your distance. Challenge your limits.",
    },
    {
      icon: Users,
      number: "ALL AGES",
      title: "Everyone Welcome",
      description: "A community united by movement.",
    },
    {
      icon: Heart,
      number: "ONE CAUSE",
      title: "Run With Purpose",
      description: "Every stride supports a greener tomorrow.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[var(--background)] pt-24 pb-10 text-[var(--text-primary)] sm:pt-28 sm:pb-12 lg:pt-20 lg:pb-12"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[var(--accent)]/20 blur-[110px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* TOP CONTENT */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT HEADING */}
          <div className="lg:col-span-7">
            <div className="about-label mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[var(--accent-dark)]" />

              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--accent-dark)]">
                More Than Just A Run
              </span>
            </div>

            <div className="about-heading">
              <h2 className="max-w-4xl text-[clamp(3rem,7vw,6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.065em]">
                <div className="overflow-hidden">
                  <span className="about-title-line block">
                    WE RUN
                  </span>
                </div>

                <div className="overflow-hidden">
                  <span className="about-title-line block">
                    FOR A
                  </span>
                </div>

                <div className="overflow-hidden">
                  <span
                    className="about-title-line block text-transparent"
                    style={{
                      WebkitTextStroke: "1.5px var(--text-primary)",
                    }}
                  >
                    GREENER
                  </span>
                </div>

                <div className="overflow-hidden">
                  <span className="about-title-line block">
                    TOMORROW<span className="text-[var(--accent-dark)]">.</span>
                  </span>
                </div>
              </h2>
            </div>
          </div>

          {/* RIGHT DESCRIPTION */}
          <div className="flex flex-col justify-end pb-2 lg:col-span-5">
            <div className="about-description max-w-md">
              <h3 className="mb-4 text-xl font-extrabold leading-snug sm:text-2xl">
                A celebration of fitness, nature and togetherness.
              </h3>

              <p className="text-sm leading-7 text-[var(--text-primary)]/65 sm:text-base">
                Run For Nature – Like Pari is more than a running event.
                It is a chance to bring people together, embrace an active
                lifestyle and take a step towards a greener future.
                Whether you're an experienced runner or taking your first
                steps, there's a place for you at the starting line.
              </p>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-3 border-b border-[var(--border)] pb-2 text-sm font-extrabold uppercase tracking-wider transition-colors hover:border-[var(--accent-dark)] hover:text-[var(--accent-dark)]"
              >
                Be Part of the Movement

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>

        {/* IMAGE SECTION */}
        <div className="about-image-wrapper relative mt-16 sm:mt-20 lg:mt-24">
          <div className="relative h-[350px] overflow-hidden rounded-2xl sm:h-[480px] lg:h-[580px]">
            <img
              className="about-image h-full w-full object-cover object-center"
              src="https://miro.medium.com/v2/resize:fit:1358/format:webp/1*8mEGwqmY3al2zpQQ7DSJSg.jpeg"
              alt="Runners competing together in a marathon"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-dark)]/75 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-5 sm:bottom-10 sm:left-10 sm:right-10 sm:flex-row sm:items-end">
              <div className="max-w-lg">
                <span className="mb-3 inline-block rounded-full bg-[var(--accent)] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--primary)]">
                  Run For Nature · 2027
                </span>

                <h3 className="text-3xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
                  ONE RUN.
                  <br />
                  ONE COMMUNITY.
                  <br />
                  ONE FUTURE.
                </h3>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/60 text-white backdrop-blur-sm">
                <span className="text-xl font-black">01</span>
              </div>
            </div>
          </div>

          {/* FLOATING CIRCLE BADGE */}
          <div className="about-badge absolute -right-2 -top-5 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full bg-[var(--accent)] text-center shadow-xl sm:-right-6 sm:-top-8 sm:h-32 sm:w-32">
            <span className="text-[9px] font-black uppercase tracking-wider sm:text-[10px]">
              Move For
              <br />
              Nature
            </span>
          </div>
        </div>

        {/* HIGHLIGHTS */}
        <div className="about-stats mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-12">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="about-stat group rounded-2xl border border-[var(--border)] bg-white/60 p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl sm:p-8"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)]/50 transition-colors duration-300 group-hover:bg-[var(--accent)]">
                    <Icon size={22} />
                  </div>

                  <span className="text-xs font-bold text-[var(--text-primary)]/30">
                    0{index + 1}
                  </span>
                </div>

                <h4 className="mb-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                  {item.number}
                </h4>

                <p className="mb-2 text-sm font-extrabold uppercase tracking-wide">
                  {item.title}
                </p>

                <p className="text-sm leading-relaxed text-[var(--text-primary)]/55">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
