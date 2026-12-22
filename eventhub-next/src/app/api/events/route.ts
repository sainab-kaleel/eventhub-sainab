import { NextResponse } from 'next/server';
import { readEvents } from '@/lib/data';

export async function GET() {
  try {
    const events = await readEvents();
    return NextResponse.json(events);
  } catch {
    return NextResponse.json({ error: 'Failed to load events' }, { status: 500 });
  }
}