import { useState, useMemo } from 'react';

export function usePagination(data, pageSize = 15) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / pageSize);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [data, currentPage, pageSize]);

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  // Reset to page 1 when data changes
  const reset = () => setCurrentPage(1);

  return { currentPage, totalPages, paginatedData, goToPage, reset, totalItems: data.length };
}
