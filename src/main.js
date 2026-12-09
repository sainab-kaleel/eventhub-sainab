
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';

import { createEventCard } from './ui/render.js';
import { mockEvents } from './utils/filters.js'; 

const app = document.querySelector('#app');
app.textContent = ''; // Clear the Vite default content

// Loop through all the events and render each one
mockEvents.forEach(event => {
    const card = createEventCard(event);
    app.append(card);
});