'use client';

import { useRouter, usePathname } from 'next/navigation';
import type { Filters } from '@/types/event';
import { SearchInput } from '@/components/SearchInput';

interface FilterBarProps {
  filters: Filters;
  onFilterChange?: (newFilters: Filters) => void;
}

const selectClasses =
  'h-11 rounded-sm border border-border bg-white px-3 text-sm text-ink-900 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600';

export function FilterBar({ filters }: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const update = (newFilters: Filters) => {
    const params = new URLSearchParams();
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.category && newFilters.category !== 'All') params.set('category', newFilters.category);
    if (newFilters.city && newFilters.city !== 'All') params.set('city', newFilters.city);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-border bg-surface px-6 py-4">
      <SearchInput value={filters.search} onChange={(search) => update({ ...filters, search })} />
      <select
        aria-label="Filter by category"
        className={selectClasses}
        value={filters.category}
        onChange={(e) => update({ ...filters, category: e.target.value })}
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
        onChange={(e) => update({ ...filters, city: e.target.value })}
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