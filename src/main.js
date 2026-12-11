
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { createEventCard } from './ui/render.js';
import { getEvents } from './api/events.js';

const app = document.querySelector('#app');

// ---Show Loading State ---
function showLoading() {
  app.textContent = ''; // Clear the page
  const loader = document.createElement('p');
  loader.textContent = 'Loading events...';
  loader.style.textAlign = 'center';
  loader.style.padding = '40px';
  loader.style.fontFamily = 'var(--font-body)';
  app.append(loader);
}

// ---Show Error State ---
function showError(message) {
  app.textContent = ''; // Clear the page
  const errorBox = document.createElement('div');
  errorBox.style.textAlign = 'center';
  errorBox.style.padding = '40px';
  errorBox.style.color = 'var(--error-700)';

  const errorText = document.createElement('p');
  errorText.textContent = message;

  const retryBtn = document.createElement('button');
  retryBtn.textContent = 'Try Again';
  retryBtn.classList.add('btn-primary');
  retryBtn.style.width = 'auto';
  retryBtn.style.marginTop = '16px';
  
  // When clicked, reload the data
  retryBtn.addEventListener('click', () => {
    loadData();
  });

  errorBox.append(errorText, retryBtn);
  app.append(errorBox);
}

// ---Render the Data ---
function renderEvents(events) {
  app.textContent = ''; // Clear the loading state

  // Empty state
  if (events.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.textContent = 'No events found.';
    emptyMsg.style.textAlign = 'center';
    emptyMsg.style.padding = '40px';
    app.append(emptyMsg);
    return;
  }

  // Success state
  events.forEach(event => {
    const card = createEventCard(event);
    app.append(card);
  });
}

// ---The Main Fetch Function ---
async function loadData() {
  showLoading(); // Show loading first
  try {
    const events = await getEvents(); // Fetch from API
    renderEvents(events); // Render the success state
  } catch (error) {
    // If the API fails, show the error state
    showError('Could not load events. Is the API server running?');
  }
}

// Start the app
loadData();