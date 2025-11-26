"use client"

import { motion } from "framer-motion"
import { Search, Briefcase, TrendingUp, Users } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function BeautyShowcase() {
    return (
        <section className="relative py-20 overflow-hidden bg-gradient-to-br from-brand-dark via-brand-red to-brand-dark">
            <div className="container px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative z-10"
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                            Join as a
                            <span className="block text-brand-pink">Professional</span>
                        </h2>

                        <p className="text-lg text-white/90 mb-8 leading-relaxed">
                            Are you a beauty or wellness professional? Join thousands of service providers
                            on Ritualla and grow your business. Connect with clients, manage bookings,
                            and build your reputation.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-brand-pink/20 backdrop-blur-sm flex items-center justify-center">
                                    <Users className="h-6 w-6 text-brand-pink" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">50K+</div>
                                    <div className="text-sm text-white/70">Active Professionals</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-brand-pink/20 backdrop-blur-sm flex items-center justify-center">
                                    <TrendingUp className="h-6 w-6 text-brand-pink" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-white">2M+</div>
                                    <div className="text-sm text-white/70">Monthly Bookings</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {["Hair Stylist", "Massage Therapist", "Personal Trainer", "Nail Technician", "Makeup Artist", "Spa Specialist"].map((profession, index) => (
                                <motion.div
                                    key={profession}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium"
                                >
                                    {profession}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Image with Search Overlay */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                            {/* Main Image */}
                            <Image
                                src="/hero-beauty.jpg"
                                alt="Beauty and Wellness Professionals"
                                fill
                                className="object-cover"
                                priority
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent"></div>

                            {/* Search Bar Overlay */}
                            <div className="absolute top-8 left-6 right-6">
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    viewport={{ once: true }}
                                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl"
                                >
                                    <div className="text-sm font-semibold text-brand-dark mb-3">
                                        Join as a Service Provider
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="flex-1 relative">
                                            <Briefcase className="absolute left-3 top-3 h-5 w-5 text-brand-red" />
                                            <Input
                                                placeholder="Your profession (e.g., Hair Stylist)"
                                                className="pl-10 h-11 border-2 border-gray-200 focus:border-brand-pink rounded-xl"
                                            />
                                        </div>
                                    </div>
                                    <Button className="w-full mt-3 h-11 bg-gradient-to-r from-brand-dark to-brand-red hover:from-brand-red hover:to-brand-dark text-white font-semibold rounded-xl">
                                        <Search className="mr-2 h-5 w-5" />
                                        Get Started
                                    </Button>
                                </motion.div>
                            </div>

                            {/* Benefits List at Bottom */}
                            <div className="absolute bottom-6 left-6 right-6">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    viewport={{ once: true }}
                                    className="space-y-3"
                                >
                                    {[
                                        "Manage your schedule effortlessly",
                                        "Reach thousands of new clients",
                                        "Get paid instantly after services"
                                    ].map((benefit, index) => (
                                        <div key={index} className="flex items-center gap-3 text-white">
                                            <div className="w-6 h-6 rounded-full bg-brand-pink flex items-center justify-center flex-shrink-0">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <span className="text-sm font-medium">{benefit}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-pink/20 rounded-full blur-2xl"></div>
                        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-red/20 rounded-full blur-2xl"></div>
                    </motion.div>
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-pink/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl"></div>
            </div>
        </section>
    )
}
