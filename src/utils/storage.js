
const FAVOURITES_KEY = 'eventhub_favourites';

/* Gets the array of favourite event IDs from localStorage.*/
export function getFavourites() {
  const stored = localStorage.getItem(FAVOURITES_KEY);
  // If there is nothing saved, return an empty array
  return stored ? JSON.parse(stored) : [];
}

/*Adds an event ID to favourites.*/
export function addFavourite(id) {
  const favourites = getFavourites();
  if (!favourites.includes(id)) {
    favourites.push(id);
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
  }
}

/* Removes an event ID from favourites*/
export function removeFavourite(id) {
  const favourites = getFavourites();
  const updated = favourites.filter(favId => favId !== id);
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(updated));
}

/* Checks if an event is already a favourite.*/
export function isFavourite(id) {
  const favourites = getFavourites();
  return favourites.includes(id);
}