import { API_BASE_URL } from './config';
import { generateMockRoute } from './mock-data';
import type { TripConfig, GeneratedRoute } from './types';

export async function generateRoute(config: TripConfig): Promise<GeneratedRoute> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/generate-route`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[FlowRoute] API unavailable, using mock data:', err);
    await new Promise((r) => setTimeout(r, 1500));
    return generateMockRoute(config);
  }
}
