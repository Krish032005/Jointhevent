import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, ArrowUpRight, MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    number: "01",
    question: "When and where is the event happening?",
    answer:
      "Run For Nature – Like Pari, Season 1 is scheduled for Sunday, 31 January 2027, from 5:00 AM to 9:00 AM in Chhatrapati Sambhaji Nagar, Maharashtra. The exact race venue will be announced by the organizers.",
  },
  {
    number: "02",
    question: "What are the available race categories?",
    answer:
      "There are two race categories: a 5K run and a 10K run. The 5K category is open to all age groups, while the 10K category is for participants aged 18 and above.",
  },
  {
    number: "03",
    question: "What is the registration fee?",
    answer:
      "The registration fee is ₹499 for the 5K run and ₹699 for the 10K run. Please check the official registration page for the latest details.",
  },
  {
    number: "04",
    question: "What will I receive as a participant?",
    answer:
      "Participants will receive a race BIB, event T-shirt, finisher medal, digital certificate, breakfast, water and energy drinks. Medical support and event photography are also part of the listed participant benefits.",
  },
  {
    number: "05",
    question: "Are there prizes for the winners?",
    answer:
      "Yes. The event lists cash prizes for eligible winners in the 5K and 10K categories. Prize eligibility depends on the applicable age group and category requirements. Please refer to the official event page for complete conditions.",
  },
  {
    number: "06",
    question: "Where can I collect my BIB?",
    answer:
      "The listed BIB and event kit collection date is 30 January 2027. The exact collection venue and timings are yet to be announced by the organizers.",
  },
  {
    number: "07",
    question: "Can I cancel or transfer my registration?",
    answer:
      "According to the event registration information, registration fees are non-refundable and non-transferable. Please review the official terms before completing your registration.",
  },
  {
    number: "08",
    question: "How can I register for the event?",
    answer:
      "You can register through the official JoinTheEvent registration page. Select your preferred race category and complete the registration process there.",
  },
];

const BOOKING_URL =
  "https://jointheevent.com/events/run-for-nature-like-pari-season-1-5x3263";

export default function FAQ() {
  const sectionRef = useRef(null);
  const answerRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-heading",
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
        ".faq-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-list",
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    answerRefs.current.forEach((answer, index) => {
      if (!answer) return;

      const isOpen = activeIndex === index;

      gsap.to(answer, {
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
        duration: 0.4,
        ease: "power2.inOut",
        overwrite: true,
      });
    });
  }, [activeIndex]);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative overflow-hidden bg-[var(--background)] py-24 text-[var(--text-primary)] sm:py-28 lg:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/25 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[var(--accent-dark)]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-14 grid gap-10 lg:mb-20 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="faq-heading mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full bg-[#789A32]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#789A32]">
                Got Questions?
              </span>
            </div>

            <h2 className="faq-heading text-5xl font-black uppercase leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              GOOD TO
              <br />
              <span className="text-[#789A32]">KNOW.</span>
            </h2>
          </div>

          <div className="faq-heading max-w-md lg:justify-self-end">
            <p className="text-base font-medium leading-8 tracking-wide text-[var(--text-primary)]/70 sm:text-lg">
              Everything you need to know before you lace up, show up and
              become part of the movement.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#789A32]">
              <MessageCircle size={16} />
              We've got you covered
            </div>
          </div>
        </div>

        {/* FAQ content */}
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          {/* Left information panel */}
          <div className="faq-heading relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[var(--primary)] p-7 text-white sm:p-9 lg:min-h-[460px]">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/15 blur-[75px]" />

            <div className="relative">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--accent)]">
                Before The Starting Line
              </span>

              <h3 className="mt-6 text-3xl font-black uppercase leading-tight sm:text-4xl">
                STILL HAVE
                <br />
                <span className="text-[var(--accent)]">QUESTIONS?</span>
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
                We're here to help you get ready for an unforgettable
                running experience.
              </p>
            </div>

            <div className="relative mt-12 border-t border-white/15 pt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                Ready to take the first step?
              </p>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-5 py-3.5 text-xs font-black uppercase tracking-wider text-[var(--primary)] transition-all duration-300 hover:bg-white"
              >
                Register Now
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </div>

          {/* Right accordion */}
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={faq.number}
                  className={`faq-item border-b border-[var(--text-primary)]/15 transition-colors duration-300 ${
                    isOpen ? "border-[#789A32]/50" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="group flex w-full items-center gap-4 py-6 text-left sm:gap-5 sm:py-7"
                  >
                    <span
                      className={`w-7 shrink-0 text-[10px] font-black tracking-wider transition-colors duration-300 ${
                        isOpen ? "text-[#789A32]" : "text-[var(--text-primary)]/30"
                      }`}
                    >
                      {faq.number}
                    </span>

                    <span
                      className={`flex-1 text-sm font-extrabold leading-6 transition-colors duration-300 sm:text-base ${
                        isOpen
                          ? "text-[#789A32]"
                          : "text-[var(--text-primary)] group-hover:text-[#789A32]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-[var(--accent)] bg-[var(--accent)] text-[var(--primary)]"
                          : "border-[var(--text-primary)]/15 text-[var(--text-primary)]/60 group-hover:border-[#789A32]"
                      }`}
                    >
                      <Plus size={17} />
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    ref={(element) => {
                      answerRefs.current[index] = element;
                    }}
                    className="overflow-hidden"
                    style={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    aria-hidden={!isOpen}
                  >
                    <p className="max-w-2xl pb-7 pl-11 pr-8 text-sm leading-7 text-[var(--text-primary)]/60 sm:pl-12 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--text-primary)]/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-[var(--text-primary)]/45">
            Have more questions? Check the official event registration page.
          </p>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#789A32] transition-colors hover:text-[var(--text-primary)]"
          >
            Official Event Details
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}