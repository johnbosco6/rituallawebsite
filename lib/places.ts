
export interface Place {
    id: string;
    name: string;
    rating: number;
    user_ratings_total: number;
    vicinity: string;
    photos?: { photo_reference: string }[];
    geometry: {
        location: {
            lat: number;
            lng: number;
        }
    };
    type: string;
    price_level?: number;
}

// Mock data for specific regions
const MOCK_POLAND: Place[] = [
    { id: 'pl1', name: "Studio Urody Ewa", rating: 4.8, user_ratings_total: 124, vicinity: "Marszałkowska 12, Warszawa", type: "Beauty Salon", price_level: 2, geometry: { location: { lat: 52.2297, lng: 21.0122 } } },
    { id: 'pl2', name: "Barber Shop Gdansk", rating: 4.9, user_ratings_total: 89, vicinity: "Długa 5, Gdańsk", type: "Barber", price_level: 2, geometry: { location: { lat: 54.3520, lng: 18.6466 } } },
    { id: 'pl3', name: "Krakow Spa & Wellness", rating: 4.7, user_ratings_total: 210, vicinity: "Floriańska 15, Kraków", type: "Spa", price_level: 3, geometry: { location: { lat: 50.0647, lng: 19.9450 } } },
    { id: 'pl4', name: "Instytut Piękna", rating: 5.0, user_ratings_total: 56, vicinity: "Piotrkowska 88, Łódź", type: "Beauty Salon", price_level: 2, geometry: { location: { lat: 51.7592, lng: 19.4560 } } },
];

const MOCK_FRANCE: Place[] = [
    { id: 'fr1', name: "Le Salon Paris", rating: 4.9, user_ratings_total: 342, vicinity: "12 Rue de Rivoli, Paris", type: "Hair Salon", price_level: 3, geometry: { location: { lat: 48.8566, lng: 2.3522 } } },
    { id: 'fr2', name: "Beauty Lyon", rating: 4.7, user_ratings_total: 156, vicinity: "5 Place Bellecour, Lyon", type: "Beauty Salon", price_level: 2, geometry: { location: { lat: 45.7640, lng: 4.8357 } } },
    { id: 'fr3', name: "Spa de Provence", rating: 4.8, user_ratings_total: 98, vicinity: "Aix-en-Provence", type: "Spa", price_level: 4, geometry: { location: { lat: 43.5297, lng: 5.4474 } } },
    { id: 'fr4', name: "Coiffure Nice", rating: 4.6, user_ratings_total: 112, vicinity: "Promenade des Anglais, Nice", type: "Hair Salon", price_level: 2, geometry: { location: { lat: 43.7102, lng: 7.2620 } } },
];

const MOCK_USA: Place[] = [
    { id: 'us1', name: "NYC Cuts", rating: 4.8, user_ratings_total: 521, vicinity: "5th Ave, New York", type: "Barber", price_level: 3, geometry: { location: { lat: 40.7128, lng: -74.0060 } } },
    { id: 'us2', name: "LA Glow", rating: 4.9, user_ratings_total: 432, vicinity: "Sunset Blvd, Los Angeles", type: "Tanning Salon", price_level: 2, geometry: { location: { lat: 34.0522, lng: -118.2437 } } },
    { id: 'us3', name: "Chicago Style", rating: 4.7, user_ratings_total: 231, vicinity: "Michigan Ave, Chicago", type: "Hair Salon", price_level: 2, geometry: { location: { lat: 41.8781, lng: -87.6298 } } },
    { id: 'us4', name: "Miami Beach Spa", rating: 4.8, user_ratings_total: 312, vicinity: "Ocean Dr, Miami", type: "Spa", price_level: 4, geometry: { location: { lat: 25.7617, lng: -80.1918 } } },
];

export async function searchNearbyPlaces(lat: number, lng: number, apiKey?: string): Promise<Place[]> {
    // If API key is provided, try to fetch real data
    if (apiKey) {
        try {
            // Note: This requires a proxy or server-side call in production to avoid CORS and exposing keys
            // For this demo, we assume a direct call is what the user asked for structure-wise
            const radius = 5000; // 5km
            const type = 'beauty_salon|hair_care|spa';
            const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&type=${type}&key=${apiKey}`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.results && data.results.length > 0) {
                return data.results as Place[];
            }
        } catch (error) {
            console.error("Error fetching from Google Places API:", error);
            // Fallback to mocks on error
        }
    }

    // Smart Mock Fallback based on coordinates
    // Poland: Lat 49-55, Lng 14-24
    if (lat >= 49 && lat <= 55 && lng >= 14 && lng <= 24) return MOCK_POLAND;

    // France: Lat 41-51, Lng -5-10
    if (lat >= 41 && lat <= 51 && lng >= -5 && lng <= 10) return MOCK_FRANCE;

    // USA: Lat 24-50, Lng -125--65
    if (lat >= 24 && lat <= 50 && lng >= -125 && lng <= -65) return MOCK_USA;

    // Default mix
    return [...MOCK_POLAND.slice(0, 2), ...MOCK_FRANCE.slice(0, 2), ...MOCK_USA.slice(0, 1)];
}
