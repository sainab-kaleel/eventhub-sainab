import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';

export function FavouritesPage() {
  const { favourites } = useFavourites();

  return (
    <section className="p-6">
      <h1 className="font-heading text-2xl font-bold">Favourites</h1>
      {favourites.length === 0 ? (
        <p className="mt-2 text-ink-600">No favourites yet.</p>
      ) : (
        <ul className="mt-4 list-disc pl-5">
          {favourites.map((id) => (
            <li key={id}>
              <Link to={`/events/${id}`} className="text-primary-700 underline">
                {id}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}