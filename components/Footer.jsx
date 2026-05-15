import Link from "next/link";

const programmeLinks = [
  "MBA / BBA",
  "B.Tech / MCA",
  "B.Com / M.Com",
  "LL.B. / LL.M.",
  "Ph.D",
  "Certificate Courses",
];

const quickLinks = [
  "Admissions",
  "About Us",
  "Campus Life",
  "Placements",
  "Research",
  "Alumni",
];

const contactLinks = [
  { label: "Ahmedabad, Gujarat", href: "#" },
  { label: "India", href: "#" },
  { label: "info@jguni.in", href: "mailto:info@jguni.in" },
  { label: "+91 79 XXXX XXXX", href: "#" },
  { label: "Enquiry Form", href: "#" },
];

const socialLinks = [
  { label: "Facebook", char: "f" },
  { label: "Twitter", char: "𝕏" },
  { label: "Instagram", char: "ig" },
  { label: "LinkedIn", char: "in" },
  { label: "YouTube", char: "▶" },
];

export default function Footer() {
  return (
    <footer className="bg-footer px-[5%] pt-16 pb-8 text-cream/60">
      <div className="mb-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-4 font-serif text-2xl font-black text-cream">
            JG University
          </div>
          <p className="max-w-[300px] text-[0.87rem] leading-[1.8]">
            A UGC-approved, tech-driven university in Ahmedabad, Gujarat —
            empowering students to become global change leaders since 1965.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((s) => (
              <Link
                key={s.label}
                href="#"
                title={s.label}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-white/12 text-[0.9rem] text-cream/60 transition-all hover:border-teal hover:bg-teal hover:text-white"
              >
                {s.char}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-[0.8rem] font-bold tracking-[0.1em] text-cream uppercase">
            Programmes
          </h4>
          <ul className="flex flex-col gap-3">
            {programmeLinks.map((item) => (
              <li key={item}>
                <Link
                  href="#"
                  className="text-[0.86rem] transition-colors hover:text-gold2"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-[0.8rem] font-bold tracking-[0.1em] text-cream uppercase">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((item) => (
              <li key={item}>
                <Link
                  href="#"
                  className="text-[0.86rem] transition-colors hover:text-gold2"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-[0.8rem] font-bold tracking-[0.1em] text-cream uppercase">
            Contact
          </h4>
          <ul className="flex flex-col gap-3">
            {contactLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[0.86rem] transition-colors hover:text-gold2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/7 pt-8 text-[0.8rem] text-cream/35">
        <span>© 2026 JG University. All rights reserved.</span>
        <div className="flex gap-6">
          <Link href="#" className="text-gold2 hover:underline">
            Privacy Policy
          </Link>
          <Link href="#" className="text-gold2 hover:underline">
            Terms of Use
          </Link>
          <Link href="#" className="text-gold2 hover:underline">
            NIRF
          </Link>
        </div>
      </div>
    </footer>
  );
}
