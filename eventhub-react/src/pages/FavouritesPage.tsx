import { Link } from 'react-router-dom';
import { useFavourites } from '../context/useFavourites';
import { useEvents } from '../hooks/useEvents';

export function FavouritesPage() {
  const { favourites } = useFavourites();
  const { events, loading, error } = useEvents({
    search: '',
    category: 'All',
    city: 'All',
  });

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-error-700">{error}</p>;

  const favEvents = events.filter((e) => favourites.includes(e.id));

  return (
    <section className="p-6">
      <h1 className="font-heading text-2xl font-bold">Favourites ({favourites.length})</h1>

      {favEvents.length === 0 ? (
        <p className="mt-2 text-ink-600">No favourites yet.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {favEvents.map((ev) => (
            <li key={ev.id}>
              <Link to={`/events/${ev.id}`} className="text-primary-700 underline">
                {ev.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}