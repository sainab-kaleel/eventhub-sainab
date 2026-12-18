import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="p-10 text-center">
      <h1 className="font-heading text-4xl font-bold text-primary-700">404</h1>
      <p className="mt-2 text-ink-600">Page not found.</p>
      <Link to="/" className="mt-4 inline-block text-primary-700 underline">Go home</Link>
    </section>
  );
}