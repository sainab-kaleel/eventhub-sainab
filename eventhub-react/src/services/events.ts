import type { Event } from '../types/event.ts';

const API_URL = 'http://localhost:3000';

export async function getEvents(): Promise<Event[]> {
  const response = await fetch(`${API_URL}/events`);
  if (!response.ok) {
    throw new Error(`Failed to fetch events: ${response.status}`);
  }
  return response.json();
}

export async function getEvent(id: string): Promise<Event> {
  const response = await fetch(`${API_URL}/events/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch event ${id}: ${response.status}`);
  }
  return response.json();
}