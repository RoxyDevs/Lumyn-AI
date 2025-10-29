import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="160"
      height="40"
      viewBox="0 0 160 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#FFA500" />
        </linearGradient>
      </defs>
      {/* Star Icon */}
      <path
        d="M20 2 L23.09 13.26L34.14 15L23.09 16.74L20 28L16.91 16.74L5.86 15L16.91 13.26Z"
        fill="url(#gold-gradient)"
        stroke="#DAA520"
        strokeWidth="0.5"
      />
      {/* Text "LUMYN AI" */}
      <text
        x="45"
        y="25"
        fontFamily="Playfair Display, serif"
        fontSize="24"
        fontWeight="700"
        fill="white"
      >
        LUMYN AI
      </text>
    </svg>
  );
}
