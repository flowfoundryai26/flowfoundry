/** Small editorial diagrams for the three learning stages. The summary provides the text alternative. */
export default function RoadmapDrawing({ month }: { month: number }) {
  return (
    <svg
      className="roadmap-drawing"
      aria-hidden="true"
      viewBox="0 0 120 80"
      fill="none"
    >
      <rect width="120" height="80" rx="2" fill="#e8eef4" />
      <g stroke="#b6c7d5" strokeWidth=".7">
        <path d="M0 62h120M0 49h120M0 36h120M20 0v80m20-80v80m20-80v80m20-80v80m20-80v80" />
      </g>
      {month === 1 ? (
        <g stroke="#284e83" strokeWidth="1.6" strokeLinejoin="round">
          <path d="m20 54 35 10 43-20-35-10z" fill="#bdcde5" />
          <path d="m20 49 35 10 43-20-35-10z" fill="#fff" />
          <path d="m28 41 27 8 33-16-27-8z" fill="#97b3dc" />
          <path d="m29 33 25 7 31-15-25-7z" fill="#315cab" />
        </g>
      ) : month === 2 ? (
        <g stroke="#284e83" strokeWidth="2">
          <path d="M24 44h18l13-20h20m-33 20 13 13h20m7-33 12 18-12 15" />
          <rect x="14" y="36" width="17" height="15" rx="3" fill="#315cab" />
          <rect x="62" y="16" width="20" height="15" rx="3" fill="#fff" />
          <rect x="62" y="50" width="20" height="15" rx="3" fill="#97b3dc" />
          <circle cx="98" cy="42" r="7" fill="#fff" />
        </g>
      ) : (
        <g stroke="#284e83" strokeWidth="1.8" strokeLinejoin="round">
          <path d="m30 21 44-6 11 45-45 6z" fill="#97b3dc" />
          <path d="m38 17 42 1 1 45-42-1z" fill="#fff" />
          <path d="M46 28h24m-24 8h20m-20 8h17" />
          <circle cx="80" cy="52" r="13" fill="#315cab" />
          <path d="m73 52 5 5 9-11" stroke="white" />
        </g>
      )}
    </svg>
  );
}
