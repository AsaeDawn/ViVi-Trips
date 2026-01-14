
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GOOGLE_API_KEY } from '$env/static/private';

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

/**
 * Generates a travel itinerary using Google's Generative AI.
 * @param prompt - The structured prompt containing trip details.
 * @returns A promise that resolves to the parsed JSON itinerary.
 * @throws Will throw an error if the AI response cannot be parsed as JSON.
 */
export async function generateItinerary(prompt: string) {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    try {
        // Extract JSON from potential markdown code blocks or preamble
        const firstBrace = text.indexOf('{');
        const lastBrace = text.lastIndexOf('}');

        if (firstBrace === -1 || lastBrace === -1) {
            throw new Error('No JSON object found in response');
        }

        const jsonString = text.substring(firstBrace, lastBrace + 1);
        return JSON.parse(jsonString);
    } catch (e) {
        console.error('Failed to parse AI response', text);
        throw new Error('AI returned invalid JSON: ' + (e as Error).message);
    }
}
