import type { GeneratedRoute, Stop, TripConfig } from './types';

const BERLIN_STOPS: Stop[] = [
  {
    id: 'b1',
    name: 'Brandenburg Gate',
    type: 'landmark',
    description: 'The iconic neoclassical gate that once divided East and West Berlin. At dawn, it feels almost private.',
    aiReason: 'Perfect anchor for a history route — sets the emotional tone of the whole journey.',
    duration: 20,
    travelFromPrevious: 0,
    travelInstructions: 'Starting point',
    coordinates: [52.5163, 13.3777],
    image: 'https://images.unsplash.com/photo-1587477481576-c06b012e16d4?w=600&q=80',
    rating: 4.8,
    tags: ['history', 'landmark', 'iconic'],
    address: 'Pariser Platz, 10117 Berlin',
    isFood: false,
    isHidden: false,
  },
  {
    id: 'b2',
    name: 'Reichstag Building',
    type: 'landmark',
    description: 'Walk the exterior and see Norman Foster\'s iconic glass dome glinting in the sky. A symbol of reunification.',
    aiReason: 'Just 8 minutes walk — architectural marvel and photo opportunity with perfect sightlines.',
    duration: 15,
    travelFromPrevious: 8,
    travelInstructions: 'Walk north through Tiergarten gardens',
    coordinates: [52.5186, 13.3762],
    image: 'https://images.unsplash.com/photo-1559564484-a8bb1e47b26a?w=600&q=80',
    rating: 4.7,
    tags: ['architecture', 'history', 'politics'],
    address: 'Platz der Republik 1, 11011 Berlin',
    isFood: false,
    isHidden: false,
  },
  {
    id: 'b3',
    name: 'Dorotheenstädtischer Cemetery',
    type: 'hidden_gem',
    description: 'Berlin\'s most poetic secret — a peaceful cemetery where Brecht, Hegel and Fichte are buried. Moss-covered stones.',
    aiReason: 'AI-curated hidden gem. Most tourists miss this. Locals come here to read and reflect.',
    duration: 20,
    travelFromPrevious: 12,
    travelInstructions: 'Walk east along Unter den Linden',
    coordinates: [52.5246, 13.3885],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    rating: 4.6,
    tags: ['hidden_gem', 'history', 'local'],
    address: 'Chausseestr. 126, 10115 Berlin',
    isFood: false,
    isHidden: true,
  },
  {
    id: 'b4',
    name: 'Bonanza Coffee Roasters',
    type: 'cafe',
    description: 'Berlin\'s finest specialty coffee. Minimal Scandinavian design, natural light, and beans sourced directly from farms.',
    aiReason: 'Mid-route energy refuel. Selected for ambiance over chains — this is where Berlin creatives work.',
    duration: 25,
    travelFromPrevious: 10,
    travelInstructions: 'Short walk through Mitte',
    coordinates: [52.5270, 13.4033],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    rating: 4.7,
    tags: ['cafe', 'coffee', 'local'],
    address: 'Oderberger Str. 35, 10435 Berlin',
    isFood: true,
    isHidden: false,
  },
  {
    id: 'b5',
    name: 'Museum Island Riverside',
    type: 'viewpoint',
    description: 'Walk the Spree riverside path along Museum Island. The cathedral dome, colonnades and water create a dreamlike panorama.',
    aiReason: 'Best views of the UNESCO World Heritage ensemble without going inside any museum. Time-efficient.',
    duration: 25,
    travelFromPrevious: 15,
    travelInstructions: 'Walk south along Karl-Liebknecht-Str',
    coordinates: [52.5196, 13.3988],
    image: 'https://images.unsplash.com/photo-1565360167163-9706b02a7c65?w=600&q=80',
    rating: 4.9,
    tags: ['viewpoint', 'architecture', 'photography'],
    address: 'Museumsinsel, 10178 Berlin',
    isFood: false,
    isHidden: false,
  },
  {
    id: 'b6',
    name: 'Hackescher Markt',
    type: 'market',
    description: 'A network of eight beautifully restored Art Nouveau courtyards housing boutiques, galleries and cafés.',
    aiReason: 'Perfect final stop — vibrant energy to end on, and easy S-Bahn return to anywhere in the city.',
    duration: 20,
    travelFromPrevious: 7,
    travelInstructions: 'Short walk east along the river',
    coordinates: [52.5228, 13.4018],
    image: 'https://images.unsplash.com/photo-1571568766765-ce8c5b9e21aa?w=600&q=80',
    rating: 4.5,
    tags: ['shopping', 'architecture', 'local'],
    address: 'Rosenthaler Str. 40/41, 10178 Berlin',
    isFood: false,
    isHidden: false,
  },
];

const PARIS_STOPS: Stop[] = [
  {
    id: 'p1',
    name: 'Palais Royal Gardens',
    type: 'hidden_gem',
    description: 'The secret garden that Parisians kept to themselves. Colonnaded arcades, ancient trees, and Daniel Buren\'s striped columns.',
    aiReason: 'Skip the Louvre queue — this adjacent garden is where the real Paris lives. Architecturally stunning.',
    duration: 20,
    travelFromPrevious: 0,
    travelInstructions: 'Starting point',
    coordinates: [48.8638, 2.3368],
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
    rating: 4.7,
    tags: ['hidden_gem', 'gardens', 'architecture'],
    address: 'Pl. du Palais Royal, 75001 Paris',
    isFood: false,
    isHidden: true,
  },
  {
    id: 'p2',
    name: 'Sainte-Chapelle',
    type: 'landmark',
    description: 'A Gothic masterpiece entirely encased in 15 stained-glass windows that bathe you in kaleidoscopic color.',
    aiReason: 'Shorter queue than Notre-Dame, more breathtaking interior. Best kept secret of Île de la Cité.',
    duration: 30,
    travelFromPrevious: 12,
    travelInstructions: 'Walk through Pont des Arts',
    coordinates: [48.8554, 2.3450],
    image: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=600&q=80',
    rating: 4.8,
    tags: ['history', 'architecture', 'art'],
    address: '8 Bd du Palais, 75001 Paris',
    isFood: false,
    isHidden: false,
  },
  {
    id: 'p3',
    name: 'Café de Flore',
    type: 'cafe',
    description: 'Where Sartre wrote Being and Nothingness. A café that has served Paris\'s intellectuals since 1887.',
    aiReason: 'Historic café on your walking path — mid-route break with genuine Parisian atmosphere.',
    duration: 25,
    travelFromPrevious: 18,
    travelInstructions: 'Walk across the Seine to Saint-Germain',
    coordinates: [48.8539, 2.3330],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80',
    rating: 4.5,
    tags: ['cafe', 'history', 'local'],
    address: '172 Bd Saint-Germain, 75006 Paris',
    isFood: true,
    isHidden: false,
  },
];

const NYC_STOPS: Stop[] = [
  {
    id: 'n1',
    name: 'The High Line',
    type: 'park',
    description: 'An elevated park built on a disused railway. Public art, city views, and a peaceful escape above Manhattan\'s chaos.',
    aiReason: 'Opens the route with movement — you\'re literally walking above the city. Sets an exploratory mood.',
    duration: 35,
    travelFromPrevious: 0,
    travelInstructions: 'Enter at Gansevoort Street',
    coordinates: [40.7480, -74.0048],
    image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&q=80',
    rating: 4.7,
    tags: ['nature', 'art', 'architecture'],
    address: 'New York, NY 10011',
    isFood: false,
    isHidden: false,
  },
  {
    id: 'n2',
    name: 'Chelsea Market',
    type: 'food',
    description: 'A converted biscuit factory turned food hall. 35 vendors, incredible diversity — ramen to lobster rolls.',
    aiReason: 'Right at the end of the High Line. Perfect food stop with extraordinary variety for any taste.',
    duration: 30,
    travelFromPrevious: 5,
    travelInstructions: 'Walk down from the High Line at 15th Street',
    coordinates: [40.7424, -74.0042],
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    rating: 4.6,
    tags: ['food', 'market', 'local'],
    address: '75 9th Ave, New York, NY 10011',
    isFood: true,
    isHidden: false,
  },
];

export function generateMockRoute(config: TripConfig): GeneratedRoute {
  const city = config.location.toLowerCase();
  let stops: Stop[] = [];
  let cityName = config.location;

  if (city.includes('berlin')) {
    stops = [...BERLIN_STOPS];
    cityName = 'Berlin';
  } else if (city.includes('paris')) {
    stops = [...PARIS_STOPS];
    cityName = 'Paris';
  } else if (city.includes('new york') || city.includes('nyc')) {
    stops = [...NYC_STOPS];
    cityName = 'New York';
  } else {
    stops = [...BERLIN_STOPS];
    cityName = config.location;
  }

  const maxMinutes = config.duration * 60;
  const filteredStops = filterAndTrimStops(stops, maxMinutes, config);

  const totalDuration = filteredStops.reduce(
    (sum, s) => sum + s.duration + s.travelFromPrevious,
    0
  );

  return {
    id: `route-${Date.now()}`,
    city: cityName,
    totalDuration,
    totalDistance: `${(totalDuration * 0.08).toFixed(1)} km`,
    stops: filteredStops,
    summary: buildSummary(config, cityName, filteredStops.length),
    mood: getMood(config.interests),
    generatedAt: new Date().toISOString(),
    config,
  };
}

function filterAndTrimStops(stops: Stop[], maxMinutes: number, config: TripConfig): Stop[] {
  let filtered = stops.filter((s) => {
    if (s.isFood && !config.includeFoodStops) return false;
    return true;
  });

  let total = 0;
  const result: Stop[] = [];
  for (const stop of filtered) {
    const cost = stop.duration + stop.travelFromPrevious;
    if (total + cost > maxMinutes * 0.95) break;
    result.push(stop);
    total += cost;
  }
  return result;
}

function getMood(interests: string[]): string {
  if (interests.includes('nightlife')) return 'Electric & Vibrant';
  if (interests.includes('history') && interests.includes('cafes')) return 'Contemplative & Rich';
  if (interests.includes('photography') || interests.includes('architecture')) return 'Visual & Immersive';
  if (interests.includes('nature')) return 'Calm & Restorative';
  if (interests.includes('hidden_gems')) return 'Curious & Exploratory';
  return 'Balanced & Satisfying';
}

function buildSummary(config: TripConfig, city: string, stops: number): string {
  const time = config.duration === 1 ? '1 hour' : `${config.duration} hours`;
  return `A ${time} ${config.travelMode} adventure through ${city}, curated for your interest in ${config.interests.slice(0, 2).join(' and ')}. ${stops} handpicked stops, zero wasted time.`;
}

export const LOADING_PHRASES = [
  'Finding the best spots…',
  'Avoiding tourist traps…',
  'Optimizing your route…',
  'Checking local favorites…',
  'Calculating walking times…',
  'Discovering hidden gems…',
  'Balancing your schedule…',
  'Crafting your adventure…',
];

export const SAMPLE_ROUTE: GeneratedRoute = generateMockRoute({
  location: 'Berlin',
  coordinates: [52.52, 13.405],
  duration: 4,
  travelMode: 'walking',
  interests: ['history', 'cafes', 'hidden_gems'],
  budget: 'moderate',
  includeFoodStops: true,
  returnHome: false,
});
