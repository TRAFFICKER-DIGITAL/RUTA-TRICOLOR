
export enum Tab {
  EXPLORE = 'explore',
  COMMUNITY = 'community',
  CHAT = 'chat',
  PROFILE = 'profile',
  WELCOME = 'welcome'
}

export interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  category: string;
  coords: { lat: number; lng: number };
}

export interface Alert {
  id: string;
  type: 'traffic' | 'weather' | 'services' | 'urgent';
  title: string;
  time: string;
  author: string;
  likes: number;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isGrounding?: boolean;
  groundingUrls?: { title: string; uri: string }[];
}
