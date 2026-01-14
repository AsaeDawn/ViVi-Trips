
import type { TripCreationInput } from '$lib/types';

/**
 * Constructs a structured prompt for the AI to generate a travel itinerary.
 * @param input - The user's trip preferences and constraints.
 * @returns A string prompt tailored for the AI model.
 */
export function buildItineraryPrompt(input: TripCreationInput): string {
  return `
You are a professional travel planner creating realistic itineraries.

Trip Details:
- Destination: ${input.destination.city || input.destination}, ${input.destination.country || ''}
- Dates: ${input.startDate} to ${input.endDate}
- Daily Budget: ${input.budget} ${input.currency}
- Pace: ${input.pace || 'Moderate'}
- Travelers: ${input.numberOfPeople || 1}
- Interests: ${input.activities ? input.activities.join(', ') : 'General sightseeing'}

Constraints:
1. Stay within the daily budget of ${input.budget} ${input.currency} per person.
2. Return a detailed day-by-day itinerary.
3. Balance activities based on the user's pace.
4. Provide estimated costs for each activity.

Response Format:
You MUST return strict JSON only. Do not add any markdown formatting or explanations outside the JSON.
The JSON must match this structure:

{
  "destination": { "city": "...", "country": "..." },
  "currency": "${input.currency}",
  "totalBudget": 0,
  "days": [
    {
      "dayNumber": 1,
      "summary": "Brief summary of the day",
      "dailyBudget": 0,
      "activities": [
        {
          "title": "Activity Name",
          "category": "food|sightseeing|travel|experience|shopping",
          "estimatedCost": 0
        }
      ]
    }
  ]
}
`;
}
