import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { createEventCard } from './ui/render.js';
import { getEvents } from './api/events.js';
import { showLoading, showError, showEmpty } from './ui/states.js';

const app = document.querySelector('#app');

function renderEvents(events) {
  app.textContent = ''; 

  if (events.length === 0) {
    showEmpty(app);
    return;
  }

  events.forEach(event => {
    const card = createEventCard(event);
    app.append(card);
  });
}

async function loadData() {
  showLoading(app); 
  try {
    const events = await getEvents(); 
    renderEvents(events); 
  } catch (error) {
    showError(app, 'Could not load events. Is the API server running?', loadData);
  }
}

loadData();