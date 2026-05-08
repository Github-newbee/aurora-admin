"use client";

import * as React from "react";

import {
  type ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { day: "05-14", visitors: 8420 },
  { day: "05-15", visitors: 10320 },
  { day: "05-16", visitors: 9680 },
  { day: "05-17", visitors: 11860 },
  { day: "05-18", visitors: 11240 },
  { day: "05-19", visitors: 13680 },
  { day: "05-20", visitors: 15120 },
];

const chartConfig = {
  visitors: {
    label: "访问量",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const chartWidth = 720;
const chartHeight = 280;
const padding = {
  top: 24,
  right: 24,
  bottom: 42,
  left: 48,
};

function formatAxisValue(value: number) {
  if (value === 0) {
    return "0";
  }

  return `${value / 1000}K`;
}

function getPointCoordinates() {
  const maxValue = 16000;
  const minValue = 0;
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  return chartData.map((item, index) => {
    const x = padding.left + (innerWidth / (chartData.length - 1)) * index;
    const y =
      padding.top +
      innerHeight -
      ((item.visitors - minValue) / (maxValue - minValue)) * innerHeight;

    return {
      ...item,
      x,
      y,
    };
  });
}

function createSmoothPath(points: ReturnType<typeof getPointCoordinates>) {
  return points
    .map((point, index) => {
      if (index === 0) {
        return `M ${point.x} ${point.y}`;
      }

      const previous = points[index - 1];
      const controlX = previous.x + (point.x - previous.x) / 2;

      return `C ${controlX} ${previous.y}, ${controlX} ${point.y}, ${point.x} ${point.y}`;
    })
    .join(" ");
}

function createAreaPath(points: ReturnType<typeof getPointCoordinates>) {
  const linePath = createSmoothPath(points);
  const baseline = chartHeight - padding.bottom;
  const firstPoint = points[0];
  const lastPoint = points[points.length - 1];

  return `${linePath} L ${lastPoint.x} ${baseline} L ${firstPoint.x} ${baseline} Z`;
}

export function BusinessLineChart() {
  const points = React.useMemo(() => getPointCoordinates(), []);
  const [activeIndex, setActiveIndex] = React.useState(points.length - 1);
  const activePoint = points[activeIndex];
  const gridValues = [0, 4000, 8000, 12000, 16000];
  const linePath = React.useMemo(() => createSmoothPath(points), [points]);
  const areaPath = React.useMemo(() => createAreaPath(points), [points]);

  function handlePointerMove(event: React.PointerEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x =
      ((event.clientX - rect.left) / rect.width) *
      (chartWidth - padding.left - padding.right);
    const index = Math.round(
      (x / (chartWidth - padding.left - padding.right)) * (points.length - 1),
    );

    setActiveIndex(Math.min(Math.max(index, 0), points.length - 1));
  }

  return (
    <ChartContainer
      className="relative h-[280px] w-full overflow-hidden rounded-xl border border-border bg-background p-0"
      config={chartConfig}
    >
      <svg
        aria-label="访问量趋势图"
        className="h-full w-full"
        onPointerLeave={() => setActiveIndex(points.length - 1)}
        onPointerMove={handlePointerMove}
        role="img"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
      >
        <defs>
          <linearGradient id="visitors-fill" x1="0" x2="0" y1="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--color-visitors)"
              stopOpacity="0.24"
            />
            <stop
              offset="85%"
              stopColor="var(--color-visitors)"
              stopOpacity="0.02"
            />
          </linearGradient>
        </defs>

        {gridValues.map((value) => {
          const y =
            padding.top +
            (1 - value / 16000) * (chartHeight - padding.top - padding.bottom);

          return (
            <g key={value}>
              <line
                className="stroke-border/70"
                strokeDasharray={value === 0 ? "0" : "4 8"}
                x1={padding.left}
                x2={chartWidth - padding.right}
                y1={y}
                y2={y}
              />
              <text
                className="fill-muted-foreground"
                fontSize="12"
                textAnchor="end"
                x={padding.left - 14}
                y={y + 4}
              >
                {formatAxisValue(value)}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#visitors-fill)" />
        <path
          d={linePath}
          fill="none"
          stroke="var(--color-visitors)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />

        {points.map((point) => (
          <g key={point.day}>
            <text
              className="fill-muted-foreground"
              fontSize="12"
              textAnchor="middle"
              x={point.x}
              y={chartHeight - 14}
            >
              {point.day}
            </text>
            <circle
              className="fill-background transition-opacity"
              cx={point.x}
              cy={point.y}
              opacity={point.day === activePoint.day ? 1 : 0}
              r="4.5"
              stroke="var(--color-visitors)"
              strokeWidth="2.5"
            />
          </g>
        ))}

        <line
          className="stroke-border"
          strokeDasharray="4 6"
          x1={activePoint.x}
          x2={activePoint.x}
          y1={padding.top}
          y2={chartHeight - padding.bottom}
        />
        <circle
          className="fill-background"
          cx={activePoint.x}
          cy={activePoint.y}
          r="6"
          stroke="var(--color-visitors)"
          strokeWidth="3"
        />
      </svg>

      <div
        className="pointer-events-none absolute top-4 z-10 transition-[left] duration-150 ease-out"
        style={{
          left: `${(activePoint.x / chartWidth) * 100}%`,
          transform:
            activeIndex > points.length - 3
              ? "translateX(-100%)"
              : "translateX(-18px)",
        }}
      >
        <ChartTooltipContent
          label={activePoint.day}
          payload={[
            {
              name: "visitors",
              value: activePoint.visitors,
              color: "var(--color-visitors)",
            },
          ]}
        />
      </div>
    </ChartContainer>
  );
}
