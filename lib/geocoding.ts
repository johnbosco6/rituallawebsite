
export interface Coordinates {
    lat: number;
    lng: number;
}

export interface LocationData {
    coords: Coordinates;
    city?: string;
    country?: string;
    address?: string;
    formattedAddress?: string;
}

const NOMINATIM_BASE_URL = "https://nominatim.openstreetmap.org/reverse";

export async function reverseGeocode(lat: number, lng: number, googleApiKey?: string): Promise<LocationData> {
    // 1. Try Google Maps API if key is available
    if (googleApiKey) {
        try {
            const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${googleApiKey}`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.results && data.results.length > 0) {
                const result = data.results[0];
                const addressComponents = result.address_components;

                let city = '';
                let country = '';

                for (const component of addressComponents) {
                    if (component.types.includes('locality')) {
                        city = component.long_name;
                    }
                    if (component.types.includes('country')) {
                        country = component.long_name;
                    }
                }

                return {
                    coords: { lat, lng },
                    city,
                    country,
                    formattedAddress: result.formatted_address,
                    address: result.formatted_address
                };
            }
        } catch (error) {
            console.error("Google Geocoding failed, falling back to OSM:", error);
        }
    }

    // 2. Fallback to OpenStreetMap (Nominatim) - Free, no key required
    try {
        const url = `${NOMINATIM_BASE_URL}?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`;
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'RituallaApp/1.0' // Required by Nominatim
            }
        });
        const data = await response.json();

        if (data && data.address) {
            const city = data.address.city || data.address.town || data.address.village || data.address.county || "";
            const country = data.address.country || "";

            return {
                coords: { lat, lng },
                city,
                country,
                formattedAddress: data.display_name,
                address: `${city}, ${country}`
            };
        }
    } catch (error) {
        console.error("OSM Geocoding failed:", error);
    }

    // 3. Absolute fallback
    return {
        coords: { lat, lng },
        address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`
    };
}
