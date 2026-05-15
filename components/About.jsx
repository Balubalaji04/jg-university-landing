import SectionLabel from "./SectionLabel";

const features = [
  { num: "1965", label: "Founded by ASIA Charitable Trust" },
  { num: "17+", label: "Colleges under management" },
  { num: "Global", label: "Internationally recognised degrees" },
  { num: "Industry", label: "Curriculum designed with leaders" },
];

export default function About() {
  return (
    <section id="about" className="bg-ink px-[5%] py-24 text-cream">
      <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
        <div>
          <SectionLabel variant="dark">Our Story</SectionLabel>
          <h2 className="mb-4 font-serif text-[clamp(2rem,3.5vw,2.8rem)] leading-tight font-black">
            Knowledge Beyond <span className="text-gold2">Books</span>
          </h2>
          <p className="max-w-[580px] text-base leading-[1.8] text-cream/65">
            JG University is sponsored by the ASIA Charitable Trust — a legacy
            in education since 1965. Today, we power 17 colleges and 3 schools
            across Gujarat, offering programmes that evolve with the demands of
            the real world.
          </p>
          <blockquote className="mt-8 border-l-[3px] border-gold py-0 pl-6 font-serif text-[1.15rem] leading-relaxed text-cream/85 italic">
            &ldquo;Excellence is a matter of choice. If we choose to be
            excellent, we will be for sure.&rdquo;
          </blockquote>
          <div className="mt-10 grid grid-cols-2 gap-5 max-sm:grid-cols-2">
            {features.map((feat) => (
              <div
                key={feat.num}
                className="rounded-2xl border border-white/8 bg-white/[0.04] p-6 transition-all hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div className="mb-1 font-serif text-[2.2rem] font-black text-gold2">
                  {feat.num}
                </div>
                <p className="text-[0.82rem] leading-snug text-cream/55">
                  {feat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden h-[480px] lg:block">
          <div className="absolute top-0 left-0 flex h-[340px] w-[72%] items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-teal to-[#0d4f4f] shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
            <p className="px-4 text-center font-serif text-xl font-bold text-white/90">
              Ahmedabad Campus
              <br />
              <small className="font-sans text-[0.8rem] font-normal text-white/60">
                Gujarat&apos;s Premier Tech-Driven University
              </small>
            </p>
          </div>
          <div className="absolute right-0 bottom-0 flex h-[220px] w-[55%] items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-gold to-[#8a6024] shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
            <p className="px-4 text-center font-serif text-xl font-bold text-white/90">
              60+ Years
              <br />
              <small className="font-sans text-[0.8rem] font-normal text-white/80">
                of Educational Excellence
              </small>
            </p>
          </div>
          <div className="absolute top-[200px] -right-5 z-[2] rounded-2xl border-2 border-gold bg-cream px-5 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.2)]">
            <div className="font-serif text-[1.8rem] font-black text-teal">
              UGC
            </div>
            <div className="text-[0.72rem] text-muted">Approved University</div>
          </div>
        </div>
      </div>
    </section>
  );
}


