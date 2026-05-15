import Link from "next/link";

export default function CTA() {
  return (
    <section id="cta" className="bg-cream px-[5%] py-28 text-center">
      <div className="relative mx-auto max-w-[800px] overflow-hidden rounded-[32px] bg-gradient-to-br from-teal to-[#0a4a4a] px-8 py-16 shadow-[0_40px_100px_rgba(15,107,107,0.35)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_80%_20%,rgba(200,151,58,0.18)_0%,transparent_60%)] sm:px-16 sm:py-20">
        <div className="relative mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-1.5 text-[0.78rem] font-semibold tracking-[0.08em] text-white/85 uppercase">
          🎓 Admissions Open 2026–27
        </div>
        <h2 className="relative mb-4 font-serif text-[clamp(2rem,4vw,3rem)] font-black text-white">
          Your Journey Begins Here
        </h2>
        <p className="relative mx-auto mb-10 max-w-xl text-[1.05rem] leading-[1.7] text-white/70">
          Join thousands of students who chose JG University to shape careers,
          build connections, and lead the world of tomorrow. Applications close
          soon.
        </p>
        <div className="relative flex flex-wrap justify-center gap-4">
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-[0.95rem] font-bold text-teal shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.2)]"
          >
            Apply Now →
          </Link>
          <Link
            href="#programs"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-8 py-3.5 text-[0.95rem] font-semibold text-white transition-all hover:border-white/80 hover:bg-white/10"
          >
            Browse Programmes
          </Link>
        </div>
        <p className="relative mt-7 text-[0.82rem] text-white/50">
          Deadline: <strong className="text-gold2">May 31, 2026</strong> ·
          Limited seats available
        </p>
      </div>
    </section>
  );
}
