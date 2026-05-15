"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { programs } from "@/data/programs";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#strengths", label: "Why JGU" },
  { href: "#testimonials", label: "Stories" },
  { href: "#contact", label: "Contact Us" },
];

const programGroups = [
  { title: "Undergraduate", cat: "ug" },
  { title: "Postgraduate", cat: "pg" },
  { title: "Certificate", cat: "cert" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProgramsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMobile = () => {
    setMenuOpen(false);
    setMobileProgramsOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = "#programs";
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 right-0 left-0 z-[100] flex items-center justify-between gap-4 border-b border-gold/25 bg-cream/88 px-[5%] py-[1.1rem] backdrop-blur-[14px] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_40px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-gradient-to-br from-teal to-teal2 font-serif text-xl font-black text-gold2 shadow-[0_4px_16px_rgba(15,107,107,0.3)]">
            JG
          </div>
          <span className="font-serif text-[1.15rem] font-bold tracking-wide text-teal">
            JG University
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-[0.88rem] font-medium text-ink/75 transition-colors hover:text-teal"
              onMouseEnter={() => setProgramsOpen(false)}
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 h-[1.5px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProgramsOpen(true)}
            onMouseLeave={() => setProgramsOpen(false)}
          >
            <button
              type="button"
              className={`group relative cursor-pointer text-[0.88rem] font-medium transition-colors ${
                programsOpen ? "text-teal" : "text-ink/75 hover:text-teal"
              }`}
              aria-expanded={programsOpen}
              aria-haspopup="true"
              onClick={() => setProgramsOpen((o) => !o)}
            >
              Programmes
              <span
                className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-gold transition-all duration-300 ${
                  programsOpen ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>

            <div
              className={`absolute top-full left-1/2 z-[110] -translate-x-1/2 pt-3 transition-opacity duration-150 ${
                programsOpen
                  ? "visible opacity-100"
                  : "pointer-events-none invisible opacity-0"
              }`}
            >
              <div className="w-[min(90vw,680px)] rounded-xl border border-gold/20 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                <div className="grid grid-cols-3 gap-6">
                  {programGroups.map((group) => (
                    <div key={group.cat}>
                      <p className="mb-3 text-[0.75rem] font-bold tracking-wide text-teal uppercase">
                        {group.title}
                      </p>
                      <ul className="flex flex-col gap-2">
                        {programs
                          .filter((p) => p.cat === group.cat)
                          .map((p) => (
                            <li key={p.title}>
                              <Link
                                href="#programs"
                                className="text-[0.84rem] text-ink/80 transition-colors hover:text-teal"
                                onClick={() => setProgramsOpen(false)}
                              >
                                {p.title}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link
                  href="#programs"
                  className="mt-5 inline-block text-[0.82rem] font-semibold text-teal hover:underline"
                  onClick={() => setProgramsOpen(false)}
                >
                  View all programmes →
                </Link>
              </div>
            </div>
          </div>

          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-32 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-[0.84rem] outline-none focus:border-teal xl:w-40"
            />
          </form>

          <Link
            href="#cta"
            className="rounded-lg bg-amber-500 px-5 py-2 text-[0.88rem] font-bold text-white shadow transition-all hover:bg-amber-600"
          >
            Admission
          </Link>
        </div>

        <button
          type="button"
          className="flex cursor-pointer flex-col gap-1.5 p-1 lg:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className="h-0.5 w-6 rounded-sm bg-ink" />
          <span className="h-0.5 w-6 rounded-sm bg-ink" />
          <span className="h-0.5 w-6 rounded-sm bg-ink" />
        </button>
      </nav>

      <div
        className={`fixed top-[72px] right-0 left-0 z-[99] max-h-[calc(100vh-72px)] flex-col gap-4 overflow-y-auto border-b border-gold/25 bg-cream px-[5%] py-6 lg:hidden ${
          menuOpen ? "flex" : "hidden"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={closeMobile}
            className="border-b border-gold/25 py-2 text-base font-medium text-ink"
          >
            {link.label}
          </Link>
        ))}

        <div className="border-b border-gold/25 pb-2">
          <button
            type="button"
            className="flex w-full items-center justify-between py-2 text-base font-medium text-ink"
            onClick={() => setMobileProgramsOpen((o) => !o)}
          >
            Programmes
            <span>{mobileProgramsOpen ? "−" : "+"}</span>
          </button>
          {mobileProgramsOpen && (
            <ul className="mb-2 ml-2 flex flex-col gap-3 border-l-2 border-teal/30 pl-4">
              {programGroups.map((group) => (
                <li key={group.cat}>
                  <p className="mb-1 text-xs font-bold text-teal uppercase">
                    {group.title}
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {programs
                      .filter((p) => p.cat === group.cat)
                      .map((p) => (
                        <li key={p.title}>
                          <Link
                            href="#programs"
                            onClick={closeMobile}
                            className="text-sm text-ink/80"
                          >
                            {p.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form onSubmit={handleSearch} className="py-2">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal"
          />
        </form>

        <Link
          href="#cta"
          onClick={closeMobile}
          className="rounded-lg bg-amber-500 py-2.5 text-center font-bold text-white"
        >
          Admission
        </Link>
      </div>

      <div className="h-[72px]" aria-hidden />
    </>
  );
}
