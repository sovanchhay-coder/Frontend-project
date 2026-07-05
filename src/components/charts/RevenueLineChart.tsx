"use client";

export interface RevenueLineChartProps {
  data: { month: string; revenue: number }[];
}

/** Placeholder — Recharts revenue line chart built in the admin milestone. */
export function RevenueLineChart(_props: RevenueLineChartProps) {
  return <div data-component="RevenueLineChart" className="h-64 w-full" />;
}
