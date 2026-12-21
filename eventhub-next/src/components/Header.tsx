'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useFavourites } from '@/context/useFavourites';

const links = [
  { href: '/events', label: 'Events' },
  { href: '/bookings', label: 'My bookings' },
];

export function Header() {
  const pathname = usePathname();
  const { count } = useFavourites();

  const linkClass = (href: string) =>
    `hover:text-primary-700 ${pathname === href ? 'underline text-primary-700 font-semibold' : ''}`;

  return (
    <header className="flex items-center justify-between border-b border-border bg-surface px-6 py-4">
      <h2 className="font-heading text-xl font-bold text-primary-700">EventHub</h2>
      <nav className="flex gap-4 text-sm text-ink-900">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={linkClass(l.href)}>
            {l.label}
          </Link>
        ))}
        <Link href="/favourites" className={linkClass('/favourites')}>
          Favourites ({count})
        </Link>
      </nav>
    </header>
  );
}