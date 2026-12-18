import { NavLink } from 'react-router-dom';
import { useFavourites } from '../context/useFavourites';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `hover:text-primary-700 ${isActive ? 'underline text-primary-700 font-semibold' : ''}`;

export function Header() {
  const { count } = useFavourites();

  return (
    <header className="flex items-center justify-between border-b border-border bg-surface px-6 py-4">
      <h2 className="font-heading text-xl font-bold text-primary-700">EventHub</h2>
      <nav className="flex gap-4 text-sm text-ink-900">
        <NavLink to="/events" className={linkClass}>Events</NavLink>
        <NavLink to="/bookings" className={linkClass}>My bookings</NavLink>
        <NavLink to="/favourites" className={linkClass}>
          Favourites ({count})
        </NavLink>
      </nav>
    </header>
  );
}