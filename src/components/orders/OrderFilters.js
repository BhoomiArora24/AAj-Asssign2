import React from 'react';
import { Search, X, SlidersHorizontal, Filter } from 'lucide-react';
import { ORDER_STATUSES } from '../../data/mockData';

const PRIORITIES = ['All', 'Critical', 'Express', 'Standard'];
const CATEGORIES = ['All', 'Electronics', 'Apparel', 'FMCG', 'Automotive', 'Industrial', 'Pharma'];
const STATUSES = ['All', ...Object.values(ORDER_STATUSES)];

const Select = ({ value, onChange, options, label }) => (
  <select
    value={value}
    onChange={e => onChange(e.target.value)}
    className="text-xs border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer transition-all"
    aria-label={label}
  >
    {options.map(o => (
      <option key={o} value={o}>{o === 'All' ? `All ${label}` : o}</option>
    ))}
  </select>
);

export default function OrderFilters({
  searchRaw, onSearch,
  statusFilter, onStatusChange,
  priorityFilter, onPriorityChange,
  categoryFilter, onCategoryChange,
  onClear, activeFilterCount,
}) {
  return (
    <div className="p-4 border-b border-gray-100 space-y-3">
      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchRaw}
          onChange={e => onSearch(e.target.value)}
          placeholder="Search by order ID, customer, AWB, destination…"
          className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        {searchRaw && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Filter size={13} />
          <span className="font-medium">Filters:</span>
        </div>
        <Select value={statusFilter} onChange={onStatusChange} options={STATUSES} label="Statuses" />
        <Select value={priorityFilter} onChange={onPriorityChange} options={PRIORITIES} label="Priority" />
        <Select value={categoryFilter} onChange={onCategoryChange} options={CATEGORIES} label="Category" />
        {activeFilterCount > 0 && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 text-xs font-medium text-primary-600 hover:text-primary-700 px-2.5 py-2 rounded-lg hover:bg-primary-50 transition-colors"
          >
            <X size={12} />
            Clear ({activeFilterCount})
          </button>
        )}
      </div>
    </div>
  );
}
