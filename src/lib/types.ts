export type TravelMode = 'walking' | 'bike' | 'transit' | 'car';
export type Budget = 'free' | 'budget' | 'moderate' | 'splurge';
export type StopType = 'landmark' | 'food' | 'hidden_gem' | 'museum' | 'park' | 'cafe' | 'viewpoint' | 'market' | 'bar';

export const INTERESTS = [
  { id: 'history', label: 'History', emoji: '🏛️' },
  { id: 'food', label: 'Food', emoji: '🍜' },
  { id: 'architecture', label: 'Architecture', emoji: '🏗️' },
  { id: 'nightlife', label: 'Nightlife', emoji: '🍸' },
  { id: 'photography', label: 'Photography', emoji: '📸' },
  { id: 'hidden_gems', label: 'Hidden Gems', emoji: '💎' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
  { id: 'nature', label: 'Nature', emoji: '🌿' },
  { id: 'museums', label: 'Museums', emoji: '🖼️' },
  { id: 'cafes', label: 'Cafés', emoji: '☕' },
  { id: 'art', label: 'Street Art', emoji: '🎨' },
  { id: 'local', label: 'Local Life', emoji: '🏘️' },
] as const;

export type Interest = (typeof INTERESTS)[number]['id'];

export interface TripConfig {
  location: string;
  coordinates: [number, number];
  duration: number;
  travelMode: TravelMode;
  interests: Interest[];
  budget: Budget;
  includeFoodStops: boolean;
  returnHome: boolean;
}

export interface Stop {
  id: string;
  name: string;
  type: StopType;
  description: string;
  aiReason: string;
  duration: number;
  travelFromPrevious: number;
  travelInstructions: string;
  coordinates: [number, number];
  image: string;
  rating: number;
  tags: string[];
  address: string;
  isFood: boolean;
  isHidden: boolean;
}

export interface GeneratedRoute {
  id: string;
  city: string;
  totalDuration: number;
  totalDistance: string;
  stops: Stop[];
  summary: string;
  mood: string;
  generatedAt: string;
  config: TripConfig;
}
