"use client";

export interface DataTablePaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

/** Placeholder — table pagination built in the tables milestone. */
export function DataTablePagination(_props: DataTablePaginationProps) {
  return <nav data-component="DataTablePagination" aria-label="Pagination" />;
}
