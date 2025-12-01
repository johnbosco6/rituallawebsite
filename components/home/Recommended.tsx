"use client"
import { Star, MapPin, Navigation, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { searchNearbyPlaces, Place } from "@/lib/places"
import { useLocation } from "@/components/providers/LocationProvider"
import { BookingModal } from "@/components/booking/BookingModal"

// Replace with your actual API key to test real data
const GOOGLE_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || "";

export function Recommended() {
    const { location, loading: locationLoading, detectLocation } = useLocation()
    const [places, setPlaces] = useState<Place[]>([])
    const [loadingPlaces, setLoadingPlaces] = useState(false)
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
    const [selectedSalon, setSelectedSalon] = useState<string>("")

    useEffect(() => {
        // Fetch places whenever location changes
        if (location) {
            fetchPlaces(location.coords.lat, location.coords.lng);
        } else {
            // Initial load if no location yet (maybe default to Warsaw or just wait)
            // For now, let's trigger detection if not already done, or show defaults
            if (!locationLoading) {
                // Fallback to default (Poland/International mix)
                fetchPlaces(52.2297, 21.0122);
            }
        }
    }, [location])

    const fetchPlaces = async (lat: number, lng: number) => {
        setLoadingPlaces(true);
        try {
            const results = await searchNearbyPlaces(lat, lng, GOOGLE_API_KEY);
            setPlaces(results);
        } catch (error) {
            console.error("Error fetching places:", error);
        } finally {
            setLoadingPlaces(false);
        }
    };

    const isLoading = locationLoading || loadingPlaces;

    return (
        <section className="py-16 bg-gradient-to-b from-white to-brand-pink/10">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-brand-dark flex items-center gap-2">
                            Recommended Near You
                            {location && <span className="text-xs font-normal px-2 py-1 bg-green-100 text-green-700 rounded-full">LIVE</span>}
                        </h2>
                        <p className="text-gray-600 mt-1">
                            {isLoading ? "Locating..." : location ? `Showing venues in ${location.city || "your area"}` : "Discover top-rated beauty venues near you"}
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            onClick={() => detectLocation()}
                            className="gap-2 border-brand-pink/30 hover:bg-brand-pink/10"
                            disabled={locationLoading}
                        >
                            <Navigation className={`h-4 w-4 ${locationLoading ? 'animate-spin' : ''}`} />
                            {locationLoading ? "Locating..." : "Update Location"}
                        </Button>
                        <Button variant="ghost" className="text-brand-dark hover:text-brand-red">
                            View All
                        </Button>
                    </div>
                </div>

                {isLoading && places.length === 0 ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-brand-pink" />
                    </div>
                ) : (
                    <div className="overflow-x-auto pb-8 -mx-4 px-4 scrollbar-hide">
                        <div className="flex gap-6 min-w-max">
                            {places.map((place, index) => (
                                <motion.div
                                    key={place.id || index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="w-80"
                                >
                                    <Card className="overflow-hidden hover:shadow-2xl transition-all cursor-pointer border-none shadow-lg group h-full flex flex-col">
                                        <div className="relative h-48 bg-gray-200 overflow-hidden">
                                            {/* Placeholder Image Logic */}
                                            <img
                                                src={place.photos?.[0]
                                                    ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${place.photos[0].photo_reference}&key=${GOOGLE_API_KEY}`
                                                    : `/placeholder-salon.jpg` // You might need to ensure this exists or use a reliable external placeholder
                                                }
                                                onError={(e) => {
                                                    // Fallback if image fails or no key
                                                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=500&q=60`
                                                }}
                                                alt={place.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold z-20 shadow-sm">
                                                {place.price_level ? '$'.repeat(place.price_level) : '$$'}
                                            </div>
                                            {place.rating >= 4.8 && (
                                                <div className="absolute top-4 left-4 bg-brand-red text-white px-3 py-1 rounded-full text-xs font-bold z-20 shadow-sm">
                                                    Top Rated
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-5 flex-1 flex flex-col">
                                            <h3 className="font-bold text-lg mb-1 text-brand-dark group-hover:text-brand-red transition-colors line-clamp-1">
                                                {place.name}
                                            </h3>
                                            <p className="text-sm text-gray-500 mb-4 capitalize">{place.type?.replace(/_/g, ' ') || "Beauty Salon"}</p>

                                            <div className="mt-auto space-y-3">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-md">
                                                        <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                                                        <span className="font-bold text-brand-dark">{place.rating}</span>
                                                        <span className="text-gray-400 text-xs">({place.user_ratings_total})</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-2 text-sm text-gray-600">
                                                    <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-brand-pink" />
                                                    <span className="line-clamp-2 text-xs">{place.vicinity}</span>
                                                </div>

                                                {/* Book Now Button */}
                                                <Button
                                                    onClick={() => {
                                                        setSelectedSalon(place.name)
                                                        setIsBookingModalOpen(true)
                                                    }}
                                                    className="w-full mt-4 bg-gradient-to-r from-brand-dark to-brand-red hover:from-brand-red hover:to-brand-dark text-white rounded-xl"
                                                >
                                                    Book Now
                                                </Button>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Booking Modal */}
            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                salonName={selectedSalon}
            />
        </section>
    )
}
