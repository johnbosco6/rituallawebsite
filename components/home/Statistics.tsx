"use client"

import { motion } from "framer-motion"
import { Calendar, Users, Globe, Award } from "lucide-react"

const stats = [
    {
        icon: Calendar,
        value: "2M+",
        label: "Appointments booked",
        color: "text-pink-600"
    },
    {
        icon: Users,
        value: "50K+",
        label: "Trusted partners",
        color: "text-purple-600"
    },
    {
        icon: Globe,
        value: "3",
        label: "Countries served",
        color: "text-blue-600"
    },
    {
        icon: Award,
        value: "100K+",
        label: "Professional stylists",
        color: "text-orange-600"
    },
]

export function Statistics() {
    return (
        <section className="py-20 bg-gradient-to-br from-brand-dark to-brand-red text-white">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">The top-rated destination for selfcare</h2>
                    <p className="text-brand-pink/80 text-lg max-w-2xl mx-auto">
                        Trusted by millions across Poland, France, and USA
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="flex justify-center mb-4">
                                <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
                                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                                </div>
                            </div>
                            <div className="text-4xl font-bold mb-2">{stat.value}</div>
                            <div className="text-brand-pink/80">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
