"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { User, Bell, Lock, Globe, Moon, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch" // Assuming we have this or I'll mock it
import { useState } from "react"

// Mock Switch component if not available
const MockSwitch = ({ checked, onCheckedChange }: { checked: boolean; onCheckedChange: (c: boolean) => void }) => (
    <button
        onClick={() => onCheckedChange(!checked)}
        className={`w-12 h-6 rounded-full transition-colors relative ${checked ? 'bg-brand-red' : 'bg-gray-200'}`}
    >
        <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${checked ? 'left-7' : 'left-1'}`} />
    </button>
)

export default function SettingsPage() {
    const t = useTranslations('Settings')
    const [notifications, setNotifications] = useState(true)
    const [darkMode, setDarkMode] = useState(false)

    const sections = [
        {
            title: t('profile'),
            icon: User,
            items: [
                { label: "Edit Profile", action: ">" },
                { label: "Change Password", action: ">" }
            ]
        },
        {
            title: t('notifications'),
            icon: Bell,
            items: [
                { label: "Push Notifications", type: "switch", value: notifications, onChange: setNotifications },
                { label: "Email Newsletter", type: "switch", value: true, onChange: () => { } }
            ]
        },
        {
            title: t('language'),
            icon: Globe,
            items: [
                { label: "Language", value: "English (US)", action: ">" },
                { label: "Currency", value: "USD ($)", action: ">" }
            ]
        },
        {
            title: t('theme'),
            icon: Moon,
            items: [
                { label: "Dark Mode", type: "switch", value: darkMode, onChange: setDarkMode }
            ]
        }
    ]

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="container px-4 md:px-6 max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    {/* Header */}
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark mb-2">
                            {t('title')}
                        </h1>
                        <p className="text-gray-600">
                            {t('subtitle')}
                        </p>
                    </div>

                    {/* Settings Sections */}
                    <div className="space-y-6">
                        {sections.map((section, index) => (
                            <motion.div
                                key={section.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
                            >
                                <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <section.icon className="h-5 w-5 text-brand-red" />
                                    </div>
                                    <h2 className="font-bold text-brand-dark">{section.title}</h2>
                                </div>
                                <div className="divide-y divide-gray-50">
                                    {section.items.map((item: any, i) => (
                                        <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                            <span className="text-gray-700 font-medium">{item.label}</span>
                                            {item.type === "switch" ? (
                                                <MockSwitch checked={item.value} onCheckedChange={item.onChange} />
                                            ) : (
                                                <div className="flex items-center gap-2 text-gray-400">
                                                    {item.value && <span className="text-sm">{item.value}</span>}
                                                    <ChevronRight className="h-5 w-5" />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex justify-end">
                        <Button className="bg-brand-dark hover:bg-brand-red text-white px-8 py-6 text-lg rounded-xl shadow-lg">
                            {t('save')}
                        </Button>
                    </div>

                </motion.div>
            </div>
        </div>
    )
}
