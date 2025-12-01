"use client"

import { Smartphone, Download, Star, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function AppPromo() {

    return (
        <section className="py-20 bg-gradient-to-br from-brand-pink/20 to-white">
            <div className="container px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold text-brand-dark mb-6">
                            Download the Ritualla app
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Book appointments on the go, get exclusive deals, and manage your beauty routine all in one place.
                        </p>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-brand-pink rounded-lg">
                                    <Star className="h-6 w-6 text-brand-dark" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-brand-dark mb-1">Easy booking</h3>
                                    <p className="text-gray-600">Book your favorite services in just a few taps</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-brand-pink rounded-lg">
                                    <Bell className="h-6 w-6 text-brand-dark" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-brand-dark mb-1">Smart reminders</h3>
                                    <p className="text-gray-600">Never miss an appointment with timely notifications</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-brand-pink rounded-lg">
                                    <Download className="h-6 w-6 text-brand-dark" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-brand-dark mb-1">Exclusive offers</h3>
                                    <p className="text-gray-600">Get app-only deals and discounts</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="bg-brand-dark hover:bg-brand-dark/90">
                                <Smartphone className="mr-2 h-5 w-5" />
                                Download for iOS
                            </Button>
                            <Button size="lg" variant="outline" className="border-brand-dark text-brand-dark hover:bg-brand-dark/10">
                                <Smartphone className="mr-2 h-5 w-5" />
                                Download for Android
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative w-full aspect-square max-w-md mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-pink to-brand-dark rounded-3xl transform rotate-6 opacity-20"></div>
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-dark to-brand-red rounded-3xl flex items-center justify-center">
                                <Smartphone className="h-48 w-48 text-white/20" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
