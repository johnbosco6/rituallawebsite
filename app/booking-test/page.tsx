"use client"

import { useState } from "react"
import { BookingModal } from "@/components/booking/BookingModal"
import { Button } from "@/components/ui/button"

export default function BookingTestPage() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-dark to-brand-red p-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-4">Booking Modal Test Page</h1>
                <p className="text-white/80 mb-8">Click the button below to test the booking flow</p>

                <Button
                    onClick={() => setIsOpen(true)}
                    className="bg-white text-brand-dark hover:bg-gray-100 text-lg px-8 py-6 rounded-xl font-bold"
                >
                    Open Booking Modal
                </Button>

                <BookingModal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    salonName="Test Salon - Studio Urody Ewa"
                />
            </div>
        </div>
    )
}
