
export const mockEvents = [
  { id: 1, title: "React Colombo Meetup", category: "Tech", city: "Colombo", date: "2026-12-12" },
  { id: 2, title: "Galle Fort Photo Walk", category: "Workshop", city: "Galle", date: "2026-12-13" },
  { id: 3, title: "Kandy Drummers Live", category: "Music", city: "Kandy", date: "2026-12-13" },
  { id: 4, title: "Jaffna Food Festival", category: "Food", city: "Jaffna", date: "2026-12-21" },
  { id: 5, title: "Startup Pitch Night", category: "Business", city: "Colombo", date: "2026-12-16" }
];

// 1. Search by Title
export function searchByTitle(events, searchTerm) {
  if (!searchTerm) return events;
  const lowerSearch = searchTerm.toLowerCase();
  return events.filter(event => event.title.toLowerCase().includes(lowerSearch));
}

// 2. Filter by Category
export function filterByCategory(events, category) {
  if (!category || category === "All") return events;
  return events.filter(event => event.category === category);
}

// 3. Filter by City
export function filterByCity(events, city) {
  if (!city || city === "All") return events;
  return events.filter(event => event.city === city);
}

// 4. Filter by Date Range
export function filterByDateRange(events, startDate, endDate) {
  if (!startDate && !endDate) return events;
  
  return events.filter(event => {
    const eventDate = new Date(event.date);
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;

    if (start && eventDate < start) return false;
    if (end && eventDate > end) return false;
    return true;
  });
}

// 5. Combine all filters (The core of W2-04)
export function filterEvents(events, filters) {
  let result = events;

  if (filters.search) {
    result = searchByTitle(result, filters.search);
  }
  if (filters.category) {
    result = filterByCategory(result, filters.category);
  }
  if (filters.city) {
    result = filterByCity(result, filters.city);
  }
  if (filters.startDate || filters.endDate) {
    result = filterByDateRange(result, filters.startDate, filters.endDate);
  }

  return result;
}