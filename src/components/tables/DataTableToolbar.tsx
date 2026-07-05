"use client";

import type { ReactNode } from "react";

export interface DataTableToolbarProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  actions?: ReactNode;
}

/** Placeholder — table toolbar (search + actions) built in the tables milestone. */
export function DataTableToolbar(_props: DataTableToolbarProps) {
  return <div data-component="DataTableToolbar" />;
}
