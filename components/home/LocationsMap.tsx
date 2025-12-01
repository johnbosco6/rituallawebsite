"use client"

import { motion } from "framer-motion"
import { MapPin, Globe } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export function LocationsMap() {
    const [activeCountry, setActiveCountry] = useState(0)

    const locations = [
        {
            country: "Poland",
            cities: ["Warsaw", "Krakow", "Gdansk", "Wroclaw"],
            mapImage: "/map-poland.png",
            color: "from-brand-pink to-brand-dark"
        },
        {
            country: "France",
            cities: ["Paris", "Lyon", "Marseille", "Nice"],
            mapImage: "/map-france.png",
            color: "from-brand-red to-brand-dark"
        },
        {
            country: "USA",
            cities: ["New York", "Los Angeles", "Chicago", "Miami"],
            mapImage: null, // Will use CSS gradient
            color: "from-brand-pink to-brand-red"
        }
    ]

    return (
        <section className="py-20 bg-gradient-to-b from-white to-brand-pink/10">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-brand-pink/20 rounded-full"
                    >
                        <Globe className="h-5 w-5 text-brand-dark" />
                        <span className="text-brand-dark font-semibold">We've Got You Covered</span>
                    </motion.div>
                    <h2 className="text-4xl font-bold text-brand-dark mb-4">
                        Available in 3 Countries
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Book beauty and wellness services across Poland, France, and the USA. We're expanding to bring you the best professionals wherever you are.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    {locations.map((location, index) => (
                        <motion.button
                            key={location.country}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            onClick={() => setActiveCountry(index)}
                            className={`p-6 rounded-xl transition-all ${activeCountry === index
                                ? 'bg-gradient-to-br from-brand-dark to-brand-red text-white shadow-2xl scale-105'
                                : 'bg-white text-brand-dark hover:shadow-lg'
                                }`}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-2xl font-bold">{location.country}</h3>
                                <MapPin className={`h-6 w-6 ${activeCountry === index ? 'text-brand-pink' : 'text-brand-red'}`} />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {location.cities.map((city) => (
                                    <span
                                        key={city}
                                        className={`px-3 py-1 rounded-full text-sm ${activeCountry === index
                                            ? 'bg-white/20 text-white'
                                            : 'bg-brand-pink/20 text-brand-dark'
                                            }`}
                                    >
                                        {city}
                                    </span>
                                ))}
                            </div>
                        </motion.button>
                    ))}
                </div>

                <motion.div
                    key={activeCountry}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative w-full max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl"
                >
                    {locations[activeCountry].mapImage ? (
                        <Image
                            src={locations[activeCountry].mapImage}
                            alt={`${locations[activeCountry].country} map`}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${locations[activeCountry].color} flex items-center justify-center`}>
                            <div className="text-center text-white">
                                <Globe className="h-24 w-24 mx-auto mb-4 opacity-50" />
                                <h3 className="text-3xl font-bold mb-2">{locations[activeCountry].country}</h3>
                                <p className="text-lg opacity-80">Coming Soon - Expanding Coverage</p>
                            </div>
                        </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        <h3 className="text-white text-2xl font-bold mb-2">
                            {locations[activeCountry].country}
                        </h3>
                        <p className="text-white/90">
                            Serving {locations[activeCountry].cities.length}+ major cities
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <div className="inline-flex items-center gap-8 px-8 py-4 bg-white rounded-full shadow-lg">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-brand-pink animate-pulse"></div>
                            <span className="text-sm font-medium text-gray-700">Live in Poland</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-brand-red animate-pulse"></div>
                            <span className="text-sm font-medium text-gray-700">Live in France</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-brand-dark animate-pulse"></div>
                            <span className="text-sm font-medium text-gray-700">Live in USA</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
