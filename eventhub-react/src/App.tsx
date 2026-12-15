import { useState } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { EventList } from './features/events/EventList';
import { BookingForm } from './features/bookings/BookingForm';
import { EmptyState } from './components/EmptyState';
import type { Event, Filters } from './types/event';

const mockEvents: Event[] = [
  {
    id: 'evt-001',
    title: 'React Colombo Meetup',
    category: 'Tech',
    city: 'Colombo',
    venue: 'Trace Expert City',
    date: '2026-12-12T18:00:00+05:30',
    price: 1500,
    currency: 'LKR',
    seatsTotal: 80,
    seatsBooked: 32,
    imageUrl: '',
    description: 'Monthly meetup',
  },
  {
    id: 'evt-002',
    title: 'Galle Fort Photo Walk',
    category: 'Workshop',
    city: 'Galle',
    venue: 'Clock Tower',
    date: '2026-12-13T07:00:00+05:30',
    price: 2500,
    currency: 'LKR',
    seatsTotal: 20,
    seatsBooked: 14,
    imageUrl: '',
    description: 'Photo walk',
  },
];

function App() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: 'All',
    city: 'All',
  });

  // Compute filtered events from full list + filters
  const filteredEvents = mockEvents.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(filters.search.toLowerCase());
    const matchesCategory = filters.category === 'All' || event.category === filters.category;
    const matchesCity = filters.city === 'All' || event.city === filters.city;
    return matchesSearch && matchesCategory && matchesCity;
  });

  return (
    <div>
      <Header />
      <FilterBar filters={filters} onFilterChange={setFilters} />
      
      {filteredEvents.length === 0 ? (
        <EmptyState />
      ) : (
        <EventList events={filteredEvents} />
      )}

      <div style={{ padding: '24px' }}>
        <h2>Booking Form Test</h2>
        <BookingForm eventPrice={1500} />
      </div>
    </div>
  );
}

export default App;