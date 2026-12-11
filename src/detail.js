import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { getEvent, createBooking } from './api/events.js';
import { formatDate, formatPrice, seatsLeft } from './utils/format.js';

const app = document.querySelector('#app');

async function loadDetail() {
  const params = new URLSearchParams(window.location.search);
  const eventId = params.get('id');

  if (!eventId) {
    app.textContent = 'No event ID provided.';
    return;
  }

  try {
    const event = await getEvent(eventId);
    app.textContent = ''; 

    // --- CREATE THE 2-COLUMN LAYOUT ---
    const layout = document.createElement('div');
    layout.classList.add('event-detail');

    // --- LEFT COLUMN: Main Info ---
    const mainInfo = document.createElement('div');
    mainInfo.classList.add('event-detail__main');

    const title = document.createElement('h1');
    title.textContent = event.title;
    title.style.fontFamily = 'var(--font-heading)';

    const date = document.createElement('p');
    date.textContent = formatDate(event.date);
    date.style.color = 'var(--primary-700)';
    date.style.fontWeight = 'bold';

    const venue = document.createElement('p');
    venue.textContent = `${event.venue}, ${event.city}`;

    const description = document.createElement('p');
    description.textContent = event.description;
    description.style.marginTop = '20px';

    mainInfo.append(title, date, venue, description);

    // --- RIGHT COLUMN: Booking Form ---
    const bookingCol = document.createElement('div');
    bookingCol.classList.add('event-detail__booking');

    const price = document.createElement('h2');
    price.textContent = formatPrice(event.price);
    price.style.fontFamily = 'var(--font-heading)';

    const seatsInfo = document.createElement('p');
    seatsInfo.textContent = `${seatsLeft(event.seatsTotal, event.seatsBooked)} seats left`;
    seatsInfo.style.color = '#64748b';
    seatsInfo.style.marginBottom = '20px';

    const form = document.createElement('form');
    form.classList.add('booking-form');

    form.innerHTML = `
      <div class="form-group">
        <label for="name">Full name</label>
        <input type="text" id="name" placeholder="e.g. Nimal Perera" required />
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" placeholder="you@example.com" required />
      </div>
      <div class="form-group">
        <label for="seats">Seats</label>
        <select id="seats" required>
          <option value="1">1 seat</option>
          <option value="2">2 seats</option>
          <option value="3">3 seats</option>
          <option value="4">4 seats</option>
        </select>
        <span style="font-size: var(--font-size-caption); color: #64748b; margin-top: 4px;">Maximum 4 seats per booking</span>
      </div>
      
      <div class="form-total">
        <span>Total</span>
        <strong>${formatPrice(event.price)}</strong>
      </div>

      <button type="submit" class="btn-primary">Book seat</button>
      <p id="form-message" style="margin-top: 10px; font-weight: bold; text-align: center;"></p>
      <p style="text-align: center; font-size: var(--font-size-caption); color: #64748b; margin-top: 10px;">
        Pay at the venue. You can cancel from My bookings.
      </p>
    `;

    // Handle Form Submission
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); 

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const seats = parseInt(document.getElementById('seats').value);
      const message = document.getElementById('form-message');

      const bookingData = {
        eventId: event.id,
        name: name,
        email: email,
        seats: seats,
        total: event.price * seats
      };

      try {
        message.textContent = 'Booking...';
        message.style.color = 'var(--ink-600)';
        
        await createBooking(bookingData);
        
        // --- SHOW SUCCESS PAGE ---
        app.textContent = ''; 
        
        const successContainer = document.createElement('div');
        successContainer.style.textAlign = 'center';
        successContainer.style.marginTop = '60px';
        successContainer.style.fontFamily = 'var(--font-body)';

        const checkIcon = document.createElement('div');
        checkIcon.textContent = '✅';
        checkIcon.style.fontSize = '48px';
        checkIcon.style.marginBottom = '20px';

        const successTitle = document.createElement('h1');
        successTitle.textContent = "You're booked!";
        successTitle.style.fontFamily = 'var(--font-heading)';
        successTitle.style.fontSize = '32px';

        const successSubtext = document.createElement('p');
        successSubtext.textContent = `We sent the details to ${email}. Show your booking code at the door.`;
        successSubtext.style.color = '#64748b';
        successSubtext.style.marginBottom = '30px';

        const detailsBox = document.createElement('div');
        detailsBox.style.border = '1px solid #e2e8f0';
        detailsBox.style.borderRadius = 'var(--radius-md)';
        detailsBox.style.padding = '24px';
        detailsBox.style.textAlign = 'left';
        detailsBox.style.backgroundColor = 'var(--surface)';
        detailsBox.style.maxWidth = '500px';
        detailsBox.style.margin = '0 auto 30px auto';

        const createRow = (label, value) => {
          const row = document.createElement('div');
          row.style.display = 'flex';
          row.style.justifyContent = 'space-between';
          row.style.marginBottom = '10px';
          row.innerHTML = `<span style="color: #64748b;">${label}</span><strong>${value}</strong>`;
          return row;
        };

        const fakeCode = `EH-${Math.floor(1000 + Math.random() * 9000)}`;

        detailsBox.append(
          createRow('Booking code', fakeCode),
          createRow('Event', event.title),
          createRow('When', formatDate(event.date)),
          createRow('Where', `${event.venue}, ${event.city}`),
          createRow('Seats', seats),
          createRow('Total (pay at venue)', formatPrice(event.price * seats))
        );

        const btnContainer = document.createElement('div');
        btnContainer.style.display = 'flex';
        btnContainer.style.gap = '10px';
        btnContainer.style.justifyContent = 'center';

        const viewBookingsBtn = document.createElement('button');
        viewBookingsBtn.textContent = 'View my bookings';
        viewBookingsBtn.classList.add('btn-primary');
        viewBookingsBtn.style.width = 'auto';

        const browseBtn = document.createElement('button');
        browseBtn.textContent = 'Browse more events';
        browseBtn.classList.add('btn-outline');
        browseBtn.style.width = 'auto';
        browseBtn.addEventListener('click', () => {
          window.location.href = '/'; 
        });

        btnContainer.append(viewBookingsBtn, browseBtn);
        successContainer.append(checkIcon, successTitle, successSubtext, detailsBox, btnContainer);
        app.append(successContainer);

      } catch (error) {
        message.textContent = 'Error making booking. Please try again.';
        message.style.color = 'var(--error-700)';
      }
    });

    bookingCol.append(price, seatsInfo, form);
    layout.append(mainInfo, bookingCol);
    app.append(layout);

  } catch (error) {
    app.textContent = 'Error loading event details.';
  }
}

loadDetail();