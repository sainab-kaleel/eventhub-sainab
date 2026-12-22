import fs from 'node:fs/promises';
import path from 'node:path';
import type { Event, Booking } from '@/types/event';

const eventsFile = path.join(process.cwd(), 'data', 'db.json');

interface DbShape {
  events: Event[];
  bookings?: Booking[];
}

export async function readEvents(): Promise<Event[]> {
  const raw = await fs.readFile(eventsFile, 'utf-8');
  const parsed = JSON.parse(raw) as DbShape;
  return parsed.events;
}

// In-memory bookings (reset on server restart)
const bookings: Booking[] = [];
export function getBookings(): Booking[] {
  return bookings;
}

export function addBooking(booking: Booking): Booking {
  const created: Booking = { ...booking, id: `bkg-${Date.now()}` };
  bookings.push(created);
  return created;
}