import type { Event, Filters } from '@/types/event';

export function filterEvents(events: Event[], filters: Filters): Event[] {
  return events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(filters.search.toLowerCase());
    const matchesCategory = filters.category === 'All' || event.category === filters.category;
    const matchesCity = filters.city === 'All' || event.city === filters.city;
    return matchesSearch && matchesCategory && matchesCity;
  });
}