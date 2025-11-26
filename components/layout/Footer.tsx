"use client"

import { Link } from "@/i18n/routing"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react"

const cities = {
    poland: [
        "Warsaw", "Krakow", "Gdansk", "Wroclaw", "Poznan", "Lodz",
        "Katowice", "Szczecin", "Bydgoszcz", "Lublin"
    ],
    france: [
        "Paris", "Lyon", "Marseille", "Nice", "Toulouse", "Bordeaux",
        "Nantes", "Strasbourg", "Lille", "Rennes"
    ],
    usa: [
        "New York", "Los Angeles", "Chicago", "Miami", "Houston", "Phoenix",
        "San Francisco", "Boston", "Seattle", "Las Vegas"
    ]
}

const services = [
    "Hair Styling", "Massage Therapy", "Personal Training", "Nail Care",
    "Spa & Wellness", "Makeup Artistry", "Facial Treatments", "Waxing"
]

const forProfessionals = [
    "List Your Business", "Partner Dashboard", "Pricing Plans", "Success Stories",
    "Marketing Tools", "Training & Resources"
]

const company = [
    "About Us", "Careers", "Press & Media", "Blog", "Partnerships",
    "Investor Relations"
]

const support = [
    "Help Center", "Safety Guidelines", "Terms of Service", "Privacy Policy",
    "Cookie Policy", "Accessibility"
]

export function Footer() {
    return (
        <footer className="bg-gradient-to-br from-brand-dark via-brand-red to-brand-dark text-white">
            <div className="container px-4 md:px-6 py-16">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block mb-6">
                            <Image
                                src="/ritualla-logo.png"
                                alt="Ritualla"
                                width={200}
                                height={70}
                                className="h-16 w-auto drop-shadow-2xl hover:scale-105 transition-transform"
                            />
                        </Link>
                        <p className="text-white/80 mb-6 leading-relaxed">
                            The world's leading platform for booking beauty and wellness services.
                            Trusted by millions across Poland, France, and the USA.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-pink flex items-center justify-center transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-pink flex items-center justify-center transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-pink flex items-center justify-center transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-pink flex items-center justify-center transition-colors">
                                <Youtube className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h3 className="font-serif font-bold text-lg mb-4 text-brand-pink">Popular Services</h3>
                        <ul className="space-y-2">
                            {services.map((service) => (
                                <li key={service}>
                                    <Link href="#" className="text-white/70 hover:text-brand-pink transition-colors text-sm">
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* For Professionals Column */}
                    <div>
                        <h3 className="font-serif font-bold text-lg mb-4 text-brand-pink">For Professionals</h3>
                        <ul className="space-y-2">
                            {forProfessionals.map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-white/70 hover:text-brand-pink transition-colors text-sm">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="font-serif font-bold text-lg mb-4 text-brand-pink">Company</h3>
                        <ul className="space-y-2">
                            {company.map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-white/70 hover:text-brand-pink transition-colors text-sm">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Cities Section */}
                <div className="border-t border-white/10 pt-12 mb-12">
                    <h3 className="font-serif font-bold text-2xl mb-8 text-center text-brand-pink">
                        Available in 30+ Cities
                    </h3>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Poland */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-2xl">🇵🇱</span>
                                <h4 className="font-serif font-bold text-lg">Poland</h4>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {cities.poland.map((city) => (
                                    <Link
                                        key={city}
                                        href="#"
                                        className="text-white/70 hover:text-brand-pink transition-colors text-sm"
                                    >
                                        {city}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* France */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-2xl">🇫🇷</span>
                                <h4 className="font-serif font-bold text-lg">France</h4>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {cities.france.map((city) => (
                                    <Link
                                        key={city}
                                        href="#"
                                        className="text-white/70 hover:text-brand-pink transition-colors text-sm"
                                    >
                                        {city}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* USA */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-2xl">🇺🇸</span>
                                <h4 className="font-serif font-bold text-lg">USA</h4>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {cities.usa.map((city) => (
                                    <Link
                                        key={city}
                                        href="#"
                                        className="text-white/70 hover:text-brand-pink transition-colors text-sm"
                                    >
                                        {city}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Support & Contact Section */}
                <div className="border-t border-white/10 pt-12 mb-12">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Support Links */}
                        <div>
                            <h3 className="font-serif font-bold text-lg mb-4 text-brand-pink">Support</h3>
                            <ul className="space-y-2">
                                {support.map((item) => (
                                    <li key={item}>
                                        <Link href="#" className="text-white/70 hover:text-brand-pink transition-colors text-sm">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="lg:col-span-3">
                            <h3 className="font-serif font-bold text-lg mb-4 text-brand-pink">Contact Us</h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Mail className="h-5 w-5 text-brand-pink" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-white/60 mb-1">Email</div>
                                        <a href="mailto:support@ritualla.com" className="text-white hover:text-brand-pink transition-colors">
                                            support@ritualla.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Phone className="h-5 w-5 text-brand-pink" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-white/60 mb-1">Phone</div>
                                        <a href="tel:+1234567890" className="text-white hover:text-brand-pink transition-colors">
                                            +1 (234) 567-890
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="h-5 w-5 text-brand-pink" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-white/60 mb-1">Headquarters</div>
                                        <p className="text-white text-sm">
                                            Warsaw, Poland
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-white/10 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-white/60 text-sm">
                            © 2024 Ritualla. All rights reserved.
                        </p>
                        <div className="flex flex-wrap gap-6 text-sm">
                            <Link href="#" className="text-white/60 hover:text-brand-pink transition-colors">
                                Terms
                            </Link>
                            <Link href="#" className="text-white/60 hover:text-brand-pink transition-colors">
                                Privacy
                            </Link>
                            <Link href="#" className="text-white/60 hover:text-brand-pink transition-colors">
                                Cookies
                            </Link>
                            <Link href="#" className="text-white/60 hover:text-brand-pink transition-colors">
                                Sitemap
                            </Link>
                        </div>
                        <p className="text-white/60 text-sm">
                            Subscription: <span className="text-brand-pink font-semibold">$39.99 USD/month</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
