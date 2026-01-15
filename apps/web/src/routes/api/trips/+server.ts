import { json } from '@sveltejs/kit';
import { createTrip, getAllTrips } from '$lib/server/tripsStore';

export async function GET() {
  const trips = getAllTrips();
  return json(trips);
}

export async function POST({ request }) {
  const input = await request.json();

  const tripId = createTrip(input);

  return json({ tripId });
}
