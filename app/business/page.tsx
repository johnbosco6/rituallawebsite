"use client"

import { motion } from "framer-motion"
import { TrendingUp, Calendar, DollarSign, Megaphone, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function BusinessPage() {
    const features = [
        { icon: TrendingUp, title: "More Exposure", key: "exposure", color: "text-blue-500", bg: "bg-blue-50" },
        { icon: Calendar, title: "Easy Booking", key: "booking", color: "text-purple-500", bg: "bg-purple-50" },
        { icon: DollarSign, title: "Fast Payments", key: "payments", color: "text-green-500", bg: "bg-green-50" },
        { icon: Megaphone, title: "Marketing Tools", key: "marketing", color: "text-orange-500", bg: "bg-orange-50" }
    ]

    return (
        <div className="min-h-screen bg-white pt-24">
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 bg-brand-dark/5 -skew-y-3 transform origin-top-left scale-110"></div>
                <div className="container px-4 md:px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <h1 className="text-5xl md:text-6xl font-serif font-bold text-brand-dark leading-tight">
                                Grow Your Business with Ritualla
                            </h1>
                            <p className="text-xl text-gray-600">
                                Join thousands of beauty and wellness professionals who trust Ritualla to manage their bookings, payments, and grow their client base.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Button className="h-14 px-8 bg-brand-red hover:bg-brand-dark text-white text-lg font-bold rounded-xl shadow-xl">
                                    Get Started
                                </Button>
                                <Button variant="outline" className="h-14 px-8 border-2 border-brand-dark text-brand-dark font-bold rounded-xl hover:bg-brand-dark hover:text-white">
                                    View Pricing
                                </Button>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="relative"
                        >
                            <div className="relative aspect-square max-w-md mx-auto">
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-pink to-brand-red rounded-full opacity-20 blur-3xl"></div>
                                {/* Placeholder for business dashboard image */}
                                <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 h-full flex items-center justify-center">
                                    <div className="text-center space-y-4">
                                        <TrendingUp className="h-24 w-24 text-brand-red mx-auto" />
                                        <p className="text-gray-400 font-medium">Dashboard Preview</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-gray-50">
                <div className="container px-4 md:px-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.key}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
                            >
                                <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6`}>
                                    <feature.icon className={`h-7 w-7 ${feature.color}`} />
                                </div>
                                <h3 className="text-xl font-bold text-brand-dark mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    Powerful tools to help you manage and grow your business efficiently.
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
