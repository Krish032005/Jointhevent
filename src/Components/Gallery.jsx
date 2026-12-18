import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Camera, Images } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=1200&q=85",
    alt: "Runners taking part in a marathon",
    label: "THE ENERGY",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=900&q=85",
    alt: "Athlete running on an outdoor track",
    label: "THE JOURNEY",
    className: "",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=85",
    alt: "Athletes running together",
    label: "TOGETHER",
    className: "",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1000&q=85",
    alt: "Runner training outdoors",
    label: "PUSH YOUR LIMITS",
    className: "",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1502904550040-7534597429ae?auto=format&fit=crop&w=1000&q=85",
    alt: "Running shoes on a running track",
    label: "EVERY STEP COUNTS",
    className: "",
  },
];

export default function Gallery() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-heading",
        { y: 40, opacity: 0 },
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

      gsap.fromTo(
        ".gallery-item",
        { y: 45, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gallery-grid",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".gallery-footer",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gallery-footer",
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
      id="gallery"
      className="relative overflow-hidden bg-[var(--primary)] py-24 text-white sm:py-28 lg:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[var(--accent-dark)]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <div className="gallery-heading mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full bg-[var(--accent)]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[var(--accent)]">
                Moments That Move Us
              </span>
            </div>

            <h2 className="gallery-heading text-5xl font-black uppercase leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              MORE THAN
              <br />
              <span className="text-[var(--accent)]">A RACE.</span>
            </h2>
          </div>

          <div className="gallery-heading max-w-sm lg:pb-2">
            <p className="text-base font-medium leading-8 text-white/65 sm:text-lg">
              Every stride tells a story. Every finish line creates a memory.
              Here's to the moments that bring us together.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              <Camera size={16} />
              The spirit of running
            </div>
          </div>
        </div>

        {/* Gallery grid */}
        <div className="gallery-grid grid grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[220px] md:grid-cols-3 lg:auto-rows-[260px]">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className={`gallery-item group relative min-h-[250px] overflow-hidden rounded-2xl bg-[#193D2D] ${image.className}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-dark)]/85 via-[var(--primary-dark)]/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Hover accent */}
              <div className="absolute inset-0 border border-white/0 transition-all duration-500 group-hover:border-[var(--accent)]/50 group-hover:inset-3" />

              {/* Image label */}
              <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-5 sm:p-6">
                <div>
                  <span className="mb-2 block text-[9px] font-bold tracking-[0.25em] text-[var(--accent)]">
                    0{image.id} / 05
                  </span>
                  <h3 className="text-sm font-black uppercase tracking-[0.12em] text-white sm:text-base">
                    {image.label}
                  </h3>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--primary)]">
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="gallery-footer mt-12 flex flex-col justify-between gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
              <Images size={19} />
            </div>

            <p className="text-sm font-medium text-white/55">
              Every step creates a story worth sharing.
            </p>
          </div>

          <a
            href="https://jointheevent.com/events/run-for-nature-like-pari-season-1-5x3263"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-3 text-xs font-extrabold uppercase tracking-[0.15em] text-[var(--accent)] transition-colors hover:text-white"
          >
            Create Your Moment
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}