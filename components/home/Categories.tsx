"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Link } from "@/i18n/routing"
import { useState } from "react"

const serviceCategories = [
    {
        category: "Hair",
        services: [
            "Haircut", "Hair Coloring", "Balayage", "Highlights", "Hair Styling",
            "Blowdry", "Hair Treatment", "Keratin Treatment", "Perm", "Hair Extensions"
        ]
    },
    {
        category: "Nails",
        services: [
            "Manicure", "Pedicure", "Gel Nails", "Acrylic Nails", "Nail Art",
            "French Manicure", "Nail Extensions", "Nail Repair", "Paraffin Treatment"
        ]
    },
    {
        category: "Massage",
        services: [
            "Swedish Massage", "Deep Tissue Massage", "Hot Stone Massage", "Thai Massage",
            "Sports Massage", "Prenatal Massage", "Aromatherapy Massage", "Reflexology"
        ]
    },
    {
        category: "Facial",
        services: [
            "Classic Facial", "Anti-Aging Facial", "Acne Treatment", "Hydrating Facial",
            "Chemical Peel", "Microdermabrasion", "LED Light Therapy", "Oxygen Facial"
        ]
    },
    {
        category: "Spa",
        services: [
            "Body Scrub", "Body Wrap", "Sauna", "Steam Room", "Hydrotherapy",
            "Salt Room", "Mud Bath", "Detox Treatment", "Couples Spa Package"
        ]
    },
    {
        category: "Makeup",
        services: [
            "Bridal Makeup", "Event Makeup", "Everyday Makeup", "Makeup Lessons",
            "Airbrush Makeup", "Special Effects Makeup", "Makeup Trial"
        ]
    },
    {
        category: "Brows & Lashes",
        services: [
            "Eyebrow Threading", "Eyebrow Tinting", "Eyebrow Waxing", "Microblading",
            "Lash Extensions", "Lash Lift", "Lash Tinting", "Brow Lamination"
        ]
    },
    {
        category: "Waxing",
        services: [
            "Brazilian Wax", "Bikini Wax", "Leg Wax", "Arm Wax", "Facial Wax",
            "Full Body Wax", "Laser Hair Removal", "Sugaring"
        ]
    },
    {
        category: "Fitness",
        services: [
            "Personal Training", "Group Fitness", "Yoga Classes", "Pilates",
            "HIIT Training", "Strength Training", "Cardio Training", "Stretching Sessions"
        ]
    },
    {
        category: "Barber",
        services: [
            "Men's Haircut", "Beard Trim", "Hot Towel Shave", "Beard Styling",
            "Hair & Beard Combo", "Kids Haircut", "Scalp Treatment"
        ]
    },
    {
        category: "Skin Care",
        services: [
            "Microneedling", "Dermaplaning", "IPL Treatment", "Laser Skin Resurfacing",
            "Scar Treatment", "Pigmentation Treatment", "Skin Tightening"
        ]
    },
    {
        category: "Wellness",
        services: [
            "Reiki", "Acupuncture", "Cupping Therapy", "Sound Healing",
            "Crystal Healing", "Meditation Sessions", "Nutrition Counseling"
        ]
    }
]

export function Categories() {
    const [activeTab, setActiveTab] = useState(0)

    return (
        <section className="py-16 bg-white">
            <div className="container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">
                        Find Your Perfect Service
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Browse 100+ services across 12 categories
                    </p>
                </motion.div>

                {/* Tabs Navigation */}
                <div className="mb-8 overflow-x-auto">
                    <div className="flex gap-2 min-w-max mx-auto justify-center pb-2">
                        {serviceCategories.map((category, index) => (
                            <button
                                key={category.category}
                                onClick={() => setActiveTab(index)}
                                className={`
                  px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap
                  ${activeTab === index
                                        ? 'bg-gradient-to-r from-brand-dark to-brand-red text-white shadow-lg'
                                        : 'bg-gray-100 text-gray-600 hover:bg-brand-pink/20 hover:text-brand-dark'
                                    }
                `}
                            >
                                {category.category}
                                <span className="ml-2 text-xs opacity-75">({category.services.length})</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="max-w-5xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100"
                        >
                            <h3 className="text-2xl font-serif font-bold text-brand-dark mb-6 pb-4 border-b border-brand-pink/20">
                                {serviceCategories[activeTab].category} Services
                            </h3>

                            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-3">
                                {serviceCategories[activeTab].services.map((service, index) => (
                                    <motion.div
                                        key={service}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.03 }}
                                    >
                                        <Link
                                            href="#"
                                            className="text-sm text-gray-600 hover:text-brand-red transition-colors flex items-center group"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-brand-pink mr-2 group-hover:bg-brand-red transition-colors flex-shrink-0"></span>
                                            {service}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Quick Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-10 text-center"
                >
                    <div className="inline-flex items-center gap-8 px-8 py-4 bg-gradient-to-r from-brand-pink/10 to-brand-red/10 rounded-full">
                        <div>
                            <div className="text-2xl font-serif font-bold text-brand-dark">100+</div>
                            <div className="text-sm text-gray-600">Services</div>
                        </div>
                        <div className="w-px h-8 bg-brand-pink/30"></div>
                        <div>
                            <div className="text-2xl font-serif font-bold text-brand-dark">50K+</div>
                            <div className="text-sm text-gray-600">Professionals</div>
                        </div>
                        <div className="w-px h-8 bg-brand-pink/30"></div>
                        <div>
                            <div className="text-2xl font-serif font-bold text-brand-dark">30+</div>
                            <div className="text-sm text-gray-600">Cities</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
