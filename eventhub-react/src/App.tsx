import { Header } from './components/Header';
import { EventList } from './features/events/EventList';
import type { Event } from './types/event';

const mockEvents: Event[] = [
  {
    id: 'evt-001',
    title: 'React Colombo Meetup',
    category: 'Tech',
    city: 'Colombo',
    venue: 'Trace Expert City',
    date: '2026-12-12T18:00:00+05:30',
    price: 1500,
    currency: 'LKR',
    seatsTotal: 80,
    seatsBooked: 32,
    imageUrl: '',
    description: 'Monthly meetup',
  },
];

function App() {
  return (
    <div>
      <Header />
      <EventList events={mockEvents} />
    </div>
  );
}

export default App;