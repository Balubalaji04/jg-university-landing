"use client";

import { useState } from "react";
import Link from "next/link";
import { programs } from "@/data/programs";
import SectionLabel from "./SectionLabel";

const tabs = [
  { id: "all", label: "All" },
  { id: "ug", label: "Undergraduate" },
  { id: "pg", label: "Postgraduate" },
  { id: "cert", label: "Certificate" },
];

export default function Programs() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? programs
      : programs.filter((p) => p.cat === activeTab);

  return (
    <section id="programs" className="bg-cream px-[5%] py-24">
      <div className="mb-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <SectionLabel>Academic Programmes</SectionLabel>
          <h2 className="mb-4 font-serif text-[clamp(2rem,3.5vw,2.8rem)] leading-tight font-black">
            Find Your <span className="text-teal">Programme</span>
          </h2>
          <p className="max-w-[580px] text-base leading-[1.8] text-muted">
            From undergraduate to doctoral, discover industry-aligned programmes
            built for tomorrow.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-full border-2 px-5 py-2.5 text-[0.85rem] font-semibold transition-all ${
                activeTab === tab.id
                  ? "border-teal bg-teal text-white shadow-[0_4px_16px_rgba(15,107,107,0.3)]"
                  : "border-gold/25 text-muted hover:border-teal hover:bg-teal hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
        {filtered.map((prog) => (
          <article
            key={prog.title}
            className="group cursor-pointer overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
          >
            <div className="relative px-8 pt-8 pb-6 before:absolute before:inset-0 before:bg-gradient-to-br before:from-teal before:to-[#0a4e4e] before:opacity-[0.06]">
              <div className="relative mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-gradient-to-br from-teal to-teal2 text-2xl shadow-[0_4px_16px_rgba(15,107,107,0.25)]">
                {prog.icon}
              </div>
              <p className="relative text-[0.75rem] font-semibold tracking-[0.08em] text-teal uppercase">
                {prog.duration}
              </p>
              <h3 className="relative font-serif text-xl font-bold">
                {prog.title}
              </h3>
            </div>
            <div className="px-8 pb-7">
              <p className="mb-5 text-[0.87rem] leading-[1.7] text-muted">
                {prog.description}
              </p>
              <div className="mb-5 flex flex-wrap gap-2">
                {prog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-teal/[0.07] px-3 py-1 text-[0.72rem] font-semibold text-teal"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-black/6 pt-4">
                <Link
                  href="#"
                  className="flex items-center gap-1.5 text-[0.82rem] font-bold text-teal"
                >
                  Learn more{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


