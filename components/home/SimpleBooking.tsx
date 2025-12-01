"use client"

import { useState } from "react"
import { Search, MapPin, Mail, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"

// Services list
const SERVICES = [
    "Haircut", "Hair Coloring", "Manicure", "Pedicure", "Facial",
    "Massage", "Makeup", "Waxing", "Spa Treatment", "Personal Training"
]

// Mock salons
const SALONS = [
    "Studio Urody Ewa - Warsaw",
    "Barber Shop Gdansk",
    "Krakow Spa & Wellness",
    "Instytut Piękna - Łódź",
    "Beauty Salon Paris",
    "NYC Cuts - New York"
]

export function SimpleBooking() {
    const [email, setEmail] = useState("")
    const [selectedService, setSelectedService] = useState("")
    const [selectedSalon, setSelectedSalon] = useState("")
    const [serviceSearch, setServiceSearch] = useState("")
    const [salonSearch, setSalonSearch] = useState("")
    const [showServiceDropdown, setShowServiceDropdown] = useState(false)
    const [showSalonDropdown, setShowSalonDropdown] = useState(false)

    const filteredServices = SERVICES.filter(s =>
        s.toLowerCase().includes(serviceSearch.toLowerCase())
    )

    const filteredSalons = SALONS.filter(s =>
        s.toLowerCase().includes(salonSearch.toLowerCase())
    )

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (email && selectedService && selectedSalon) {
            alert(`Booking request sent!\n\nEmail: ${email}\nService: ${selectedService}\nSalon: ${selectedSalon}\n\nYou'll receive a confirmation shortly!`)
            // Reset form
            setEmail("")
            setSelectedService("")
            setSelectedSalon("")
            setServiceSearch("")
            setSalonSearch("")
        }
    }

    return (
        <section className="py-20 bg-gradient-to-br from-white via-brand-pink/5 to-white">
            <div className="container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
                            Book a Service in <span className="text-brand-red">Real Time</span>
                        </h2>
                        <p className="text-lg text-gray-600">
                            Simple, fast, and easy. Just enter your email, choose a service, and select a salon.
                        </p>
                    </div>

                    {/* Booking Form */}
                    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-brand-pink/20">
                        <div className="space-y-6">
                            {/* Email Input */}
                            <div>
                                <label className="block text-sm font-semibold text-brand-dark mb-2">
                                    <Mail className="inline h-4 w-4 mr-2" />
                                    Your Email
                                </label>
                                <Input
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-14 text-lg border-2 border-gray-200 focus:border-brand-pink rounded-xl"
                                />
                                <p className="text-xs text-gray-500 mt-1">We'll send your booking confirmation here</p>
                            </div>

                            {/* Service Selection */}
                            <div>
                                <label className="block text-sm font-semibold text-brand-dark mb-2">
                                    <Search className="inline h-4 w-4 mr-2" />
                                    Select Service
                                </label>
                                <div className="relative">
                                    <Input
                                        placeholder={selectedService || "Search or select a service..."}
                                        value={serviceSearch}
                                        onChange={(e) => {
                                            setServiceSearch(e.target.value)
                                            setShowServiceDropdown(true)
                                        }}
                                        onFocus={() => setShowServiceDropdown(true)}
                                        className="h-14 text-lg border-2 border-gray-200 focus:border-brand-pink rounded-xl pr-10"
                                    />
                                    <ChevronDown className="absolute right-4 top-4 h-6 w-6 text-gray-400" />

                                    {showServiceDropdown && (
                                        <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-2xl border-2 border-brand-pink/20 max-h-60 overflow-y-auto">
                                            {filteredServices.map((service) => (
                                                <button
                                                    key={service}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedService(service)
                                                        setServiceSearch("")
                                                        setShowServiceDropdown(false)
                                                    }}
                                                    className="w-full px-6 py-4 text-left hover:bg-brand-pink/10 transition-colors border-b border-gray-100 last:border-0"
                                                >
                                                    <span className="font-medium text-brand-dark">{service}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                {selectedService && (
                                    <p className="text-sm text-brand-red mt-1 font-medium">Selected: {selectedService}</p>
                                )}
                            </div>

                            {/* Salon Selection */}
                            <div>
                                <label className="block text-sm font-semibold text-brand-dark mb-2">
                                    <MapPin className="inline h-4 w-4 mr-2" />
                                    Choose Salon
                                </label>
                                <div className="relative">
                                    <Input
                                        placeholder={selectedSalon || "Search nearby or by name..."}
                                        value={salonSearch}
                                        onChange={(e) => {
                                            setSalonSearch(e.target.value)
                                            setShowSalonDropdown(true)
                                        }}
                                        onFocus={() => setShowSalonDropdown(true)}
                                        className="h-14 text-lg border-2 border-gray-200 focus:border-brand-pink rounded-xl pr-10"
                                    />
                                    <ChevronDown className="absolute right-4 top-4 h-6 w-6 text-gray-400" />

                                    {showSalonDropdown && (
                                        <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-2xl border-2 border-brand-pink/20 max-h-60 overflow-y-auto">
                                            {filteredSalons.map((salon) => (
                                                <button
                                                    key={salon}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedSalon(salon)
                                                        setSalonSearch("")
                                                        setShowSalonDropdown(false)
                                                    }}
                                                    className="w-full px-6 py-4 text-left hover:bg-brand-pink/10 transition-colors border-b border-gray-100 last:border-0"
                                                >
                                                    <span className="font-medium text-brand-dark">{salon}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                {selectedSalon && (
                                    <p className="text-sm text-brand-red mt-1 font-medium">Selected: {selectedSalon}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                disabled={!email || !selectedService || !selectedSalon}
                                className="w-full h-16 text-lg font-bold bg-gradient-to-r from-brand-dark to-brand-red hover:from-brand-red hover:to-brand-dark text-white rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Get Notified - Book Now
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    )
}
