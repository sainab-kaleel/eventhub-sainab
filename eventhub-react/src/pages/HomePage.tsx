import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <section className="px-6 py-10">
      <h1 className="font-heading text-3xl font-bold text-ink-900">
        Find something worth showing up for
      </h1>
      <p className="mt-2 text-ink-600">
        Workshops, concerts and meetups across Sri Lanka.
      </p>
      <Link
        to="/events"
        className="mt-4 inline-block rounded-sm bg-primary-600 px-4 py-2 text-white hover:bg-primary-700"
      >
        Browse events
      </Link>
    </section>
  );
}