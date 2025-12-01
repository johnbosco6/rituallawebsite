"use client"

import { motion } from "framer-motion"

// Payment logos data
const paymentLogos = [
    { name: "Visa", region: "Global" },
    { name: "Mastercard", region: "Global" },
    { name: "American Express", region: "USA" },
    { name: "Discover", region: "USA" },
    { name: "Blik", region: "Poland" },
    { name: "Carte Bancaire", region: "France" },
    { name: "PayPal", region: "Global" },
    { name: "Apple Pay", region: "Global" },
]

export function PaymentLogosShowcase() {
    // Duplicate logos for seamless loop
    const duplicatedLogos = [...paymentLogos, ...paymentLogos, ...paymentLogos]

    return (
        <section className="py-16 bg-gradient-to-r from-gray-50 via-white to-gray-50 overflow-hidden border-y border-gray-200">
            <div className="container px-4 md:px-6 mb-8">
                <div className="text-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-brand-dark mb-2">
                        Trusted Payment Methods
                    </h3>
                    <p className="text-gray-600">
                        We accept all major payment methods across Poland, USA, and France
                    </p>
                </div>
            </div>

            {/* Animated Logos */}
            <div className="relative">
                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex gap-12 items-center"
                        animate={{
                            x: [0, -1920], // Adjust based on content width
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 30,
                                ease: "linear",
                            },
                        }}
                    >
                        {duplicatedLogos.map((logo, index) => (
                            <div
                                key={`${logo.name}-${index}`}
                                className="flex-shrink-0 w-40 h-24 flex flex-col items-center justify-center gap-2 bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-shadow grayscale hover:grayscale-0 group"
                            >
                                <div className="text-2xl font-bold text-gray-800 group-hover:text-brand-dark transition-colors">
                                    {logo.name}
                                </div>
                                <div className="text-xs text-gray-500 font-medium">
                                    {logo.region}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Gradient Overlays */}
                <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-gray-50 to-transparent pointer-events-none" />
                <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-gray-50 to-transparent pointer-events-none" />
            </div>

            {/* Trust Badges */}
            <div className="container px-4 md:px-6 mt-8">
                <div className="flex flex-wrap justify-center gap-8 text-center">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-gray-700">Secure Payments</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-gray-700">SSL Encrypted</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-gray-700">PCI Compliant</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
