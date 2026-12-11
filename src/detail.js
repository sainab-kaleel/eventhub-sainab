import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { getEvent } from './api/events.js';
import { formatDate, formatPrice, seatsLeft } from './utils/format.js';

const app = document.querySelector('#app');

async function loadDetail() {
  // 1. Read the ?id= from the URL
  const params = new URLSearchParams(window.location.search);
  const eventId = params.get('id');

  if (!eventId) {
    app.textContent = 'No event ID provided.';
    return;
  }

  try {
    // 2. Fetch the single event using the API
    const event = await getEvent(eventId);

    // 3. Build the UI
    app.textContent = ''; // Clear loading

    const title = document.createElement('h1');
    title.textContent = event.title;
    title.style.fontFamily = 'var(--font-heading)';
    title.style.fontSize = 'var(--font-size-heading-lg)';

    const date = document.createElement('p');
    date.textContent = formatDate(event.date);
    date.style.color = 'var(--primary-700)';
    date.style.fontWeight = '600';

    const venue = document.createElement('p');
    venue.textContent = `${event.venue}, ${event.city}`;

    const price = document.createElement('h2');
    price.textContent = formatPrice(event.price);

    const seats = document.createElement('p');
    seats.textContent = `${seatsLeft(event.seatsTotal, event.seatsBooked)} seats left`;

    const description = document.createElement('p');
    description.textContent = event.description;

    // Put it together
    app.append(title, date, venue, price, seats, description);

  } catch (error) {
    app.textContent = 'Error loading event. It may not exist.';
  }
}

loadDetail();