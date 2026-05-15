"use client";

import SectionLabel from "./SectionLabel";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const strengths = [
  {
    icon: "🌐",
    title: "Interdisciplinary Approach",
    description:
      "Students from diverse backgrounds collaborate, ideate, and solve real-world problems with multi-disciplinary frameworks — fostering innovation and creativity.",
  },
  {
    icon: "🏭",
    title: "Industry-Linked Curriculum",
    description:
      "Programmes co-designed with industry leaders ensure graduates are job-ready from day one. Regular curriculum updates keep pace with evolving market needs.",
  },
  {
    icon: "🧪",
    title: "Experiential Learning",
    description:
      "Labs, live projects, internships, and moot courts translate theory into practice. Learn by doing in an environment that mirrors the real world.",
  },
  {
    icon: "🌍",
    title: "Global Recognition",
    description:
      "UGC-approved degrees recognised internationally. Tie-ups with global institutions and programmes like B.Com (Hons) with ACCA open international doors.",
  },
  {
    icon: "🏗️",
    title: "State-of-the-Art Infrastructure",
    description:
      "Modern campuses in Ahmedabad equipped with cutting-edge labs, innovation centres, libraries, and sports facilities for holistic student development.",
  },
  {
    icon: "🎯",
    title: "Career Mentorship",
    description:
      "Dedicated placement cell, alumni network, and industry mentors guide every student at every stage — from career planning to job placement.",
  },
];

export default function Strengths() {
  const revealRef = useScrollReveal();

  return (
    <section
      ref={revealRef}
      id="strengths"
      className="bg-gradient-to-b from-cream to-white px-[5%] py-24"
    >
      <div className="max-w-[680px]">
        <SectionLabel>Why Choose JGU</SectionLabel>
        <h2 className="mb-4 font-serif text-[clamp(2rem,3.5vw,2.8rem)] leading-tight font-black">
          Built for the <span className="text-teal">World Ahead</span>
        </h2>
        <p className="max-w-[580px] text-base leading-[1.8] text-muted">
          Our pedagogy is engineered to produce industry-ready graduates —
          equipped with skills, values, and the mindset of global change leaders.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {strengths.map((item) => (
          <article
            key={item.title}
            className="reveal group relative overflow-hidden rounded-3xl border border-black/6 bg-white p-10 transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] before:absolute before:top-0 before:right-0 before:left-0 before:h-[3px] before:origin-left before:scale-x-0 before:bg-gradient-to-r before:from-teal before:to-gold before:transition-transform before:duration-300 before:ease-out before:content-[''] hover:before:scale-x-100"
          >
            <div className="mb-6 flex h-[60px] w-[60px] items-center justify-center rounded-2xl bg-gradient-to-br from-teal/10 to-teal/5 text-[1.8rem]">
              {item.icon}
            </div>
            <h3 className="mb-3 font-serif text-[1.15rem] font-bold">
              {item.title}
            </h3>
            <p className="text-[0.87rem] leading-[1.75] text-muted">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
