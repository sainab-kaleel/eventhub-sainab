import type { Event } from '../../types/event';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <article style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
      <span>{event.category}</span>
      <h3>{event.title}</h3>
      <p>{event.date}</p>
      <p>{event.venue}, {event.city}</p>
      <p>LKR {event.price.toLocaleString()}</p>
    </article>
  );
}