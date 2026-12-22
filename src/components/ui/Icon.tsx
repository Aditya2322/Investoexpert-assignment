const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  back: "M19 12H5m6-6-6 6 6 6",
  play: "M8 5v14l11-7z",
  pin: "M12 21s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Zm0-9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1Z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM8.5 12l2.5 2.5 4.5-5",
  rupee: "M7 5h11M7 10h11M7 5h3c6 0 6 9 0 9H7l8 6",
  trend: "m3 17 6-6 4 4 8-8m-6 0h6v6",
  handshake: "m2 8 4-2 4 2 3-2 5 2 4-1v8l-4 1-5 4-7-5-4-1zM10 8l-2 4c1 2 3 1 5-1l5 5",
  building: "M5 21V4h10v17M15 9h4v12M3 21h18M8 8h1m3 0h0M8 12h1m3 0h0M8 16h1m3 0h0",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a2.5 2.5 0 1 0 0-5M3 20c0-4 2.5-6 6-6s6 2 6 6m1-6c3 0 5 2 5 5",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5",
  person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 10c0-5 3-7 7-7s7 2 7 7M12 14v5",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v5H4zm13 0h3v5h-3zM18 18c0 2-2 3-5 3",
  clipboard: "M8 4H5v17h14V4h-3M8 3h8v4H8zM8 12h0m3 0h5M8 16h0m3 0h5",
  trophy: "M7 4h10v5a5 5 0 0 1-10 0zM7 6H3c0 3 1 5 4 5m10-5h4c0 3-1 5-4 5m-5 3v4m-4 3h8",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5m8-5v5",
} as const;

export type IconName = keyof typeof paths;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill={name === "play" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
