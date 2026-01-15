type Trip = {
  id: string;
  status: 'generating' | 'ready';
  input: any;
  itinerary?: any;
};

const trips = new Map<string, Trip>();

export function createTrip(input: any) {
  const id = crypto.randomUUID();
  console.log('CREATING TRIP', id);

  trips.set(id, {
    id,
    status: 'generating',
    input
  });

  return id;
}

export function getTrip(id: string) {
  console.log('GETTING TRIP', id, trips.has(id));
  return trips.get(id);
}

export function updateTrip(id: string, data: Partial<Trip>) {
  const trip = trips.get(id);
  if (!trip) return;
  trips.set(id, { ...trip, ...data });
}

export function getAllTrips() {
  return Array.from(trips.values());
}
