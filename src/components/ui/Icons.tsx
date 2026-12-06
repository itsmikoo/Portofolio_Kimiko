interface MaterialIconProps {
  name: string;
  className?: string;
}

export function MaterialIcon({ name, className = '' }: MaterialIconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`.trim()}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

export function RibbonAccent() {
  return (
    <svg
      className="w-16 h-7 text-primary opacity-80"
      viewBox="0 0 80 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M40 16C34 8 20 5 14 11C9 16 17 23 36 17"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 16C46 8 60 5 66 11C71 16 63 23 44 17"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37 18L28 29M43 18L52 29"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle
        cx="40"
        cy="16"
        r="2.5"
        fill="#EBF2FA"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function EnvelopeAccent() {
  return (
    <svg
      className="w-12 h-8 text-primary opacity-80"
      viewBox="0 0 48 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="4"
        width="44"
        height="24"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3 6L24 19L45 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
