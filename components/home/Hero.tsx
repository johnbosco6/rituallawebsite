"use client"

import { Search, MapPin, ChevronDown, Crosshair, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTranslations } from "next-intl"
import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLocation } from "@/components/providers/LocationProvider"

const serviceKeys = [
    "haircut", "hairColor", "nails", "manicure", "pedicure",
    "massage", "facial", "makeup", "waxing", "barber",
    "spa", "brows", "tanning", "tattoo"
]

const locations = [
    // Poland
    "Warsaw, Poland", "Krakow, Poland", "Gdansk, Poland", "Wroclaw, Poland", "Poznan, Poland", "Lodz, Poland", "Szczecin, Poland", "Lublin, Poland",
    // France
    "Paris, France", "Lyon, France", "Marseille, France", "Nice, France", "Bordeaux, France", "Toulouse, France", "Lille, France",
    // USA
    "New York, USA", "Los Angeles, USA", "Chicago, USA", "Miami, USA", "San Francisco, USA", "Houston, USA", "Las Vegas, USA", "Austin, USA"
]

export function Hero() {
    const t = useTranslations('HomePage')
    const tHero = useTranslations('Hero')
    const tServices = useTranslations('Services')
    const { location, loading: locationLoading, detectLocation } = useLocation()

    const [serviceSearch, setServiceSearch] = useState("")
    const [locationSearch, setLocationSearch] = useState("")
    const [showServices, setShowServices] = useState(false)
    const [showLocations, setShowLocations] = useState(false)

    // Update location search input when location context changes
    useEffect(() => {
        if (location) {
            setLocationSearch(location.city ? `${location.city}, ${location.country}` : location.formattedAddress || "Current Location")
        }
    }, [location])

    // Get translated services
    const allServices = useMemo(() => serviceKeys.map(key => tServices(key)), [tServices])

    const filteredServices = allServices.filter(service =>
        service.toLowerCase().includes(serviceSearch.toLowerCase())
    )

    const filteredLocations = locations.filter(location =>
        location.toLowerCase().includes(locationSearch.toLowerCase())
    )

    return (
        <section className="relative w-full py-20 md:py-32 lg:py-40 bg-gradient-to-br from-brand-pink/20 via-white to-brand-dark/5">
            <div className="container px-4 md:px-6 flex flex-col items-center text-center space-y-8">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-brand-dark max-w-4xl"
                >
                    {t('title')}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg md:text-xl text-gray-600 max-w-[700px]"
                >
                    {t('subtitle')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="w-full max-w-4xl bg-white p-6 rounded-2xl shadow-2xl border border-gray-100"
                >
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Service Search with Dropdown */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-4 h-5 w-5 text-brand-red z-10" />
                            <Input
                                value={serviceSearch}
                                onChange={(e) => {
                                    setServiceSearch(e.target.value)
                                    setShowServices(true)
                                }}
                                onFocus={() => setShowServices(true)}
                                placeholder={tHero('searchLabel')}
                                className="pl-12 pr-10 h-14 border-2 border-gray-200 focus:border-brand-pink rounded-xl text-base"
                            />
                            <ChevronDown className="absolute right-4 top-4 h-5 w-5 text-gray-400" />

                            <AnimatePresence>
                                {showServices && filteredServices.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-brand-pink rounded-xl shadow-2xl max-h-80 overflow-y-auto z-50"
                                    >
                                        <div className="p-2">
                                            <div className="text-xs font-semibold text-gray-500 uppercase px-3 py-2">
                                                {tHero('popular')} ({filteredServices.length})
                                            </div>
                                            {filteredServices.map((service) => (
                                                <button
                                                    key={service}
                                                    onClick={() => {
                                                        setServiceSearch(service)
                                                        setShowServices(false)
                                                    }}
                                                    className="w-full text-left px-4 py-3 hover:bg-brand-pink/20 rounded-lg transition-colors flex items-center gap-2"
                                                >
                                                    <Search className="h-4 w-4 text-brand-red" />
                                                    <span className="font-medium">{service}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Location Search with Dropdown */}
                        <div className="flex-1 relative">
                            <MapPin className="absolute left-4 top-4 h-5 w-5 text-brand-red z-10" />
                            <Input
                                value={locationSearch}
                                onChange={(e) => {
                                    setLocationSearch(e.target.value)
                                    setShowLocations(true)
                                }}
                                onFocus={() => setShowLocations(true)}
                                placeholder={tHero('locationLabel')}
                                className="pl-12 pr-10 h-14 border-2 border-gray-200 focus:border-brand-pink rounded-xl text-base"
                            />
                            <button
                                onClick={() => detectLocation()}
                                className="absolute right-4 top-4 text-brand-red hover:text-brand-dark transition-colors"
                                title={tHero('detectLocation')}
                                disabled={locationLoading}
                            >
                                {locationLoading ? (
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
                                    <Crosshair className="h-5 w-5" />
                                )}
                            </button>

                            <AnimatePresence>
                                {showLocations && filteredLocations.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-brand-pink rounded-xl shadow-2xl max-h-80 overflow-y-auto z-50"
                                    >
                                        <div className="p-2">
                                            <div className="text-xs font-semibold text-gray-500 uppercase px-3 py-2">
                                                {tHero('nearMe')}
                                            </div>
                                            <button
                                                onClick={() => {
                                                    detectLocation()
                                                    setShowLocations(false)
                                                }}
                                                className="w-full text-left px-4 py-3 hover:bg-brand-pink/20 rounded-lg transition-colors flex items-center gap-2 text-brand-red"
                                            >
                                                {locationLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Crosshair className="h-4 w-4" />}
                                                <span className="font-medium">{tHero('detectLocation')}</span>
                                            </button>
                                            <div className="border-t border-gray-100 my-2"></div>
                                            {filteredLocations.map((location) => (
                                                <button
                                                    key={location}
                                                    onClick={() => {
                                                        setLocationSearch(location)
                                                        setShowLocations(false)
                                                    }}
                                                    className="w-full text-left px-4 py-3 hover:bg-brand-pink/20 rounded-lg transition-colors flex items-center gap-2"
                                                >
                                                    <MapPin className="h-4 w-4 text-brand-red" />
                                                    <span className="font-medium">{location}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Button
                            size="lg"
                            className="h-14 px-10 bg-gradient-to-r from-brand-dark to-brand-red hover:from-brand-red hover:to-brand-dark text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                            onClick={() => {
                                setShowServices(false)
                                setShowLocations(false)
                            }}
                        >
                            <Search className="mr-2 h-5 w-5" />
                            {t('searchButton')}
                        </Button>
                    </div>

                    {/* Quick Filters */}
                    <div className="mt-6 flex flex-wrap gap-2 justify-center">
                        <span className="text-sm text-gray-500 font-medium">{tHero('popular')}:</span>
                        {serviceKeys.slice(0, 5).map((key) => (
                            <button
                                key={key}
                                onClick={() => setServiceSearch(tServices(key))}
                                className="px-4 py-1.5 bg-brand-pink/20 hover:bg-brand-pink/40 text-brand-dark text-sm font-medium rounded-full transition-colors"
                            >
                                {tServices(key)}
                            </button>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Click outside to close dropdowns */}
            {(showServices || showLocations) && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => {
                        setShowServices(false)
                        setShowLocations(false)
                    }}
                />
            )}
        </section>
    )
}
