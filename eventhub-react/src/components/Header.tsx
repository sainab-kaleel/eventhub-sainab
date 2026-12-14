export function Header() {
  return (
    <header style={{ padding: '16px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
      <h2 style={{ color: '#0F766E', margin: 0 }}>EventHub</h2>
      <nav style={{ display: 'flex', gap: '16px' }}>
        <a href="/events">Events</a>
        <a href="/bookings">My bookings</a>
        <a href="/favourites">Favourites</a>
      </nav>
    </header>
  );
}