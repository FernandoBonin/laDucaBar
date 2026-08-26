export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
  image: string;
  alt?: string;
  gridSpan?: string; // For layout variations if needed
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  alt?: string;
  badge?: string;
  available: boolean;
  portionSize?: string;
}

export interface LiveMusicEvent {
  day: string;
  time: string;
  artist: string;
  genre: string;
  isLiveNow?: boolean;
}

export interface VenueInfo {
  name: string;
  address: string;
  city: string;
  hours: string[];
  phone: string;
  instagram: string;
  facebook: string;
}
