"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Clock, X, MapPin, Scissors, User, Mail } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

// Generate current month calendar
const generateCalendar = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = today.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    for (let i = 0; i < startingDayOfWeek; i++) {
        days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i)
    }

    return { days, month, year, today: today.getDate() }
}

// Helper function to check if a date is available for booking
const isDateAvailable = (day: number | null): boolean => {
    if (!day) return false;
    const today = new Date().getDate();
    return day >= today; // Only allow current day and future dates
}

const services = [
    "Haircut", "Hair Coloring", "Manicure", "Pedicure", "Massage",
    "Facial", "Makeup", "Waxing", "Spa"
]

const salons = [
    { name: "Glamour Studio", location: "Downtown", rating: 4.9, distance: "0.5 km" },
    { name: "Beauty Haven", location: "City Center", rating: 4.8, distance: "1.2 km" },
    { name: "Luxe Salon", location: "Westside", rating: 4.7, distance: "2.1 km" },
    { name: "Elite Spa", location: "Eastside", rating: 4.9, distance: "1.8 km" }
]

const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "14:00", "14:30", "15:00", "15:30", "16:00",
    "16:30", "17:00", "17:30", "18:00"
]

const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"]

export function BookingShowcase() {
    const [showModal, setShowModal] = useState(false)
    const { days, month, year, today } = generateCalendar()
    const [selectedDate, setSelectedDate] = useState<number | null>(null)
    const [selectedService, setSelectedService] = useState<string | null>(null)
    const [selectedSalon, setSelectedSalon] = useState<string | null>(null)
    const [selectedTime, setSelectedTime] = useState<string | null>(null)
    const [clientName, setClientName] = useState("")
    const [clientEmail, setClientEmail] = useState("")
    const [isBooked, setIsBooked] = useState(false)

    const handleBooking = () => {
        if (selectedDate && selectedService && selectedSalon && selectedTime) {
            setIsBooked(true)
            setTimeout(() => {
                setIsBooked(false)
                setShowModal(false)
                // Reset form
                setSelectedDate(null)
                setSelectedService(null)
                setSelectedSalon(null)
                setSelectedTime(null)
                setClientName("")
                setClientEmail("")
            }, 2000)
        }
    }

    return (
        <section className="py-12 bg-white">
            <div className="container px-4 md:px-6">
                {/* Curved Container with Gradient */}
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-white via-brand-pink/5 to-white rounded-3xl shadow-lg border border-gray-100 p-8 md:p-12">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* Left: Illustration */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="relative w-48 h-48 mx-auto md:w-56 md:h-56">
                                <Image
                                    src="/barber-illustration.png"
                                    alt="Book a Service"
                                    fill
                                    className="object-contain drop-shadow-xl"
                                />
                            </div>
                        </motion.div>

                        {/* Right: CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-center md:text-left"
                        >
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark mb-3 leading-tight">
                                Book a Service
                                <span className="block text-brand-red">In Real-Time</span>
                            </h2>
                            <p className="text-base text-gray-600 mb-6">
                                Choose your service, pick a salon nearby, and book instantly.
                                No account needed!
                            </p>

                            {/* 3D Book Now Button */}
                            <motion.button
                                onClick={() => setShowModal(true)}
                                whileHover={{ scale: 1.05, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative inline-flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-brand-dark to-brand-red text-white font-bold text-lg rounded-xl shadow-xl overflow-hidden"
                            >
                                {/* Glow Effect */}
                                <div className="absolute -inset-1 bg-gradient-to-r from-brand-pink to-brand-red opacity-50 blur-lg group-hover:opacity-75 transition-opacity"></div>

                                <Calendar className="h-5 w-5 relative z-10" />
                                <span className="relative z-10">Book Now</span>

                                {/* Shine Effect */}
                                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                            </motion.button>

                            {/* Trust Badges */}
                            <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start text-gray-600 text-xs">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                    <span>Instant Confirmation</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                    <span>No Account Required</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                    <span>Free Cancellation</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Floating Booking Modal */}
            <AnimatePresence>
                {showModal && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowModal(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed inset-4 md:inset-8 lg:inset-16 bg-white rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col"
                        >
                            {/* Modal Header */}
                            <div className="bg-gradient-to-r from-brand-dark to-brand-red text-white p-6 flex items-center justify-between">
                                <h3 className="text-2xl font-serif font-bold">Book Your Appointment</h3>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="flex-1 overflow-y-auto p-6">
                                <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
                                    {/* Left Column */}
                                    <div className="space-y-4">
                                        {/* Client Info */}
                                        <div className="bg-gray-50 rounded-xl p-4">
                                            <h4 className="font-bold text-brand-dark mb-3 flex items-center gap-2">
                                                <User className="h-5 w-5 text-brand-red" />
                                                Your Information
                                            </h4>
                                            <div className="space-y-3">
                                                <Input
                                                    placeholder="Your Name"
                                                    value={clientName}
                                                    onChange={(e) => setClientName(e.target.value)}
                                                    className="border-2 border-gray-200 focus:border-brand-pink"
                                                />
                                                <Input
                                                    type="email"
                                                    placeholder="Email (optional)"
                                                    value={clientEmail}
                                                    onChange={(e) => setClientEmail(e.target.value)}
                                                    className="border-2 border-gray-200 focus:border-brand-pink"
                                                />
                                            </div>
                                        </div>

                                        {/* Service Selection */}
                                        <div className="bg-gray-50 rounded-xl p-4">
                                            <h4 className="font-bold text-brand-dark mb-3 flex items-center gap-2">
                                                <Scissors className="h-5 w-5 text-brand-red" />
                                                Choose Service
                                            </h4>
                                            <div className="grid grid-cols-3 gap-2">
                                                {services.map((service) => (
                                                    <button
                                                        key={service}
                                                        onClick={() => setSelectedService(service)}
                                                        className={`px-2 py-2 rounded-lg text-xs font-medium transition-all ${selectedService === service
                                                            ? 'bg-gradient-to-r from-brand-dark to-brand-red text-white'
                                                            : 'bg-white hover:bg-brand-pink/20'
                                                            }`}
                                                    >
                                                        {service}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Salon Selection */}
                                        <div className="bg-gray-50 rounded-xl p-4">
                                            <h4 className="font-bold text-brand-dark mb-3 flex items-center gap-2">
                                                <MapPin className="h-5 w-5 text-brand-red" />
                                                Salon Nearby
                                            </h4>
                                            <div className="space-y-2">
                                                {salons.map((salon) => (
                                                    <button
                                                        key={salon.name}
                                                        onClick={() => setSelectedSalon(salon.name)}
                                                        className={`w-full p-2 rounded-lg text-left transition-all text-sm ${selectedSalon === salon.name
                                                            ? 'bg-gradient-to-r from-brand-dark to-brand-red text-white'
                                                            : 'bg-white hover:bg-brand-pink/20'
                                                            }`}
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <div>
                                                                <div className="font-bold">{salon.name}</div>
                                                                <div className={`text-xs ${selectedSalon === salon.name ? 'text-white/80' : 'text-gray-600'}`}>
                                                                    {salon.location} • {salon.distance}
                                                                </div>
                                                            </div>
                                                            <div className="text-xs">⭐ {salon.rating}</div>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column */}
                                    <div className="space-y-4">
                                        {/* Calendar */}
                                        <div className="bg-gray-50 rounded-xl p-4">
                                            <h4 className="font-bold text-brand-dark mb-3 flex items-center gap-2">
                                                <Calendar className="h-5 w-5 text-brand-red" />
                                                {monthNames[month]} {year}
                                            </h4>
                                            <div className="grid grid-cols-7 gap-1 mb-2">
                                                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                                                    <div key={i} className="text-center text-xs font-semibold text-gray-500 py-1">
                                                        {day}
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="grid grid-cols-7 gap-1">
                                                {days.map((day, index) => {
                                                    const isSelected = day === selectedDate
                                                    const isAvailable = isDateAvailable(day)
                                                    return (
                                                        <button
                                                            key={index}
                                                            disabled={!isAvailable}
                                                            onClick={() => day && setSelectedDate(day)}
                                                            className={`aspect-square flex items-center justify-center rounded text-xs font-medium transition-all ${!day ? 'invisible' : ''
                                                                } ${!isAvailable ? 'text-gray-300 cursor-not-allowed' : ''
                                                                } ${isSelected ? 'bg-gradient-to-br from-brand-dark to-brand-red text-white scale-110' : ''
                                                                } ${isAvailable && !isSelected ? 'hover:bg-brand-pink/20' : ''
                                                                }`}
                                                        >
                                                            {day}
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        </div>

                                        {/* Time Slots */}
                                        <div className="bg-gray-50 rounded-xl p-4">
                                            <h4 className="font-bold text-brand-dark mb-3 flex items-center gap-2">
                                                <Clock className="h-5 w-5 text-brand-red" />
                                                Available Times
                                            </h4>
                                            <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto">
                                                {timeSlots.map((time) => (
                                                    <button
                                                        key={time}
                                                        onClick={() => setSelectedTime(time)}
                                                        className={`px-2 py-2 rounded-lg text-xs font-medium transition-all ${selectedTime === time
                                                            ? 'bg-gradient-to-r from-brand-dark to-brand-red text-white'
                                                            : 'bg-white hover:bg-brand-pink/20'
                                                            }`}
                                                    >
                                                        {time}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Modal Footer */}
                            <div className="border-t border-gray-200 p-6 bg-gray-50">
                                <Button
                                    onClick={handleBooking}
                                    disabled={!selectedDate || !selectedService || !selectedSalon || !selectedTime || !clientName || isBooked}
                                    className="w-full h-14 bg-gradient-to-r from-brand-dark to-brand-red hover:from-brand-red hover:to-brand-dark text-white font-bold text-lg rounded-xl shadow-lg disabled:opacity-50"
                                >
                                    {isBooked ? "✓ Booking Confirmed!" : "Confirm Booking"}
                                </Button>
                                <p className="text-xs text-center text-gray-500 mt-2">
                                    Booking as guest • Free cancellation up to 24 hours
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    )
}
