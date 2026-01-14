/*
currency types
location details
user input
activity
day planner
tripitinerary
RegenerationOptions
*/

/**
 * Supported currency codes for budget estimation.
 */
export type CurrencyCode = 'INR' | 'USD' | 'JPY' | 'MYR';

/**
 * Represents a geographic location with city and country.
 */
export interface Location {
    city: string;
    country: string;
}

/**
 * User inputs required to generate a trip itinerary.
 */
export interface TripCreationInput {
    destination: Location;

    startDate: string; // ISO date string
    endDate: string; // ISO date string

    numberOfPeople: number;
    budget: string; // user-provided budget range (e.g. "50-100")
    currency: CurrencyCode;

    // Additional optional fields used in the form
    pace?: string;
    activities?: string[];
}

/**
 * Categories for itinerary activities.
 */
export type ActivityCategory =
    | 'food'
    | 'sightseeing'
    | 'travel'
    | 'experience'
    | 'free-time';

/**
 * A single activity within a daily plan.
 */
export interface Activity {
    id: string; // UUID
    title: string;
    description?: string;
    category?: ActivityCategory;
    estimatedCost?: number; // per activity, per person
}

/**
 * A detailed plan for a single day of the trip.
 */
export interface DayPlan {
    dayNumber: number;
    summary?: string;
    activities: Activity[];
    dailyBudgetEstimate?: number; // per day, total (all people)
}

/**
 * The complete AI-generated itinerary.
 */
export interface TripItinerary {
    id: string; // UUID

    destination: Location;

    startDate: string; // ISO date string
    endDate: string; // ISO date string
    numberOfDays: number;

    currency: CurrencyCode;
    totalBudget?: number; // AI-allocated total budget

    numberOfPeople: number;

    days: DayPlan[];

    createdAt: string;
    updatedAt: string;

}

/**
 * Composite type used in the frontend representing a full trip state.
 */
export interface Trip {
    id: string;
    userId?: string;
    input: TripCreationInput;
    itinerary?: TripItinerary;
    createdAt: string;
}

/**
 * Options for regenerating a specific day of the itinerary.
 */
export interface RegenerationOptions {
    itineraryId: string;
    dayNumber: number;
    reason?: string;
}