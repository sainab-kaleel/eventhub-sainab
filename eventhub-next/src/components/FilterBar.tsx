'use client';

import type { Filters } from '@/types/event';
import { SearchInput } from '@/components/SearchInput';

interface FilterBarProps {
  filters: Filters;
  onFilterChange: (newFilters: Filters) => void;
}

const selectClasses =
  'h-11 rounded-sm border border-border bg-white px-3 text-sm text-ink-900 ' +
  'focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600';

export function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-border bg-surface px-6 py-4">
      <SearchInput
        value={filters.search}
        onChange={(search) => onFilterChange({ ...filters, search })}
      />

      <select
        aria-label="Filter by category"
        className={selectClasses}
        value={filters.category}
        onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
      >
        <option value="All">All Categories</option>
        <option value="Tech">Tech</option>
        <option value="Workshop">Workshop</option>
        <option value="Music">Music</option>
        <option value="Business">Business</option>
        <option value="Food">Food</option>
      </select>

      <select
        aria-label="Filter by city"
        className={selectClasses}
        value={filters.city}
        onChange={(e) => onFilterChange({ ...filters, city: e.target.value })}
      >
        <option value="All">All Cities</option>
        <option value="Colombo">Colombo</option>
        <option value="Galle">Galle</option>
        <option value="Kandy">Kandy</option>
        <option value="Jaffna">Jaffna</option>
      </select>
    </div>
  );
}