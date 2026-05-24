import React from "react";

export const SuiIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M50 5C50 5 85 38.5 85 57.5C85 76.5 69.3284 92 50 92C30.6716 92 15 76.5 15 57.5C15 38.5 50 5 50 5Z"
      fill="url(#sui-gradient)"
    />
    <path
      d="M50 25C50 25 72.5 46.5 72.5 58.75C72.5 71 62.4264 81 50 81C37.5736 81 27.5 71 27.5 58.75C27.5 46.5 50 25Z"
      fill="white"
      fillOpacity="0.15"
    />
    <defs>
      <linearGradient id="sui-gradient" x1="50" y1="5" x2="50" y2="92" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4CA9FF" />
        <stop offset="0.5" stopColor="#10B981" />
        <stop offset="1" stopColor="#044226" />
      </linearGradient>
    </defs>
  </svg>
);

export const UsdcIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx="50" cy="50" r="45" fill="#2775CA" />
    <circle cx="50" cy="50" r="40" fill="url(#usdc-gold-grad)" />
    <path
      d="M50 22C41.7 22 35 28.7 35 37C35 48.1 53 49 53 54.8C53 57.1 50.8 58.4 47.9 58.4C44 58.4 41.3 56.4 40 54.4L33 60.5C36.6 65.2 43.1 68.6 49 69V78H57V69.2C65.5 68.6 71.7 62.4 71.7 54.8C71.7 43.8 53.7 42.6 53.7 37.2C53.7 35.2 55.6 33.6 58.4 33.6C61.8 33.6 64 35.1 65.5 37.1L72.2 30.5C68.1 25.1 62.4 22.4 57 22V13H50V22Z"
      fill="#0A0A0A"
    />
    <defs>
      <linearGradient id="usdc-gold-grad" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="1" stopColor="#C5A880" />
      </linearGradient>
    </defs>
  </svg>
);

export const UaeFlagIcon = ({ className = "w-6 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 60 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} rounded-[3px] border border-white/20 overflow-hidden`}
  >
    {/* Red vertical bar */}
    <rect x="0" y="0" width="15" height="30" fill="#FF0000" />
    {/* Green horizontal bar */}
    <rect x="15" y="0" width="45" height="10" fill="#00732F" />
    {/* White horizontal bar */}
    <rect x="15" y="10" width="45" height="10" fill="#FFFFFF" />
    {/* Black horizontal bar */}
    <rect x="15" y="20" width="45" height="10" fill="#000000" />
  </svg>
);

export const SafwahCalligraphy = ({ className = "h-8", dark = false }: { className?: string; dark?: boolean }) => (
  <svg
    viewBox="0 0 160 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* A highly stylized Arabic calligraphy vector for "صفوة" */}
    {/* We use smooth Bezier curves to render the elegant typography of the Arabic name */}
    <path
      d="M10 25C15 25 18 20 25 15C32 10 38 12 43 18C47 23 52 28 60 28C68 28 72 20 78 15C83 10 90 8 98 12C105 15 110 25 120 25C130 25 138 15 145 10C150 7 155 10 158 12"
      stroke={dark ? "#0A0A0A" : "url(#gold-grad-calligraphy)"}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M35 12C35 9.5 37 7.5 39.5 7.5C42 7.5 44 9.5 44 12C44 14.5 42 16.5 39.5 16.5C37 16.5 35 14.5 35 12Z"
      fill={dark ? "#171717" : "#FDE047"}
    />
    <path
      d="M48 10C48 7.5 50 5.5 52.5 5.5C55 5.5 57 7.5 57 10C57 12.5 55 14.5 52.5 14.5C50 14.5 48 12.5 48 10Z"
      fill={dark ? "#262626" : "#C5A880"}
    />
    <path
      d="M20 30C28 35 45 42 75 42C105 42 135 32 150 25"
      stroke={dark ? "#0A0A0A" : "url(#gold-grad-calligraphy)"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="2 2"
    />
    {/* Styled Arabic text overlay for search engine accessibility and visual backup */}
    <text
      x="80"
      y="32"
      fill={dark ? "#0A0A0A" : "url(#gold-grad-calligraphy)"}
      fontFamily="serif"
      fontSize="20"
      fontWeight="bold"
      textAnchor="middle"
      letterSpacing="2"
      className="select-none"
    >
      صفوة
    </text>
    <defs>
      <linearGradient id="gold-grad-calligraphy" x1="0" y1="25" x2="160" y2="25" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="0.5" stopColor="#C5A880" />
        <stop offset="1" stopColor="#FFFFFF" />
      </linearGradient>
    </defs>
  </svg>
);

export const LuxuryShineIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z" opacity="0.6" fill="currentColor" />
    <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" opacity="0.6" fill="currentColor" />
  </svg>
);

export const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const TwitterIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

