import { formatDate, formatPrice, seatsLeft } from '../utils/format.js';
import { isFavourite, addFavourite, removeFavourite } from '../utils/storage.js';

export function createEventCard(event) {
  // 1. Create the main card element
const card = document.createElement('a');
card.classList.add('event-card');
card.href = `/detail.html?id=${event.id}`;
card.style.textDecoration = 'none'; // Remove underline
card.style.color = 'inherit'; // Keep text colors

  // --- THE HEADER (Colored background, badge, heart) ---
  const header = document.createElement('div');
  const categoryClass = event.category.toLowerCase(); 
  header.classList.add('event-card__header', `event-card__header--${categoryClass}`);

  const badge = document.createElement('span');
  badge.classList.add('event-card__badge');
  badge.textContent = event.category;

  const icon = document.createElement('span');
  icon.classList.add('event-card__icon');
  icon.textContent = '🎟️';

   const favBtn = document.createElement('button');
  favBtn.classList.add('event-card__favorite');
  
  // FORCE the position with inline styles:
  favBtn.style.position = 'absolute';
  favBtn.style.top = '12px';
  favBtn.style.right = '12px';
  favBtn.style.zIndex = '10';

  // Check if this event is already saved
  const saved = isFavourite(event.id);
  
  // Set the initial look
  favBtn.textContent = saved ? '♥' : '♡';
  favBtn.style.color = saved ? 'var(--error-700)' : 'inherit';

  // Add the click event
  favBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevents clicking the card if it's a link
    
    if (isFavourite(event.id)) {
      removeFavourite(event.id);
      favBtn.textContent = '♡';
      favBtn.style.color = 'inherit';
    } else {
      addFavourite(event.id);
      favBtn.textContent = '♥';
      favBtn.style.color = 'var(--error-700)';
    }
  });

  // Put badge, icon, and heart inside the header
  header.append(badge, icon, favBtn);

  // --- THE CONTENT (Title, Date, City, Footer) ---
  const content = document.createElement('div');
  content.classList.add('event-card__content');

  const title = document.createElement('h3');
  title.classList.add('event-card__title');
  title.textContent = event.title;

  const date = document.createElement('p');
  date.classList.add('event-card__date');
  date.textContent = formatDate(event.date);

  const city = document.createElement('p');
  city.classList.add('event-card__venue');
  city.textContent = event.city;

  const footer = document.createElement('div');
  footer.classList.add('event-card__footer');

  const price = document.createElement('span');
  price.classList.add('event-card__price');
  price.textContent = formatPrice(event.price);

  const seats = document.createElement('span');
  seats.classList.add('event-card__seats');
  seats.textContent = `${seatsLeft(event.seatsTotal, event.seatsBooked)} seats left`;

  footer.append(price, seats);
  content.append(title, date, city, footer);

  // --- PUT IT ALL TOGETHER ---
  card.append(header, content);
  return card;
}