"use client"

import { motion } from "framer-motion"
import { Check, Sparkles, TrendingUp, Users, Calendar, CreditCard, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
    {
        icon: Calendar,
        title: "Unlimited Bookings",
        description: "Accept unlimited appointments with no booking fees"
    },
    {
        icon: Users,
        title: "Client Management",
        description: "Manage your client database and appointment history"
    },
    {
        icon: TrendingUp,
        title: "Business Analytics",
        description: "Track your revenue, bookings, and growth metrics"
    },
    {
        icon: CreditCard,
        title: "Instant Payments",
        description: "Get paid immediately after each service"
    },
    {
        icon: Zap,
        title: "Marketing Tools",
        description: "Promote your services to thousands of potential clients"
    },
    {
        icon: Sparkles,
        title: "Premium Profile",
        description: "Stand out with a verified professional badge"
    }
]

const includedFeatures = [
    "Unlimited appointment bookings",
    "Client management system",
    "Real-time calendar sync",
    "Automated reminders & notifications",
    "Payment processing (no transaction fees)",
    "Business analytics dashboard",
    "Marketing & promotion tools",
    "24/7 customer support",
    "Mobile app access",
    "No setup fees or hidden charges"
]

export function ProfessionalPricing() {
    return (
        <section className="py-20 bg-gradient-to-br from-brand-dark via-brand-red to-brand-dark text-white overflow-hidden relative">
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-pink/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-brand-pink/10 rounded-full blur-3xl"></div>
            </div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-pink/20 backdrop-blur-sm rounded-full mb-6"
                        >
                            <Sparkles className="h-4 w-4 text-brand-pink" />
                            <span className="text-white font-medium text-sm">For Professionals</span>
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
                            Grow Your Business
                            <span className="block text-brand-pink">With Ritualla</span>
                        </h2>

                        <p className="text-lg text-white/90 mb-8 leading-relaxed">
                            Join thousands of beauty and wellness professionals who trust Ritualla
                            to manage their bookings, payments, and grow their client base.
                        </p>

                        {/* Features Grid */}
                        <div className="grid sm:grid-cols-2 gap-4 mb-8">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-start gap-3"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                                        <feature.icon className="h-5 w-5 text-brand-pink" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                                        <p className="text-sm text-white/70">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Pricing Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
                            {/* Free Trial Badge */}
                            <div className="absolute top-6 right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                                1 Month FREE
                            </div>

                            <div className="mb-8">
                                <h3 className="text-2xl font-serif font-bold text-brand-dark mb-2">
                                    Professional Plan
                                </h3>
                                <p className="text-gray-600">
                                    Everything you need to run your business
                                </p>
                            </div>

                            {/* Pricing */}
                            <div className="mb-8">
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="text-5xl md:text-6xl font-serif font-bold text-brand-dark">
                                        $39.99
                                    </span>
                                    <span className="text-xl text-gray-500">/month</span>
                                </div>
                                <p className="text-brand-red font-semibold">
                                    Start with 1 month FREE trial • Cancel anytime
                                </p>
                            </div>

                            {/* What's Included */}
                            <div className="mb-8">
                                <h4 className="font-bold text-brand-dark mb-4 text-lg">
                                    Everything Included:
                                </h4>
                                <ul className="space-y-3">
                                    {includedFeatures.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <Check className="h-3 w-3 text-green-600" />
                                            </div>
                                            <span className="text-gray-700 text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA Button */}
                            <Button
                                size="lg"
                                className="w-full h-14 bg-gradient-to-r from-brand-dark to-brand-red hover:from-brand-red hover:to-brand-dark text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                            >
                                Start Free Trial
                            </Button>

                            <p className="text-center text-xs text-gray-500 mt-4">
                                No credit card required • No additional fees • Cancel anytime
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Trust Indicators */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
                >
                    {[
                        { value: "50K+", label: "Active Professionals" },
                        { value: "2M+", label: "Monthly Bookings" },
                        { value: "4.9/5", label: "Average Rating" },
                        { value: "30+", label: "Cities Worldwide" }
                    ].map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="text-3xl font-serif font-bold text-white mb-1">
                                {stat.value}
                            </div>
                            <div className="text-sm text-white/70">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
