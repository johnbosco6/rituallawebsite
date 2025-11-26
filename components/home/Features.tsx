"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, Bell, CheckCircle, Smartphone, Zap } from "lucide-react"

const features = [
    {
        icon: Calendar,
        title: "Easy Booking",
        description: "Browse available time slots and book your preferred service in just a few clicks. No phone calls needed.",
        color: "from-pink-500 to-rose-500"
    },
    {
        icon: Clock,
        title: "Real-Time Availability",
        description: "See live availability from service providers. Book instantly and get immediate confirmation.",
        color: "from-purple-500 to-indigo-500"
    },
    {
        icon: Bell,
        title: "Smart Notifications",
        description: "Receive timely reminders before your appointments. Never miss a booking again.",
        color: "from-blue-500 to-cyan-500"
    },
    {
        icon: CheckCircle,
        title: "Instant Confirmation",
        description: "Service providers receive bookings in real-time and can confirm immediately.",
        color: "from-green-500 to-emerald-500"
    },
    {
        icon: Smartphone,
        title: "Mobile-Friendly",
        description: "Book on-the-go with our responsive platform. Works seamlessly on any device.",
        color: "from-orange-500 to-amber-500"
    },
    {
        icon: Zap,
        title: "Lightning Fast",
        description: "Our platform is optimized for speed. Complete your booking in under 60 seconds.",
        color: "from-red-500 to-pink-500"
    }
]

export function Features() {
    return (
        <section className="py-20 bg-white">
            <div className="container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">
                        Booking Made Simple
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Experience the easiest way to book beauty and wellness services.
                        For customers and service providers alike.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative"
                        >
                            <div className="relative p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:border-brand-pink">
                                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.color} mb-6 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className="h-8 w-8 text-white" />
                                </div>

                                <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>

                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="h-2 w-2 rounded-full bg-brand-pink animate-pulse"></div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
