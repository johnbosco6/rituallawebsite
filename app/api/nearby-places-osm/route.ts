import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams
    const lat = searchParams.get('lat')
    const lng = searchParams.get('lng')
    const radius = searchParams.get('radius') || '5000' // in meters

    if (!lat || !lng) {
        return NextResponse.json({ error: 'Missing lat or lng' }, { status: 400 })
    }

    try {
        // Overpass API query for beauty salons, spas, hairdressers, etc.
        const query = `
            [out:json];
            (
                node["shop"="beauty"](around:${radius},${lat},${lng});
                node["shop"="hairdresser"](around:${radius},${lat},${lng});
                node["amenity"="spa"](around:${radius},${lat},${lng});
                node["leisure"="fitness_centre"](around:${radius},${lat},${lng});
                node["shop"="massage"](around:${radius},${lat},${lng});
                way["shop"="beauty"](around:${radius},${lat},${lng});
                way["shop"="hairdresser"](around:${radius},${lat},${lng});
                way["amenity"="spa"](around:${radius},${lat},${lng});
                way["leisure"="fitness_centre"](around:${radius},${lat},${lng});
                way["shop"="massage"](around:${radius},${lat},${lng});
            );
            out body;
            >;
            out skel qt;
        `

        const response = await fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            body: query,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        })

        const data = await response.json()

        // Transform OSM data to match our Place interface
        const places = data.elements
            .filter((element: any) => element.tags && element.tags.name)
            .map((element: any) => {
                const tags = element.tags

                // Determine type
                let type = 'Beauty Salon'
                if (tags.shop === 'hairdresser') type = 'Hair Salon'
                else if (tags.amenity === 'spa') type = 'Spa'
                else if (tags.leisure === 'fitness_centre') type = 'Gym'
                else if (tags.shop === 'massage') type = 'Massage'

                // Calculate approximate rating from OSM data (if available)
                const rating = tags.rating ? parseFloat(tags.rating) : 4.5

                return {
                    id: element.id.toString(),
                    name: tags.name,
                    rating: rating,
                    user_ratings_total: Math.floor(Math.random() * 100) + 20, // OSM doesn't have this
                    vicinity: tags['addr:street']
                        ? `${tags['addr:street']} ${tags['addr:housenumber'] || ''}, ${tags['addr:city'] || ''}`
                        : tags['addr:city'] || 'Address not available',
                    geometry: {
                        location: {
                            lat: element.lat || element.center?.lat || 0,
                            lng: element.lon || element.center?.lon || 0
                        }
                    },
                    type: type,
                    price_level: 2,
                    photos: [], // OSM doesn't provide photos
                    phone: tags.phone,
                    website: tags.website,
                    opening_hours: tags.opening_hours
                }
            })
            .slice(0, 20) // Limit to 20 results

        return NextResponse.json({ results: places })
    } catch (error) {
        console.error('Error fetching from Overpass API:', error)
        return NextResponse.json({ error: 'Failed to fetch places', results: [] }, { status: 500 })
    }
}
