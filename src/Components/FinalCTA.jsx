import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  CalendarDays,
  Mail,
  Leaf,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const BOOKING_URL =
  "https://jointheevent.com/events/run-for-nature-like-pari-season-1-5x3263";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Race Categories", href: "#races" },
  { name: "Prize Pool", href: "#prizes" },
  { name: "Benefits", href: "#benefits" },
  { name: "Schedule", href: "#schedule" },
  { name: "Gallery", href: "#gallery" },
  { name: "FAQs", href: "#faq" },
];

export default function FinalCTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".final-cta-content",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".final-cta-content",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".footer-content",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-content",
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
      id="register"
      className="relative overflow-hidden bg-[var(--primary-dark)] text-white"
    >
      {/* Final CTA */}
      <div className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        {/* Background effects */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-dark)]/15 blur-[140px]" />

        <div className="pointer-events-none absolute -right-24 top-10 h-[350px] w-[350px] rounded-full border border-[var(--accent)]/10" />

        <div className="pointer-events-none absolute -right-12 top-20 h-[250px] w-[250px] rounded-full border border-[var(--accent)]/10" />

        <div className="relative mx-auto max-w-6xl text-center">
          <div className="final-cta-content mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-4 py-2">
            <Leaf size={15} className="text-[var(--accent)]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[var(--accent)]">
              The Movement Starts With You
            </span>
          </div>

          <h2 className="final-cta-content text-5xl font-black uppercase leading-[0.92] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-[8.5rem]">
            DON'T JUST
            <br />
            <span className="text-[var(--accent)]">WATCH.</span>
            <br />
            BE THE CHANGE.
          </h2>

          <p className="final-cta-content mx-auto mt-8 max-w-xl text-base leading-8 text-white/60 sm:text-lg sm:leading-9">
            Lace up, show up and run for something bigger than yourself.
            Every step brings us closer to a greener tomorrow.
          </p>

          <div className="final-cta-content mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-5 rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-black uppercase tracking-wider text-[var(--primary)] transition-all duration-300 hover:scale-[1.03] hover:bg-white sm:w-auto"
            >
              Register For The Run

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--accent)] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </a>

            <a
              href="#about"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Explore The Event

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Event details */}
          <div className="final-cta-content mx-auto mt-16 grid max-w-2xl gap-5 border-t border-white/15 pt-8 sm:grid-cols-2">
            <div className="flex items-center justify-center gap-3">
              <CalendarDays size={19} className="text-[var(--accent)]" />

              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                  Race Day
                </p>

                <p className="mt-1 text-sm font-bold">
                  31 January 2027
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <MapPin size={19} className="text-[var(--accent)]" />

              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                  Location
                </p>

                <p className="mt-1 text-sm font-bold">
                  Chhatrapati Sambhaji Nagar
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-[var(--primary)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:gap-16">

            {/* Brand */}
            <div className="footer-content">
              <a href="#home" className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--primary)]">
                  <Leaf size={21} />
                </div>

                <div>
                  <h3 className="text-xl font-black uppercase tracking-tight">
                    RUN FOR <span className="text-[var(--accent)]">NATURE.</span>
                  </h3>

                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">
                    Like Pari · Season 01
                  </p>
                </div>
              </a>

              <p className="mt-6 max-w-sm text-base leading-8 text-white/55">
                More than a race. A celebration of fitness, nature and
                togetherness. One run, one community, one future.
              </p>

              {/* Social media links - Add official icons and URLs when available */}

              {/*
              <div className="mt-7 flex items-center gap-3">
                <a href="OFFICIAL_INSTAGRAM_URL" aria-label="Instagram">
                  Instagram
                </a>

                <a href="OFFICIAL_FACEBOOK_URL" aria-label="Facebook">
                  Facebook
                </a>
              </div>
              */}
            </div>

            {/* Navigation */}
            <div className="footer-content">
              <h4 className="mb-6 text-[11px] font-extrabold uppercase tracking-[0.25em] text-[var(--accent)]">
                Explore
              </h4>

              <ul className="grid grid-cols-2 gap-x-5 gap-y-4">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-sm font-medium text-white/60 transition-colors duration-300 hover:text-[var(--accent)]"
                    >
                      {item.name}

                      <ArrowUpRight
                        size={12}
                        className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact / registration */}
            <div className="footer-content">
              <h4 className="mb-6 text-[11px] font-extrabold uppercase tracking-[0.25em] text-[var(--accent)]">
                Be Part Of It
              </h4>

              <p className="max-w-xs text-base leading-8 text-white/55">
                Ready to take the first step? Secure your spot and join the
                movement.
              </p>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-3 text-sm font-extrabold uppercase tracking-wider text-[var(--accent)] transition-colors hover:text-white"
              >
                Register For The Event

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <div className="mt-8 flex items-center gap-3 text-white/50">
                <Mail size={16} />

                <span className="text-sm">
                  Contact details via event organizer
                </span>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="footer-content mt-16 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium tracking-wide text-white/40">
              © {new Date().getFullYear()} Run For Nature · Like Pari Season 01
            </p>

            <p className="text-xs font-medium tracking-wide text-white/45">
              Developed & Managed by{" "}
              <span className="font-extrabold text-[var(--accent)]">
                ThinkBuild
              </span>
            </p>

            <a
              href="#home"
              className="group inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white/55 transition-colors hover:text-[var(--accent)]"
            >
              Back To Top

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}