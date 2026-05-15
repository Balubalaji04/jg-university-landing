import { marqueeItems } from "@/data/programs";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden border-t border-white/10 bg-teal py-4">
      <div className="flex animate-marquee gap-12 pr-12 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-3 text-[0.82rem] font-medium tracking-[0.05em] text-white/70 uppercase after:text-[0.5rem] after:text-gold2 after:content-['◆']"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}


