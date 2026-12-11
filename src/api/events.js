
// The base URL of  json-server
const API_URL = 'http://localhost:3000';

/*Fetches all events from the API.*/
export async function getEvents() {
  try {
    const response = await fetch(`${API_URL}/events`);

    // CRITICAL: fetch only rejects on network failure.
    // A 404 or 500 does NOT throw, so we must check response.ok manually.
    if (!response.ok) {
      throw new Error(`Failed to fetch events: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error in getEvents:', error);
    throw error; // Re-throw so the UI can catch it and show the error state
  }
}

/**
 * Fetches a single event by its ID.
 * @param {string} id - The event ID (e.g., "evt-001")
 */
export async function getEvent(id) {
  try {
    const response = await fetch(`${API_URL}/events/${id}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch event ${id}: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error in getEvent(${id}):`, error);
    throw error;
  }
}

/**
 * Creates a new booking by sending a POST request.
 * @param {Object} bookingData - The data from the booking form
 */
export async function createBooking(bookingData) {
  try {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create booking: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error in createBooking:', error);
    throw error;
  }
}