import { NextRequest, NextResponse } from 'next/server'

// Mock data for testing
const MOCK_POLAND = [
    { id: 'pl1', name: "Studio Urody Ewa", rating: 4.8, user_ratings_total: 124, vicinity: "Marszałkowska 12, Warszawa", type: "Beauty Salon", price_level: 2, geometry: { location: { lat: 52.2297, lng: 21.0122 } } },
    { id: 'pl2', name: "Barber Shop Gdansk", rating: 4.9, user_ratings_total: 89, vicinity: "Długa 5, Gdańsk", type: "Barber", price_level: 2, geometry: { location: { lat: 54.3520, lng: 18.6466 } } },
    { id: 'pl3', name: "Krakow Spa & Wellness", rating: 4.7, user_ratings_total: 210, vicinity: "Floriańska 15, Kraków", type: "Spa", price_level: 3, geometry: { location: { lat: 50.0647, lng: 19.9450 } } },
    { id: 'pl4', name: "Instytut Piękna", rating: 5.0, user_ratings_total: 56, vicinity: "Piotrkowska 88, Łódź", type: "Beauty Salon", price_level: 2, geometry: { location: { lat: 51.7592, lng: 19.4560 } } },
];

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams
    const lat = searchParams.get('lat')
    const lng = searchParams.get('lng')
    const radius = searchParams.get('radius') || '5000'

    if (!lat || !lng) {
        return NextResponse.json({ error: 'Missing lat or lng' }, { status: 400 })
    }

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY

    // If no API key, return mock data for testing
    if (!apiKey) {
        console.log('No API key configured, returning mock data')
        return NextResponse.json({ results: MOCK_POLAND })
    }

    try {
        const types = 'beauty_salon|hair_care|spa|gym'
        const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&type=${types}&key=${apiKey}`

        const response = await fetch(url)
        const data = await response.json()

        if (data.status === 'OK') {
            return NextResponse.json({ results: data.results })
        } else {
            // Fallback to mock data if API fails
            console.log('Google API failed, returning mock data')
            return NextResponse.json({ results: MOCK_POLAND })
        }
    } catch (error) {
        console.error('Error fetching places:', error)
        // Return mock data on error
        return NextResponse.json({ results: MOCK_POLAND })
    }
}
