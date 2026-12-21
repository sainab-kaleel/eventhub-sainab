'use client';

import Link from 'next/link';
import type { Event } from '@/types/event';
import { Badge } from '@/components/Badge';
import type { BadgeVariant } from '@/components/Badge';
import { formatDate, formatPrice, seatsLeft } from '@/lib/format';
import { useFavourites } from '@/context/useFavourites';

interface EventCardProps {
  event: Event;
}

const headerColors: Record<string, string> = {
  Tech: 'bg-primary-100',
  Workshop: 'bg-yellow-100',
  Music: 'bg-indigo-100',
  Business: 'bg-slate-100',
  Food: 'bg-pink-100',
};

const categoryToVariant: Record<string, BadgeVariant> = {
  Tech: 'tech',
  Workshop: 'workshop',
  Music: 'music',
  Business: 'business',
  Food: 'food',
};

export function EventCard({ event }: EventCardProps) {
  const headerBg = headerColors[event.category] ?? 'bg-surface';
  const badgeVariant = categoryToVariant[event.category] ?? 'tech';
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(event.id);

  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-border bg-surface transition-all duration-200 ease-out hover:shadow-md hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className={`relative h-40 p-3 ${headerBg}`}>
        <Badge variant={badgeVariant}>{event.category}</Badge>
        <button
          aria-label={saved ? 'Remove from favourites' : 'Add to favourites'}
          onClick={(e) => {
            e.preventDefault();
            toggleFavourite(event.id);
          }}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink-900 shadow-sm hover:text-error-700 focus-visible:ring-2 focus-visible:ring-primary-600"
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>

      <Link
        href={`/events/${event.id}`}
        className="flex flex-col gap-2 p-4 text-inherit no-underline"
      >
        <h3 className="font-heading text-lg font-semibold text-ink-900">
          {event.title}
        </h3>
        <p className="text-xs font-semibold uppercase text-primary-700">
          {formatDate(event.date)}
        </p>
        <p className="text-sm text-ink-600">
          {event.venue}, {event.city}
        </p>

        <div className="mt-2 flex items-center justify-between border-t border-border pt-3 text-sm">
          <span className="font-bold text-ink-900">
            {formatPrice(event.price)}
          </span>
          <span className="text-xs text-ink-600">
            {seatsLeft(event.seatsTotal, event.seatsBooked)} seats left
          </span>
        </div>
      </Link>
    </article>
  );
}