export type RoadStepTuple = readonly [title: string, line1: string, line2: string];

// Static S-wave road path geometry (two curves across the SVG width)
const waveY = (x: number) =>
  260 + 82 * Math.sin(((x - 100) / 700) * 2 * Math.PI);

const roadPoints = Array.from({ length: 125 }, (_, i) => {
  const x = 56 + i * 12;
  return `${x.toFixed(1)},${waveY(x).toFixed(1)}`;
});

const roadPathD = `M ${roadPoints[0]} L ${roadPoints.slice(1).join(" L ")}`;

interface StepsRoadProps {
  steps: readonly RoadStepTuple[];
}

export function StepsRoad({ steps }: StepsRoadProps) {
  const startX = steps.length >= 10 ? 96 : 100;
  const endX = steps.length >= 10 ? 1500 : 1420;
  const stepGap =
    steps.length > 1 ? (endX - startX) / (steps.length - 1) : 0;

  return (
    <div>
      {/* Desktop: Static S-wave asphalt highway with dashed centre line */}
      <svg
        viewBox="0 0 1600 500"
        aria-hidden="true"
        className="mt-2 hidden w-full lg:block"
      >
        <path
          d={roadPathD}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="44"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={roadPathD}
          fill="none"
          stroke="#101828"
          strokeWidth="36"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={roadPathD}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeDasharray="16 14"
          strokeLinecap="round"
          opacity="0.85"
        />

        {steps.map(([title, line1, line2], i) => {
          const x = startX + i * stepGap;
          const y = waveY(x);
          const top = i % 2 === 0;
          const textY = top ? 40 : 420;
          return (
            <g key={title} textAnchor="middle">
              <line
                x1={x}
                y1={y}
                x2={x}
                y2={top ? 115 : 390}
                stroke="#D0D5DD"
                strokeWidth="2"
                strokeDasharray="4 6"
              />
              <circle
                cx={x}
                cy={y}
                r="24"
                fill="#F5B800"
                stroke="#FFFFFF"
                strokeWidth="5"
              />
              <text
                x={x}
                y={y + 7}
                fontSize="21"
                fontWeight="700"
                fill="#101828"
              >
                {i + 1}
              </text>
              <text
                x={x}
                y={textY}
                fontSize="21"
                fontWeight="700"
                fill="#101828"
              >
                {title}
              </text>
              <text x={x} y={textY + 30} fontSize="17" fill="#667085">
                {line1}
              </text>
              <text x={x} y={textY + 54} fontSize="17" fill="#667085">
                {line2}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Mobile: Straight vertical road (also read by screen readers on desktop) */}
      <ol className="relative mt-4 space-y-6 lg:sr-only">
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-[14px] top-4 w-1.5 rounded-full bg-[#101828]"
        />
        {steps.map(([title, line1, line2], i) => (
          <li key={title} className="relative flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5B800] text-sm font-bold text-[#101828] ring-4 ring-[#F8F9FB]">
              {i + 1}
            </span>
            <div>
              <h3 className="font-bold text-[#101828]">{title}</h3>
              <p className="text-sm text-[#667085]">
                {line1} {line2}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
