"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    X,
    Globe,
    LogIn,
    UserPlus,
    Briefcase,
    Store,
    Smartphone,
    HelpCircle,
    Calendar,
    Heart,
    Gift,
    CreditCard,
    Settings,
    Bell,
    MessageCircle,
    Star
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link, usePathname, useRouter } from "@/i18n/routing"
import { useTranslations, useLocale } from "next-intl"

interface SideMenuProps {
    isOpen: boolean
    onClose: () => void
}

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
    const t = useTranslations('Navigation')
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()
    const [isLangOpen, setIsLangOpen] = React.useState(false)

    const changeLanguage = (newLocale: string) => {
        router.replace(pathname, { locale: newLocale })
        setIsLangOpen(false)
    }

    const menuSections = [
        {
            title: "Account",
            items: [
                { icon: LogIn, label: t('login'), href: "/login" },
                { icon: UserPlus, label: t('signup'), href: "/signup" },
            ]
        },
        {
            title: "For Professionals",
            items: [
                { icon: Store, label: t('listBusiness'), href: "/business" },
                { icon: Briefcase, label: t('forBusiness'), href: "/business" },
                { icon: Calendar, label: t('bookings'), href: "/bookings" },
            ]
        },
        {
            title: "Services",
            items: [
                { icon: Heart, label: "My Favorites", href: "/favorites" },
                { icon: Star, label: "Reviews", href: "/reviews" },
                { icon: Gift, label: t('giftCards'), href: "/gift-cards" },
                { icon: CreditCard, label: t('paymentMethods'), href: "/payment-methods" },
            ]
        },
        {
            title: "Support",
            items: [
                { icon: Smartphone, label: t('downloadApp'), href: "/app" },
                { icon: HelpCircle, label: t('help'), href: "/help" },
                { icon: MessageCircle, label: "Contact Us", href: "/contact" },
                { icon: Bell, label: "Notifications", href: "/notifications" },
                { icon: Settings, label: t('settings'), href: "/settings" },
            ]
        }
    ]

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black"
                    />

                    {/* Menu Panel */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
                    >
                        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-brand-dark to-brand-red">
                            <span className="font-serif font-bold text-xl text-white">{t('menu')}</span>
                            <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20">
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        <div className="flex-1 overflow-y-auto py-6">
                            {menuSections.map((section, sectionIndex) => (
                                <div key={section.title} className="mb-6">
                                    <h3 className="px-6 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        {section.title}
                                    </h3>
                                    <nav className="flex flex-col space-y-1 px-3">
                                        {section.items.map((item, itemIndex) => (
                                            <motion.div
                                                key={item.label}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: (sectionIndex * 0.1) + (itemIndex * 0.05) }}
                                            >
                                                <Link
                                                    href={item.href}
                                                    className="flex items-center gap-3 px-4 py-3 text-base font-medium text-gray-700 hover:bg-brand-pink/20 hover:text-brand-dark rounded-lg transition-all group"
                                                    onClick={onClose}
                                                >
                                                    <item.icon className="h-5 w-5 text-brand-red group-hover:scale-110 transition-transform" />
                                                    <span>{item.label}</span>
                                                </Link>
                                            </motion.div>
                                        ))}
                                    </nav>
                                </div>
                            ))}
                        </div>

                        <div className="p-6 border-t bg-gray-50">
                            <div className="relative">
                                <Button
                                    variant="outline"
                                    className="w-full justify-start gap-3 border-2 hover:border-brand-pink hover:bg-brand-pink/10"
                                    onClick={() => setIsLangOpen(!isLangOpen)}
                                >
                                    <Globe className="h-5 w-5 text-brand-red" />
                                    <span className="font-medium">
                                        {locale === 'en' ? 'English' : locale === 'pl' ? 'Polski' : 'Français'}
                                    </span>
                                </Button>
                                {isLangOpen && (
                                    <div className="absolute bottom-full left-0 w-full bg-white border-2 border-brand-pink rounded-lg shadow-xl mb-2 overflow-hidden">
                                        <button
                                            onClick={() => changeLanguage('en')}
                                            className="w-full text-left px-4 py-3 hover:bg-brand-pink/20 transition-colors font-medium"
                                        >
                                            🇬🇧 English
                                        </button>
                                        <button
                                            onClick={() => changeLanguage('pl')}
                                            className="w-full text-left px-4 py-3 hover:bg-brand-pink/20 transition-colors font-medium"
                                        >
                                            🇵🇱 Polski
                                        </button>
                                        <button
                                            onClick={() => changeLanguage('fr')}
                                            className="w-full text-left px-4 py-3 hover:bg-brand-pink/20 transition-colors font-medium"
                                        >
                                            🇫🇷 Français
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
