interface FormData {
  name: string;
  birthDate: string;
  birthTime: string;
  birthCity: string;
}

/**
 * Calls the backend API to get an astrology reading
 * The Gemini API key is stored securely on the backend, never exposed to the client
 *
 * @param formData - User's birth information
 * @param lifePathNumber - Calculated life path number
 * @returns Promise with reading text and simulation mode flag
 */
export async function getAstrologyReading(
  formData: FormData,
  lifePathNumber: number
): Promise<{ reading: string; isSimulation: boolean }> {
  try {
    // Get API endpoint from environment, default to /api for Vercel
    const apiEndpoint = import.meta.env.VITE_API_ENDPOINT || '/api';

    const response = await fetch(`${apiEndpoint}/gemini`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        formData,
        lifePathNumber,
      }),
    });

    if (!response.ok) {
      console.error(`API error: ${response.status}`);
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json();

    return {
      reading: data.reading,
      isSimulation: data.isSimulation ?? false,
    };
  } catch (error) {
    console.error('Failed to fetch reading from API:', error);
    throw error;
  }
}
