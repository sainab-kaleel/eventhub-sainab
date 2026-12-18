import { useParams, Link } from 'react-router-dom';
import { useEvent } from '../hooks/useEvent';

export function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { event, loading, error } = useEvent(id ?? '');

  if (loading) return <p className="p-6">Loading...</p>;
  if (error || !event) {
    return (
      <div className="p-6">
        <h2 className="font-heading text-xl font-bold">Event not found</h2>
        <Link to="/events" className="text-primary-700 underline">Back to events</Link>
      </div>
    );
  }

  return (
    <article className="p-6">
      <h1 className="font-heading text-2xl font-bold">{event.title}</h1>
      <p className="text-ink-600">{event.venue}, {event.city}</p>
      <p className="mt-2">{event.description}</p>
      <Link to="/events" className="mt-4 inline-block text-primary-700 underline">← Back to events</Link>
    </article>
  );
}