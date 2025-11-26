"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { Calendar, Clock, MapPin, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function BookingsPage() {
    const t = useTranslations('Bookings')
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming')

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="container px-4 md:px-6 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark mb-2">
                                {t('title')}
                            </h1>
                            <p className="text-gray-600">
                                {t('subtitle')}
                            </p>
                        </div>
                        <Button className="bg-brand-red hover:bg-brand-dark text-white rounded-xl shadow-lg">
                            {t('bookNew')}
                        </Button>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-2 bg-white p-1 rounded-xl shadow-sm border border-gray-100 w-fit">
                        <button
                            onClick={() => setActiveTab('upcoming')}
                            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${activeTab === 'upcoming' ? 'bg-brand-dark text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
                        >
                            {t('upcoming')}
                        </button>
                        <button
                            onClick={() => setActiveTab('past')}
                            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${activeTab === 'past' ? 'bg-brand-dark text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
                        >
                            {t('past')}
                        </button>
                    </div>

                    {/* Content */}
                    <div className="space-y-4">
                        {/* Empty State */}
                        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-12 text-center">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Calendar className="h-10 w-10 text-gray-300" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{t('noBookings')}</h3>
                            <p className="text-gray-500 mb-8">You haven't made any bookings yet.</p>
                            <Button className="bg-brand-dark hover:bg-brand-red text-white px-8 rounded-xl">
                                {t('bookNew')}
                            </Button>
                        </div>
                    </div>

                </motion.div>
            </div>
        </div>
    )
}
