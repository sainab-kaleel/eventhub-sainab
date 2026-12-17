import { useState } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { EventList } from './features/events/EventList';
import { EmptyState } from './components/EmptyState';
import { ErrorState } from './components/ErrorState';
import { useEvents } from './hooks/useEvents';
import type { Filters } from './types/event';

function App() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: 'All',
    city: 'All',
  });

  const { events, loading, error } = useEvents(filters);

   return (
    <div className="bg-surface p-4">
      <Header />
      <FilterBar filters={filters} onFilterChange={setFilters} />

      {loading && <p style={{ padding: '24px', textAlign: 'center' }}>Loading events...</p>}
      {error && <ErrorState message={error} />}
      {!loading && !error && events.length === 0 && <EmptyState />}
      {!loading && !error && events.length > 0 && <EventList events={events} />}
    </div>
  );
}

export default App;