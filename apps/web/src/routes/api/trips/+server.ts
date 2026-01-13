import { json } from '@sveltejs/kit';
import { createTrip } from '$lib/server/tripsStore';

export async function POST({ request }) {
  const input = await request.json();

  const tripId = createTrip(input);

  return json({ tripId });
}
