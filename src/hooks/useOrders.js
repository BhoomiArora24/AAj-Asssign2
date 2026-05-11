import { useState, useMemo, useCallback } from 'react';
import { mockOrders } from '../data/mockData';
import { useDebounce } from './useDebounce';

export function useOrders() {
  const [searchRaw, setSearchRaw] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'orderDate', direction: 'desc' });
  const [selectedIds, setSelectedIds] = useState(new Set());

  const search = useDebounce(searchRaw, 300);

  const filtered = useMemo(() => {
    let data = [...mockOrders];

    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(o =>
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.awb.toLowerCase().includes(q) ||
        o.destination.toLowerCase().includes(q) ||
        o.origin.toLowerCase().includes(q) ||
        o.carrier.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== 'All') data = data.filter(o => o.status === statusFilter);
    if (priorityFilter !== 'All') data = data.filter(o => o.priority === priorityFilter);
    if (categoryFilter !== 'All') data = data.filter(o => o.category === categoryFilter);

    if (sortConfig.key) {
      data.sort((a, b) => {
        let av = a[sortConfig.key], bv = b[sortConfig.key];
        if (typeof av === 'string') av = av.toLowerCase();
        if (typeof bv === 'string') bv = bv.toLowerCase();
        if (av < bv) return sortConfig.direction === 'asc' ? -1 : 1;
        if (av > bv) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [search, statusFilter, priorityFilter, categoryFilter, sortConfig]);

  const toggleSort = useCallback((key) => {
    setSortConfig(prev =>
      prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    );
  }, []);

  const toggleSelect = useCallback((id) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const selectAll = useCallback((ids) => setSelectedIds(new Set(ids)), []);
  const clearSelection = useCallback(() => setSelectedIds(new Set()), []);

  const clearFilters = useCallback(() => {
    setSearchRaw('');
    setStatusFilter('All');
    setPriorityFilter('All');
    setCategoryFilter('All');
  }, []);

  return {
    orders: filtered,
    searchRaw, setSearchRaw,
    statusFilter, setStatusFilter,
    priorityFilter, setPriorityFilter,
    categoryFilter, setCategoryFilter,
    sortConfig, toggleSort,
    selectedIds, toggleSelect, selectAll, clearSelection,
    clearFilters,
  };
}
