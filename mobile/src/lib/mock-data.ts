import type { GeneratedRoute, Stop, TripConfig } from './types';

const BERLIN_STOPS: Stop[] = [
  {
    id: 'b1',
    name: 'Brandenburg Gate',
    type: 'landmark',
    description: 'The iconic neoclassical gate that once divided East and West Berlin. At dawn it feels almost private.',
    aiReason: 'Perfect emotional anchor for a history route — sets the tone of the whole journey.',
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
    description: "Norman Foster's iconic glass dome glinting over Berlin. A symbol of reunification and transparency.",
    aiReason: 'Just 8 minutes walk — architectural marvel and perfect photo opportunity.',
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
    description: "Berlin's most poetic secret — a peaceful cemetery where Brecht, Hegel and Fichte are buried.",
    aiReason: "AI-curated hidden gem. Most tourists miss this. Locals come here to read and reflect.",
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
    description: "Berlin's finest specialty coffee. Minimal Scandinavian design and beans sourced directly from farms.",
    aiReason: 'Mid-route energy refuel. This is where Berlin creatives work.',
    duration: 25,
    travelFromPrevious: 10,
    travelInstructions: 'Short walk through Mitte',
    coordinates: [52.527, 13.4033],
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
    description: 'Walk the Spree riverside path along Museum Island. Cathedral dome, colonnades and water create a dreamlike panorama.',
    aiReason: 'Best views of the UNESCO ensemble without going inside any museum. Time-efficient.',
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
];

export function generateMockRoute(config: TripConfig): GeneratedRoute {
  const city = config.location.toLowerCase();
  let stops = [...BERLIN_STOPS];
  let cityName = config.location;

  if (city.includes('berlin')) cityName = 'Berlin';

  const maxMinutes = config.duration * 60;
  let total = 0;
  const filtered: Stop[] = [];

  for (const stop of stops) {
    if (stop.isFood && !config.includeFoodStops) continue;
    const cost = stop.duration + stop.travelFromPrevious;
    if (total + cost > maxMinutes * 0.95) break;
    filtered.push(stop);
    total += cost;
  }

  const totalDuration = filtered.reduce((s, st) => s + st.duration + st.travelFromPrevious, 0);

  return {
    id: `route-${Date.now()}`,
    city: cityName,
    totalDuration,
    totalDistance: `${(totalDuration * 0.08).toFixed(1)} km`,
    stops: filtered,
    summary: `A ${config.duration}h ${config.travelMode} adventure through ${cityName} — ${filtered.length} handpicked stops, zero wasted time.`,
    mood: 'Contemplative & Rich',
    generatedAt: new Date().toISOString(),
    config,
  };
}

export const LOADING_PHRASES = [
  'Finding the best spots…',
  'Avoiding tourist traps…',
  'Optimizing your route…',
  'Checking local favorites…',
  'Discovering hidden gems…',
  'Balancing your schedule…',
  'Crafting your adventure…',
];
