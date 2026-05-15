export default function SectionLabel({ children, variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <div
      className={`mb-4 inline-flex items-center gap-2.5 text-[0.78rem] font-bold uppercase tracking-[0.12em] before:h-0.5 before:w-6 before:rounded-sm before:content-[''] ${
        isDark ? "text-gold2 before:bg-gold" : "text-teal before:bg-gold"
      }`}
    >
      {children}
    </div>
  );
}


