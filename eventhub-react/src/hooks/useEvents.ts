import { useState, useEffect } from 'react';
import type { Event, Filters } from '../types/event.ts';
import { getEvents } from '../services/events';

export function useEvents(filters: Filters) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false; // cleanup flag to prevent race conditions

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const allEvents = await getEvents();
        
        // Filter locally for now (or pass query params later)
        const filtered = allEvents.filter((event) => {
          const matchesSearch = event.title.toLowerCase().includes(filters.search.toLowerCase());
          const matchesCategory = filters.category === 'All' || event.category === filters.category;
          const matchesCity = filters.city === 'All' || event.city === filters.city;
          return matchesSearch && matchesCategory && matchesCity;
        });

        if (!ignore) {
          setEvents(filtered);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      ignore = true; // cleanup
    };
  }, [filters]);

  return { events, loading, error };
}