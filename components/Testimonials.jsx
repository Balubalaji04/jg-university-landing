"use client";

import SectionLabel from "./SectionLabel";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    quote:
      "The MBA programme at JGU gave me far more than a degree — it gave me a network, a mindset, and the confidence to launch my own venture within a year of graduating.",
    initials: "PR",
    name: "Priya Raval",
    role: "MBA Graduate · Founder, TechVenture",
    avatarClass: "bg-gradient-to-br from-teal to-teal2",
  },
  {
    quote:
      "Studying B.Tech in AI & ML here was a transformative experience. The labs are world-class and the professors bring real industry experience into every lecture.",
    initials: "AK",
    name: "Arjun Kumar",
    role: "B.Tech AI & ML · Software Engineer at TCS",
    avatarClass: "bg-gradient-to-br from-gold to-[#8a6024]",
  },
  {
    quote:
      "The interdisciplinary environment at JGU is unlike anything else. I studied Commerce but collaborated with engineering students daily — that cross-pollination was priceless.",
    initials: "SM",
    name: "Sneha Mehta",
    role: "B.Com (Hons) · Chartered Accountant",
    avatarClass: "bg-gradient-to-br from-[#1a6b3c] to-[#2d9e5c]",
  },
];

export default function Testimonials() {
  const revealRef = useScrollReveal();

  return (
    <section
      ref={revealRef}
      id="testimonials"
      className="overflow-hidden bg-ink px-[5%] py-24 text-cream"
    >
      <div className="max-w-[640px]">
        <SectionLabel variant="dark">Student Stories</SectionLabel>
        <h2 className="mb-4 font-serif text-[clamp(2rem,3.5vw,2.8rem)] leading-tight font-black">
          Voices of <span className="text-gold2">Our Alumni</span>
        </h2>
        <p className="max-w-[580px] text-base leading-[1.8] text-cream/60">
          Real experiences from students who transformed their futures at JG
          University.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="reveal rounded-3xl border border-white/8 bg-white/[0.04] p-8 transition-all hover:-translate-y-1 hover:bg-white/[0.07]"
          >
            <div className="mb-4 tracking-[2px] text-gold2">★★★★★</div>
            <p className="mb-6 text-[0.93rem] leading-[1.8] text-cream/75 italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3.5">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[0.9rem] font-bold text-white ${t.avatarClass}`}
              >
                {t.initials}
              </div>
              <div>
                <h4 className="text-[0.9rem] font-bold">{t.name}</h4>
                <span className="text-[0.76rem] text-cream/45">{t.role}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
