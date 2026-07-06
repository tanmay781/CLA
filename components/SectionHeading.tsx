export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <span
        className={`font-sans text-xs uppercase tracking-[0.32em] ${
          dark ? "text-gold-300" : "text-gold-600"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-3xl sm:text-4xl ${
          dark ? "text-cream-50" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {align === "center" ? (
        <div className="mt-5 rule-ornament text-gold-400">
          <span />
        </div>
      ) : (
        <div className="mt-5 rule-gold-center" />
      )}
    </div>
  );
}
