export type TravelMode = 'walking' | 'bike' | 'transit' | 'car';
export type Budget = 'free' | 'budget' | 'moderate' | 'splurge';
export type StopType = 'landmark' | 'food' | 'hidden_gem' | 'museum' | 'park' | 'cafe' | 'viewpoint' | 'market' | 'bar';

export interface TripConfig {
  location: string;
  coordinates: [number, number];
  duration: number;
  travelMode: TravelMode;
  interests: string[];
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

export type RootStackParamList = {
  Landing: undefined;
  Plan: undefined;
  Generating: { config: TripConfig };
  Route: { route: GeneratedRoute };
};
