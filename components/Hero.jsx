import Link from "next/link";

const stats = [
  { num: "60+", label: "Years Legacy" },
  { num: "17", label: "Colleges" },
  { num: "50+", label: "Programmes" },
  { num: "UGC", label: "Approved" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative grid min-h-screen grid-cols-1 items-center gap-16 px-[5%] pt-32 pb-16 max-md:text-center md:grid-cols-2 md:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-[600px] w-[600px] rounded-full bg-teal opacity-[0.18] blur-[80px]" />
        <div className="absolute bottom-12 left-[5%] h-[400px] w-[400px] rounded-full bg-gold opacity-[0.18] blur-[80px]" />
      </div>

      <div>
        <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/[0.09] px-4 py-1.5 text-[0.78rem] font-semibold tracking-[0.06em] text-teal uppercase before:animate-pulse-dot before:text-[0.5rem] before:content-['●']">
          ✦ Admissions Open 2026–27
        </div>

        <h1 className="animate-fade-up-delay-1 mb-6 font-serif text-[clamp(2.8rem,5vw,4.4rem)] leading-[1.1] font-black tracking-tight">
          Shape Your Future at{" "}
          <em className="relative not-italic text-teal after:absolute after:right-0 after:bottom-0.5 after:left-0 after:h-1 after:origin-left after:scale-x-0 after:rounded-sm after:bg-gold after:content-[''] after:animate-underline-in">
            JG University
          </em>
        </h1>

        <p className="animate-fade-up-delay-2 mx-auto mb-10 max-w-[500px] text-[1.05rem] leading-[1.8] text-muted md:mx-0">
          A new-age, tech-driven university in Ahmedabad where knowledge
          transcends textbooks. UGC-approved programmes built for tomorrow&apos;s
          industry leaders.
        </p>

        <div className="animate-fade-up-delay-3 flex flex-wrap justify-center gap-4 md:justify-start">
          <Link
            href="#programs"
            className="inline-flex items-center gap-2 rounded-full bg-teal px-8 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_8px_24px_rgba(15,107,107,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(15,107,107,0.45)]"
          >
            Explore Programs <span>→</span>
          </Link>
          <Link
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-8 py-3.5 text-[0.95rem] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
          >
            Learn More <span>↓</span>
          </Link>
        </div>

        <div className="animate-fade-up-delay-4 mt-12 flex flex-wrap justify-center gap-10 border-t border-gold/25 pt-8 md:justify-start">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <span className="font-serif text-[2rem] font-black text-teal">
                {stat.num}
              </span>
              <span className="text-[0.78rem] tracking-[0.08em] text-muted uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-fade-up-delay-5 hidden flex-col gap-5 md:flex">
        <div className="rounded-[20px] bg-gradient-to-br from-teal to-[#0a4e4e] p-10 text-white shadow-[0_8px_40px_rgba(0,0,0,0.07)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
          <div className="mb-3 text-[0.72rem] tracking-[0.12em] text-white/70 uppercase">
            Flagship Programme
          </div>
          <h3 className="mb-2 font-serif text-[1.6rem] font-bold">
            MBA & Business Leadership
          </h3>
          <p className="text-[0.9rem] leading-relaxed text-white/80">
            Industry-aligned curriculum designed with top executives to
            fast-track your career.
          </p>
          <span className="mt-4 inline-block rounded-full bg-gold2 px-3.5 py-1 text-[0.75rem] font-bold text-ink">
            Applications Open
          </span>
        </div>

        <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
          <div className="rounded-2xl border border-black/6 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-transform hover:-translate-y-1">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gold/12 text-[1.3rem]">
              🎓
            </div>
            <h4 className="mb-1 text-[0.9rem] font-bold">B.Tech Programmes</h4>
            <p className="text-[0.78rem] leading-snug text-muted">
              AI, ML, Data Science & more — 4 years, 8 semesters
            </p>
          </div>
          <div className="rounded-2xl border border-black/6 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-transform hover:-translate-y-1">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-[1.3rem]">
              ⚖️
            </div>
            <h4 className="mb-1 text-[0.9rem] font-bold">Law (LL.B.)</h4>
            <p className="text-[0.78rem] leading-snug text-muted">
              3-year programme with moot court & internship support
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


