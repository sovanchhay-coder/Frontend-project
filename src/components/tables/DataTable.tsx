"use client";

import type { ReactNode } from "react";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  className?: string;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowId: (row: T) => string;
  emptyMessage?: string;
}

/** Placeholder — generic responsive data table built in the tables milestone. */
export function DataTable<T>(_props: DataTableProps<T>) {
  return <div data-component="DataTable" />;
}
