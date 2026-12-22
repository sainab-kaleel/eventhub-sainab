import { createContext } from 'react';

export interface FavouritesContextValue {
  favourites: string[];
  toggleFavourite: (id: string) => void;
  isFavourite: (id: string) => boolean;
  count: number;
}

export const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined);