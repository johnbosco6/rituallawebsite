"use client"

import { Star, Quote } from "lucide-react"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"

export function Testimonials() {
    const testimonials = [
        {
            text: "Best booking experience ever! Found an amazing salon near me and got an appointment within hours.",
            name: "Anna Kowalska",
            location: "Warsaw, Poland",
            service: "Hair Styling",
            rating: 5
        },
        {
            text: "The platform is so easy to use. I love that I can see real-time availability and book instantly.",
            name: "Marie Dubois",
            location: "Paris, France",
            service: "Manicure",
            rating: 5
        },
        {
            text: "As a professional, Ritualla has transformed my business. More clients and easier management!",
            name: "John Smith",
            location: "New York, USA",
            service: "Barber Services",
            rating: 5
        },
        {
            text: "I've discovered so many great beauty professionals through Ritualla. Highly recommend!",
            name: "Sophie Laurent",
            location: "Lyon, France",
            service: "Spa Treatment",
            rating: 5
        }
    ]

    return (
        <section className="py-16 bg-white">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-brand-dark mb-4">What Our Clients Say</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Real experiences from thousands of satisfied customers
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="p-6 hover:shadow-xl transition-all border-none shadow-md h-full flex flex-col">
                                <Quote className="h-8 w-8 text-brand-pink mb-4" />

                                <div className="flex gap-1 mb-4">
                                    {[...Array(item.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                <p className="text-gray-700 mb-6 flex-1 italic">"{item.text}"</p>

                                <div>
                                    <p className="font-semibold text-brand-dark">{item.name}</p>
                                    <p className="text-sm text-gray-500">{item.location}</p>
                                    <p className="text-xs text-brand-red mt-1">{item.service}</p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
