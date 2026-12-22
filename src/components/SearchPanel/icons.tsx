const base = { width: "1em", height: "1em", viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

export const SearchIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" />
  </svg>
);

export const ChevronIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4 8 8 8 8-8" />
  </svg>
);

export const SparkleIcon = () => (
  <svg {...base} fill="currentColor">
    <path d="M14 5c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8ZM5 1c.4 2.4 1.6 3.6 4 4-2.4.4-3.6 1.6-4 4-.4-2.4-1.6-3.6-4-4 2.4-.4 3.6-1.6 4-4Z" />
  </svg>
);
