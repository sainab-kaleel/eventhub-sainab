import type { Filters } from '../types/event';
import { SearchInput } from './SearchInput';

interface FilterBarProps {
  filters: Filters;
  onFilterChange: (newFilters: Filters) => void;
}

export function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  return (
    <div style={{ display: 'flex', gap: '12px', padding: '16px', background: '#f8fafc' }}>
      <SearchInput 
        value={filters.search} 
        onChange={(search) => onFilterChange({ ...filters, search })} 
      />
      
      <select 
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