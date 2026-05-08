"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const THEMES = { light: "", dark: ".dark" } as const;

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & (
    | {
        color?: string;
        theme?: never;
      }
    | {
        color?: never;
        theme: Record<keyof typeof THEMES, string>;
      }
  )
>;

type ChartContextProps = {
  config: ChartConfig;
};

type ChartTooltipPayloadItem = {
  name: string;
  value: number | string;
  color?: string;
};

type ChartTooltipContentProps = React.ComponentProps<"div"> & {
  label?: React.ReactNode;
  payload?: ChartTooltipPayloadItem[];
  hideLabel?: boolean;
  hideIndicator?: boolean;
  indicator?: "dot" | "line" | "dashed";
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

function getChartVariables(config: ChartConfig) {
  const variables: Record<string, string> = {};

  for (const [key, itemConfig] of Object.entries(config)) {
    const color = itemConfig.color ?? itemConfig.theme?.light;

    if (color) {
      variables[`--color-${key}`] = color;
    }
  }

  return variables;
}

function ChartContainer({
  id,
  className,
  children,
  config,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig;
}) {
  const uniqueId = React.useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        className={cn(
          "flex aspect-video justify-center text-muted-foreground text-xs",
          className,
        )}
        data-chart={chartId}
        data-slot="chart"
        style={{
          ...(getChartVariables(config) as React.CSSProperties),
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    </ChartContext.Provider>
  );
}

function ChartTooltipContent({
  className,
  label,
  payload,
  hideLabel = false,
  hideIndicator = false,
  indicator = "dot",
  ...props
}: ChartTooltipContentProps) {
  const { config } = useChart();

  if (!payload?.length) {
    return null;
  }

  return (
    <div
      className={cn(
        "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
        className,
      )}
      {...props}
    >
      {!hideLabel && label ? <div className="font-medium">{label}</div> : null}
      <div className="grid gap-1.5">
        {payload.map((item) => {
          const itemConfig = config[item.name];
          const indicatorColor =
            item.color ??
            (itemConfig && "color" in itemConfig
              ? itemConfig.color
              : undefined);

          return (
            <div
              className={cn(
                "flex w-full items-center gap-2",
                indicator !== "dot" && "items-stretch",
              )}
              key={item.name}
            >
              {!hideIndicator ? (
                <div
                  className={cn(
                    "shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)",
                    indicator === "dot" && "size-2.5",
                    indicator === "line" && "w-1",
                    indicator === "dashed" &&
                      "w-0 border-[1.5px] border-dashed bg-transparent",
                  )}
                  style={
                    {
                      "--color-bg": indicatorColor,
                      "--color-border": indicatorColor,
                    } as React.CSSProperties
                  }
                />
              ) : null}
              <div className="flex flex-1 items-center justify-between gap-4 leading-none">
                <span className="text-muted-foreground">
                  {itemConfig?.label ?? item.name}
                </span>
                <span className="font-medium font-mono text-foreground tabular-nums">
                  {typeof item.value === "number"
                    ? item.value.toLocaleString()
                    : item.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { ChartContainer, ChartTooltipContent, useChart };
