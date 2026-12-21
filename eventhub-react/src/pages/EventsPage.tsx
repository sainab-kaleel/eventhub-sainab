import { useState } from 'react';
import { FilterBar } from '../components/FilterBar';
import { EventList } from '../features/events/EventList';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { useEvents } from '../hooks/useEvents';
import type { Filters } from '../types/event';

export function EventsPage() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: 'All',
    city: 'All',
  });

  const { events, loading, error } = useEvents(filters);

  return (
    <div className="p-4">
      <FilterBar filters={filters} onFilterChange={setFilters} />
      {loading && <p className="p-6 text-center">Loading events...</p>}
      {error && <ErrorState message={error} />}
      {!loading && !error && events.length === 0 && <EmptyState />}
      {!loading && !error && events.length > 0 && <EventList events={events} />}
    </div>
  );
}