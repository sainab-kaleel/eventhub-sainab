import { readEvents } from '@/lib/data';
import { filterEvents } from '@/lib/filterEvents';
import { EventList } from '@/features/events/EventList';
import { FilterBar } from '@/components/FilterBar';
import type { Filters } from '@/types/event';

export const instant = false;

interface EventsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const params = await searchParams;
  const filters: Filters = {
    search: typeof params.search === 'string' ? params.search : '',
    category: typeof params.category === 'string' ? params.category : 'All',
    city: typeof params.city === 'string' ? params.city : 'All',
  };

  const allEvents = await readEvents();
  const events = filterEvents(allEvents, filters);

  return (
    <div className="p-4">
      <FilterBar filters={filters} />
      {events.length === 0 ? (
        <p className="p-6 text-center text-ink-600">No events found.</p>
      ) : (
        <EventList events={events} />
      )}
    </div>
  );
}