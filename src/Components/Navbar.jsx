
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  Menu,
  X,
  ArrowUpRight,
  Leaf,
} from "lucide-react";

const BOOKING_URL =
  "https://jointhevent.com/events/run-for-nature-like-pari-season-1-5x3263";

const navLinks = [
  { name: "Home", to: "home" },
  { name: "About", to: "about" },
  { name: "Race Categories", to: "races" },
  { name: "Prizes", to: "prizes" },
  { name: "Event Info", to: "schedule" },
  { name: "FAQ", to: "faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navbarRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const linksRef = useRef([]);

  // NAVBAR ENTRANCE ANIMATION
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-brand", {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".nav-link", {
        y: -15,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        delay: 0.2,
        ease: "power3.out",
      });
    }, navbarRef);

    return () => ctx.revert();
  }, []);

  // SCROLL DETECTION
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // REGISTER BUTTON ENTRANCE ANIMATION
  useEffect(() => {
    if (scrolled) {
      gsap.fromTo(
        ".nav-cta",
        {
          opacity: 0,
          y: -12,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
        }
      );
    }
  }, [scrolled]);

  // MOBILE MENU ANIMATION
  useEffect(() => {
    if (!mobileMenuRef.current) return;

    if (menuOpen) {
      gsap.set(mobileMenuRef.current, {
        display: "flex",
      });

      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        linksRef.current,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.07,
          duration: 0.35,
          delay: 0.1,
          ease: "power2.out",
        }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(mobileMenuRef.current, {
            display: "none",
          });
        },
      });
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={navbarRef}
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-[var(--primary)]/95 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">

        {/* LOGO */}
        <a
          href="#home"
          className="nav-brand group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--primary)] transition-transform duration-300 group-hover:rotate-12">
            <Leaf size={23} strokeWidth={2.3} />
          </div>

          <div className="leading-none">
            <h2 className="text-xl font-black tracking-tight text-white">
              RUN <span className="text-[var(--accent)]">FOR</span>
            </h2>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
              Nature · 2027
            </p>
          </div>
        </a>

        {/* DESKTOP LINKS */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.to}`}
              className="nav-link group relative py-2 text-[15px] font-semibold text-white/85 transition-colors duration-300 hover:text-[var(--accent)]"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* DESKTOP REGISTER BUTTON */}
        <div
          className={`hidden lg:block transition-all duration-500 ${
            scrolled
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={scrolled ? 0 : -1}
            className="nav-cta group flex items-center gap-3 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[var(--primary)] transition-all duration-300 hover:bg-white hover:shadow-[0_8px_30px_rgba(215,243,106,0.2)]"
          >
            Register Now

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--primary)] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        ref={mobileMenuRef}
        className="absolute left-0 top-full hidden w-full flex-col gap-2 border-t border-white/10 bg-[var(--primary)] px-6 pb-7 pt-5 shadow-xl lg:hidden"
        style={{ display: "none" }}
      >
        {navLinks.map((link, index) => (
          <a
            key={link.name}
            ref={(el) => (linksRef.current[index] = el)}
            href={`#${link.to}`}
            onClick={closeMenu}
            className="flex items-center justify-between border-b border-white/10 py-3 text-lg font-semibold text-white/85 transition-colors hover:text-[var(--accent)]"
          >
            {link.name}

            <ArrowUpRight
              size={18}
              className="text-white/40"
            />
          </a>
        ))}

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] py-4 font-bold text-[var(--primary)]"
        >
          Register Now
          <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
