import type { Event } from '../../types/event';
import { EventCard } from './EventCard';

interface EventListProps {
  events: Event[];
}

export function EventList({ events }: EventListProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', padding: '24px' }}>
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}