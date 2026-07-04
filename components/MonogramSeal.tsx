export default function MonogramSeal({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30.5" stroke="currentColor" strokeWidth="1" />
      <circle cx="32" cy="32" r="25.5" stroke="currentColor" strokeWidth="0.6" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const x1 = Number((32 + Math.cos(angle) * 28).toFixed(2));
        const y1 = Number((32 + Math.sin(angle) * 28).toFixed(2));
        const x2 = Number((32 + Math.cos(angle) * 30.5).toFixed(2));
        const y2 = Number((32 + Math.sin(angle) * 30.5).toFixed(2));
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="0.6"
          />
        );
      })}
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fontFamily="var(--font-display), serif"
        fontSize="21"
        fill="currentColor"
      >
        TB
      </text>
    </svg>
  );
}
