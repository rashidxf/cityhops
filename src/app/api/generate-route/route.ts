import { NextRequest, NextResponse } from 'next/server';
import { generateMockRoute } from '@/lib/mock-data';
import type { TripConfig } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const config: TripConfig = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (apiKey) {
      const route = await generateWithClaude(config, apiKey);
      return NextResponse.json(route);
    }

    // Fallback: rich mock generation
    await new Promise((r) => setTimeout(r, 1200));
    const route = generateMockRoute(config);
    return NextResponse.json(route);
  } catch (err) {
    console.error('[generate-route]', err);
    return NextResponse.json({ error: 'Route generation failed' }, { status: 500 });
  }
}

async function generateWithClaude(config: TripConfig, apiKey: string) {
  const Anthropic = (await import('@anthropic-ai/sdk')).default;
  const client = new Anthropic({ apiKey });

  const systemPrompt = `You are FlowRoute AI — an expert city adventure planner. You generate optimized, emotionally satisfying city routes based on the user's constraints.

Rules:
- Optimize for minimum travel waste and maximum experience quality
- Balance famous landmarks with hidden local gems
- Create emotionally satisfying pacing (build excitement, include rest, end memorably)
- Avoid impossible schedules (be realistic about travel times)
- Adapt specifically to the user's interests and budget
- Return valid JSON matching the GeneratedRoute schema exactly

Response format: pure JSON only, no markdown, no code fences.`;

  const userPrompt = `Generate a city route for:
- City: ${config.location}
- Duration: ${config.duration} hours
- Travel mode: ${config.travelMode}
- Interests: ${config.interests.join(', ')}
- Budget: ${config.budget}
- Include food stops: ${config.includeFoodStops}
- Return home: ${config.returnHome}

Return a route with 4-7 stops as JSON with this exact structure:
{
  "id": "route-xxx",
  "city": "string",
  "totalDuration": number (minutes),
  "totalDistance": "X.X km",
  "mood": "string describing the vibe",
  "summary": "1-2 sentence description",
  "generatedAt": "ISO date string",
  "stops": [{
    "id": "s1",
    "name": "Place name",
    "type": "landmark|food|hidden_gem|museum|park|cafe|viewpoint|market|bar",
    "description": "2-3 sentence evocative description",
    "aiReason": "Why AI selected this specific place",
    "duration": number (minutes to spend here),
    "travelFromPrevious": number (minutes travel from last stop, 0 for first),
    "travelInstructions": "Brief walking/transit instruction",
    "coordinates": [lat, lng],
    "image": "https://images.unsplash.com/photo-XXXXXXXX?w=600&q=80",
    "rating": number (4.0-5.0),
    "tags": ["tag1", "tag2"],
    "address": "Street address",
    "isFood": boolean,
    "isHidden": boolean
  }]
}`;

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  });

  const content = response.content[0].type === 'text' ? response.content[0].text : '{}';
  // Strip any accidental markdown fences
  const cleaned = content.replace(/^```(?:json)?\n?/m, '').replace(/\n?```$/m, '').trim();
  const parsed = JSON.parse(cleaned);
  return { ...parsed, config };
}
