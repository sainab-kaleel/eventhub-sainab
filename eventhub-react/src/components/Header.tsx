export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-border bg-surface px-6 py-4">
      <h2 className="text-xl font-heading font-bold text-primary-700">EventHub</h2>
      <nav className="flex gap-4 text-sm font-body text-ink-900">
        <a href="/events" className="hover:text-primary-700">Events</a>
        <a href="/bookings" className="hover:text-primary-700">My bookings</a>
        <a href="/favourites" className="hover:text-primary-700">Favourites</a>
      </nav>
    </header>
  );
}