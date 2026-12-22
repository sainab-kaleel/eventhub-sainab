import { NextResponse } from 'next/server';
import { addBooking } from '@/lib/data';
import type { Booking } from '@/types/event';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<Booking>;

    if (!body.eventId || !body.name || !body.email || !body.seats) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    if (typeof body.seats !== 'number' || body.seats < 1 || body.seats > 4) {
      return NextResponse.json({ error: 'Seats must be between 1 and 4' }, { status: 400 });
    }
    if (!body.email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const created = addBooking({
      eventId: body.eventId,
      name: body.name,
      email: body.email,
      seats: body.seats,
      total: body.total ?? 0,
    });

    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}