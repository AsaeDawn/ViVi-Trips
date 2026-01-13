import { json } from '@sveltejs/kit';
import { getTrip } from '$lib/server/tripsStore';

export function GET({ params }) {
  const trip = getTrip(params.id);

  if (!trip) {
    return json({ error: 'Trip not found' }, { status: 404 });
  }

  return json(trip);
}
