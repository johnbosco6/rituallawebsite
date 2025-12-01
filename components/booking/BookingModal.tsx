"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Search, Calendar, Clock, Mail, User, Banknote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PaymentIcons } from "./PaymentIcons"

// Comprehensive service list
const ALL_SERVICES = [
    // Hair Services
    { id: 1, name: "Haircut", category: "Hair", price: "$35-50", duration: "45 min" },
    { id: 2, name: "Hair Coloring", category: "Hair", price: "$80-150", duration: "2-3 hours" },
    { id: 3, name: "Balayage", category: "Hair", price: "$120-200", duration: "3-4 hours" },
    { id: 4, name: "Hair Extensions", category: "Hair", price: "$200-500", duration: "2-4 hours" },
    { id: 5, name: "Keratin Treatment", category: "Hair", price: "$150-300", duration: "2-3 hours" },
    { id: 6, name: "Blowout", category: "Hair", price: "$40-60", duration: "30-45 min" },

    // Nails
    { id: 7, name: "Manicure", category: "Nails", price: "$25-40", duration: "45 min" },
    { id: 8, name: "Pedicure", category: "Nails", price: "$35-55", duration: "60 min" },
    { id: 9, name: "Gel Nails", category: "Nails", price: "$45-70", duration: "60-90 min" },
    { id: 10, name: "Acrylic Nails", category: "Nails", price: "$50-80", duration: "90 min" },
    { id: 11, name: "Nail Art", category: "Nails", price: "$10-30", duration: "15-30 min" },

    // Makeup & Beauty
    { id: 12, name: "Makeup Application", category: "Makeup", price: "$60-100", duration: "60 min" },
    { id: 13, name: "Bridal Makeup", category: "Makeup", price: "$150-300", duration: "90-120 min" },
    { id: 14, name: "Lash Extensions", category: "Beauty", price: "$80-150", duration: "90-120 min" },
    { id: 15, name: "Eyebrow Shaping", category: "Beauty", price: "$20-35", duration: "30 min" },
    { id: 16, name: "Microblading", category: "Beauty", price: "$300-500", duration: "2-3 hours" },

    // Skin Care
    { id: 17, name: "Facial", category: "Skincare", price: "$70-120", duration: "60-90 min" },
    { id: 18, name: "Chemical Peel", category: "Skincare", price: "$100-200", duration: "45-60 min" },
    { id: 19, name: "Microdermabrasion", category: "Skincare", price: "$80-150", duration: "45-60 min" },
    { id: 20, name: "Anti-Aging Treatment", category: "Skincare", price: "$120-250", duration: "60-90 min" },

    // Massage & Spa
    { id: 21, name: "Swedish Massage", category: "Massage", price: "$80-120", duration: "60-90 min" },
    { id: 22, name: "Deep Tissue Massage", category: "Massage", price: "$90-140", duration: "60-90 min" },
    { id: 23, name: "Hot Stone Massage", category: "Massage", price: "$100-150", duration: "75-90 min" },
    { id: 24, name: "Aromatherapy", category: "Spa", price: "$85-130", duration: "60-90 min" },
    { id: 25, name: "Body Scrub", category: "Spa", price: "$70-110", duration: "45-60 min" },

    // Fitness
    { id: 26, name: "Personal Training", category: "Fitness", price: "$50-100", duration: "60 min" },
    { id: 27, name: "Yoga Session", category: "Fitness", price: "$30-60", duration: "60 min" },
    { id: 28, name: "Pilates", category: "Fitness", price: "$40-70", duration: "60 min" },

    // Waxing
    { id: 29, name: "Leg Waxing", category: "Waxing", price: "$40-70", duration: "45 min" },
    { id: 30, name: "Brazilian Wax", category: "Waxing", price: "$50-80", duration: "30-45 min" },
]

// Payment methods with card components
const PAYMENT_METHODS = [
    { id: 'cash', name: 'Cash', icon: Banknote, description: 'Pay after service', component: null },
    { id: 'visa', name: 'Visa', type: 'card', component: PaymentIcons.Visa },
    { id: 'mastercard', name: 'Mastercard', type: 'card', component: PaymentIcons.Mastercard },
    { id: 'amex', name: 'American Express', type: 'card', component: PaymentIcons.Amex },
    { id: 'discover', name: 'Discover', type: 'card', component: PaymentIcons.Discover },
    { id: 'blik', name: 'Blik', type: 'card', component: PaymentIcons.Blik, region: 'Poland' },
    { id: 'cb', name: 'Carte Bancaire', type: 'card', component: PaymentIcons.CarteBancaire, region: 'France' },
]

interface BookingModalProps {
    isOpen: boolean
    onClose: () => void
    salonName?: string
}

export function BookingModal({ isOpen, onClose, salonName = "Beauty Salon" }: BookingModalProps) {
    const [step, setStep] = useState(1) // 1: Service, 2: DateTime, 3: Contact, 4: Payment
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedService, setSelectedService] = useState<typeof ALL_SERVICES[0] | null>(null)
    const [selectedDate, setSelectedDate] = useState("")
    const [selectedTime, setSelectedTime] = useState("")
    const [email, setEmail] = useState("")
    const [name, setName] = useState("")
    const [selectedPayment, setSelectedPayment] = useState("")

    // Filter services based on search
    const filteredServices = ALL_SERVICES.filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.category.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleBooking = () => {
        // Handle booking submission
        console.log({
            service: selectedService,
            date: selectedDate,
            time: selectedTime,
            email,
            name,
            payment: selectedPayment
        })
        // Show success message and close
        alert("Booking confirmed! You'll receive a confirmation email shortly.")
        onClose()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-brand-dark to-brand-red p-6 text-white">
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-2xl font-bold">Book Appointment</h2>
                                    <button
                                        onClick={onClose}
                                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                                    >
                                        <X className="h-6 w-6" />
                                    </button>
                                </div>
                                <p className="text-white/90">{salonName}</p>

                                {/* Progress Steps */}
                                <div className="flex gap-2 mt-4">
                                    {[1, 2, 3, 4].map((s) => (
                                        <div
                                            key={s}
                                            className={`flex-1 h-1 rounded-full ${s <= step ? 'bg-brand-pink' : 'bg-white/30'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                                {/* Step 1: Select Service */}
                                {step === 1 && (
                                    <div className="space-y-4">
                                        <h3 className="text-xl font-bold text-brand-dark">Choose a Service</h3>

                                        {/* Search Bar */}
                                        <div className="relative">
                                            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                            <Input
                                                placeholder="Search services..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="pl-10 h-12 border-2 focus:border-brand-pink rounded-xl"
                                            />
                                        </div>

                                        {/* Services List */}
                                        <div className="grid gap-3 max-h-96 overflow-y-auto">
                                            {filteredServices.map((service) => (
                                                <button
                                                    key={service.id}
                                                    onClick={() => setSelectedService(service)}
                                                    className={`p-4 rounded-xl border-2 text-left transition-all hover:border-brand-pink ${selectedService?.id === service.id
                                                            ? 'border-brand-pink bg-brand-pink/5'
                                                            : 'border-gray-200'
                                                        }`}
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <div className="font-semibold text-brand-dark">{service.name}</div>
                                                            <div className="text-sm text-gray-500">{service.category}</div>
                                                        </div>
                                                        <div className="text-right">
                                                            <div className="font-bold text-brand-red">{service.price}</div>
                                                            <div className="text-xs text-gray-500">{service.duration}</div>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Step 2: Select Date & Time */}
                                {step === 2 && (
                                    <div className="space-y-4">
                                        <h3 className="text-xl font-bold text-brand-dark">Select Date & Time</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    <Calendar className="inline h-4 w-4 mr-2" />
                                                    Date
                                                </label>
                                                <Input
                                                    type="date"
                                                    value={selectedDate}
                                                    onChange={(e) => setSelectedDate(e.target.value)}
                                                    className="h-12 border-2 focus:border-brand-pink rounded-xl"
                                                    min={new Date().toISOString().split('T')[0]}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    <Clock className="inline h-4 w-4 mr-2" />
                                                    Time
                                                </label>
                                                <Input
                                                    type="time"
                                                    value={selectedTime}
                                                    onChange={(e) => setSelectedTime(e.target.value)}
                                                    className="h-12 border-2 focus:border-brand-pink rounded-xl"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Step 3: Contact Info */}
                                {step === 3 && (
                                    <div className="space-y-4">
                                        <h3 className="text-xl font-bold text-brand-dark">Your Contact Information</h3>
                                        <p className="text-gray-600">We'll send your booking confirmation here</p>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    <User className="inline h-4 w-4 mr-2" />
                                                    Full Name
                                                </label>
                                                <Input
                                                    placeholder="John Doe"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    className="h-12 border-2 focus:border-brand-pink rounded-xl"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    <Mail className="inline h-4 w-4 mr-2" />
                                                    Email Address
                                                </label>
                                                <Input
                                                    type="email"
                                                    placeholder="john@example.com"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    className="h-12 border-2 focus:border-brand-pink rounded-xl"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Step 4: Payment Method */}
                                {step === 4 && (
                                    <div className="space-y-4">
                                        <h3 className="text-xl font-bold text-brand-dark">Payment Method</h3>
                                        <p className="text-gray-600">Choose how you'd like to pay</p>

                                        <div className="grid grid-cols-2 gap-3">
                                            {PAYMENT_METHODS.map((method) => (
                                                <button
                                                    key={method.id}
                                                    onClick={() => setSelectedPayment(method.id)}
                                                    className={`p-4 rounded-xl border-2 transition-all hover:border-brand-pink ${selectedPayment === method.id
                                                            ? 'border-brand-pink bg-brand-pink/5'
                                                            : 'border-gray-200'
                                                        }`}
                                                >
                                                    {method.component ? (
                                                        <div className="flex flex-col items-center gap-2">
                                                            <method.component />
                                                            {method.region && (
                                                                <span className="text-xs text-gray-500">{method.region}</span>
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <div className="flex flex-col items-center gap-2">
                                                            <method.icon className="h-8 w-8 text-brand-dark" />
                                                            <span className="font-medium text-sm">{method.name}</span>
                                                            <span className="text-xs text-gray-500">{method.description}</span>
                                                        </div>
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="border-t p-6 bg-gray-50 flex justify-between">
                                {step > 1 && (
                                    <Button
                                        onClick={() => setStep(step - 1)}
                                        variant="outline"
                                        className="rounded-xl"
                                    >
                                        Back
                                    </Button>
                                )}
                                <div className="flex-1" />
                                {step < 4 ? (
                                    <Button
                                        onClick={() => setStep(step + 1)}
                                        disabled={
                                            (step === 1 && !selectedService) ||
                                            (step === 2 && (!selectedDate || !selectedTime)) ||
                                            (step === 3 && (!email || !name))
                                        }
                                        className="bg-gradient-to-r from-brand-dark to-brand-red text-white rounded-xl"
                                    >
                                        Continue
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={handleBooking}
                                        disabled={!selectedPayment}
                                        className="bg-gradient-to-r from-brand-dark to-brand-red text-white rounded-xl"
                                    >
                                        Confirm Booking
                                    </Button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
