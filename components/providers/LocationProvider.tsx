"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { reverseGeocode, LocationData } from '@/lib/geocoding';

interface LocationContextType {
    location: LocationData | null;
    loading: boolean;
    error: string | null;
    detectLocation: () => Promise<void>;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

const GOOGLE_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || "";

export function LocationProvider({ children }: { children: ReactNode }) {
    const [location, setLocation] = useState<LocationData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const detectLocation = async () => {
        setLoading(true);
        setError(null);

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            setLoading(false);
            return;
        }

        return new Promise<void>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;

                    try {
                        const locationData = await reverseGeocode(latitude, longitude, GOOGLE_API_KEY);
                        setLocation(locationData);
                        resolve();
                    } catch (err) {
                        console.error("Geocoding error:", err);
                        // Even if geocoding fails, we have coords
                        setLocation({
                            coords: { lat: latitude, lng: longitude },
                            address: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                        });
                        resolve();
                    } finally {
                        setLoading(false);
                    }
                },
                (err) => {
                    console.error("Geolocation error:", err);
                    setError("Unable to retrieve your location. Please check browser permissions.");
                    setLoading(false);
                    reject(err);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        });
    };

    // Optional: Auto-detect on mount (can be disabled if we want user to explicitly click)
    // useEffect(() => {
    //     detectLocation();
    // }, []);

    return (
        <LocationContext.Provider value={{ location, loading, error, detectLocation }}>
            {children}
        </LocationContext.Provider>
    );
}

export function useLocation() {
    const context = useContext(LocationContext);
    if (context === undefined) {
        throw new Error('useLocation must be used within a LocationProvider');
    }
    return context;
}
