type IconProps = { className?: string };

export function GavelIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M27.5 13.5 34.5 20.5" />
      <rect x="21.8" y="9.9" width="10" height="6" rx="1" transform="rotate(-45 21.8 9.9)" />
      <rect x="7" y="24.6" width="10" height="6" rx="1" transform="rotate(-45 7 24.6)" />
      <path d="M12 27 22 17" />
      <path d="M6 40h16" />
      <path d="M27 40h15" />
      <path d="M34.5 20.5 42 28" />
    </svg>
  );
}

export function DocumentIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 6h13l7 7v27a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
      <path d="M27 6v7h7" />
      <path d="M17 24h14M17 30h14M17 36h9" />
      <path d="M31 18.5 34.5 15 38 18.5 31 25.5l-3.5 1 1-3.5 2.5-2.5" />
    </svg>
  );
}

export function HandshakeIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20l8-6 9 5" />
      <path d="M44 20l-8-6-4.5 2.6" />
      <path d="M12 14 22 22.5a3 3 0 0 0 4-4.4L18 11" />
      <path d="M31.5 16.5 24 22a3 3 0 0 0 .4 4.4l4 3.2a3 3 0 0 0 4.1-.4l1-1.2" />
      <path d="M4 20v9l7 5 3.5-2" />
      <path d="M44 20v9l-6.5 4.6L30 28" />
      <path d="M14.5 34 18 37a3 3 0 0 0 4.2-.3l1.3-1.5" />
    </svg>
  );
}

export function PeopleIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="17" cy="15" r="5.5" />
      <path d="M6 38v-3c0-5 5-9 11-9s11 4 11 9v3" />
      <circle cx="33" cy="17" r="4.5" />
      <path d="M28 24.5c1.4-.7 3-1 5-1 5.5 0 10 3.6 10 8v3.5h-8" />
    </svg>
  );
}

export function HouseIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 22 24 7l18 15" />
      <path d="M11 19v19a1.5 1.5 0 0 0 1.5 1.5h23A1.5 1.5 0 0 0 37 38V19" />
      <path d="M20 38.5V28h8v10.5" />
    </svg>
  );
}

export function ShieldIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 5 40 11v11c0 11-7 18.5-16 21C15 40.5 8 33 8 22V11Z" />
      <circle cx="24" cy="21" r="4.5" />
      <path d="M17 32c1.4-4 4-6 7-6s5.6 2 7 6" />
    </svg>
  );
}

export function ScaleIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 5v34" />
      <path d="M13 39h22" />
      <path d="M24 9 8 13l16 4 16-4Z" />
      <path d="M8 13 3 24a5.5 5.5 0 0 0 11 0Z" />
      <path d="M40 13 35 24a5.5 5.5 0 0 0 11 0Z" />
    </svg>
  );
}

export function LockIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="11" y="21" width="26" height="19" rx="2" />
      <path d="M16 21v-6a8 8 0 0 1 16 0v6" />
      <path d="M24 28v6" />
    </svg>
  );
}

export function TargetIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="10" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function UserIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="16" r="7.5" />
      <path d="M9 39v-2c0-6.6 6.7-12 15-12s15 5.4 15 12v2" />
    </svg>
  );
}

export function QuillIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 8c-9 0-24 4-30 20-2 5 0 9 4 11 5-11 12-18 20-22" />
      <path d="M14 39c8-2 20-7 26-27 .8-2.6-1.4-4.8-4-4" />
      <path d="M14 39 6 42l3-8" />
    </svg>
  );
}

export function BankIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18 24 7l18 11" />
      <path d="M8 18h32v4H8Z" />
      <path d="M12 22v14M20 22v14M28 22v14M36 22v14" />
      <path d="M6 40h36" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}
