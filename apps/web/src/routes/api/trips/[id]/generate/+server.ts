
import { json } from '@sveltejs/kit';
import { getTrip, updateTrip } from '$lib/server/tripsStore';
import { buildItineraryPrompt } from '$lib/ai/buildItineraryPrompt';
import { generateItinerary } from '$lib/server/ai';

export async function POST({ params }: any) {
  const trip = getTrip(params.id);
  if (!trip) {
    return json({ error: 'Trip not found' }, { status: 404 });
  }

  try {
    const prompt = buildItineraryPrompt(trip.input);
    const itinerary = await generateItinerary(prompt);

    updateTrip(params.id, {
      status: 'ready',
      itinerary
    });

    return json({ ok: true });
  } catch (error) {
    console.error('Generation failed', error);
    return json({ error: `Failed to generate itinerary: ${(error as Error).message}` }, { status: 500 });
  }
}
