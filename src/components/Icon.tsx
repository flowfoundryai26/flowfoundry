const paths = {
  arrow: "M5 19 19 5 M6 5h13v13",
  down: "M12 4v16 m-7-7 7 7 7-7",
  up: "M12 20V4 m-7 7 7-7 7 7",
  check: "m4 12 5 5L20 6",
  menu: "M3 6h18 M3 12h18 M3 18h18",
  close: "m5 5 14 14 M19 5 5 19",
  chat: "M3 4h18v13H9l-6 4z M7 9h10 M7 12h6",
  scope: "M5 2h10l4 4v16H5z M8 10h8 M8 14h8 M8 18h5",
  stages: "M4 21V3 M4 4h15l-3 4 3 4H4",
  tools: "M3 4h18v13H3z M8 21h8 M12 17v4",
  handover: "M4 12v8h16v-8 M12 2v13 m-5-5 5 5 5-5",
  support:
    "M3 15v-4a9 9 0 0 1 18 0v6a4 4 0 0 1-4 4h-4 M3 11h4v6H3z M17 11h4v6h-4z",
};
export type IconName = keyof typeof paths;
export default function Icon({ name = "arrow" }: { name?: IconName }) {
  return (
    <svg
      className="line-icon"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
