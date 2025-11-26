"use client"

import { Star, Quote } from "lucide-react"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"

const testimonials = [
    {
        name: "Anna Kowalska",
        location: "Warsaw, Poland",
        rating: 5,
        text: "Ritualla made it so easy to find the perfect hair salon. The booking process was seamless!",
        service: "Hair Salon"
    },
    {
        name: "Sophie Martin",
        location: "Paris, France",
        rating: 5,
        text: "I found an amazing personal trainer through Ritualla. Highly recommend!",
        service: "Personal Training"
    },
    {
        name: "Michael Johnson",
        location: "New York, USA",
        rating: 5,
        text: "Best spa experience ever! The platform is so user-friendly and professional.",
        service: "Spa & Wellness"
    },
    {
        name: "Katarzyna Nowak",
        location: "Krakow, Poland",
        rating: 5,
        text: "Love how I can book all my beauty appointments in one place. Game changer!",
        service: "Beauty Services"
    },
]

export function Testimonials() {
    return (
        <section className="py-16 bg-white">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-brand-dark mb-4">What our clients say</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Join thousands of satisfied customers who trust Ritualla for their beauty and wellness needs
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="p-6 hover:shadow-xl transition-all border-none shadow-md h-full flex flex-col">
                                <Quote className="h-8 w-8 text-brand-pink mb-4" />

                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                <p className="text-gray-700 mb-6 flex-1 italic">"{testimonial.text}"</p>

                                <div>
                                    <p className="font-semibold text-brand-dark">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                                    <p className="text-xs text-brand-red mt-1">{testimonial.service}</p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
