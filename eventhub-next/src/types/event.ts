export type Category = 'Tech' | 'Workshop' | 'Music' | 'Business' | 'Food';

export interface Event {
  id: string;
  title: string;
  category: Category;
  city: string;
  venue: string;
  date: string;
  price: number;
  currency: string;
  seatsTotal: number;
  seatsBooked: number;
  imageUrl: string;
  description: string;
}

export interface Booking {
  id?: string;
  eventId: string;
  name: string;
  email: string;
  seats: number;
  total: number;
}

export interface Filters {
  search: string;
  category: string;
  city: string;
  startDate?: string;
  endDate?: string;
}