export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  heroUrl: string;
  year: number;
  duration: string;
  genre: string[];
  rating: string;
  isPrime: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export interface Category {
  id: string;
  title: string;
  items: Movie[];
}

export interface Channel {
  id: string;
  name: string;
  program: string;
  time: string;
  logo: string;
  color: string;
}

export type View = 'home' | 'store' | 'live' | 'categories' | 'mystuff';