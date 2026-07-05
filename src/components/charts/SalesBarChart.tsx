"use client";

export interface SalesBarChartProps {
  data: { month: string; orders: number }[];
}

/** Placeholder — Recharts sales bar chart built in the admin milestone. */
export function SalesBarChart(_props: SalesBarChartProps) {
  return <div data-component="SalesBarChart" className="h-64 w-full" />;
}
