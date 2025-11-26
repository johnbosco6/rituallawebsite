"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { Gift, CreditCard, Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function GiftCardsPage() {
    const t = useTranslations('GiftCards')

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="container px-4 md:px-6 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-12"
                >
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">
                            {t('title')}
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            {t('subtitle')}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Buy Card Section */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden relative group"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Gift className="h-48 w-48 text-brand-pink" />
                            </div>

                            <div className="p-8 space-y-6 relative z-10">
                                <div className="w-16 h-16 bg-brand-pink/20 rounded-2xl flex items-center justify-center text-brand-red mb-4">
                                    <Gift className="h-8 w-8" />
                                </div>

                                <h2 className="text-2xl font-bold text-brand-dark">{t('buy')}</h2>

                                <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-3">
                                        {['$50', '$100', '$200'].map((amount) => (
                                            <button key={amount} className="py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-600 hover:border-brand-pink hover:text-brand-red transition-all">
                                                {amount}
                                            </button>
                                        ))}
                                    </div>
                                    <Input placeholder="Custom Amount" className="h-12 rounded-xl border-2 border-gray-200" />
                                </div>

                                <Button className="w-full h-14 bg-brand-dark hover:bg-brand-red text-white text-lg font-bold rounded-xl shadow-lg">
                                    {t('buy')}
                                </Button>
                            </div>
                        </motion.div>

                        {/* Redeem Section */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-gradient-to-br from-brand-dark to-gray-900 rounded-3xl shadow-xl overflow-hidden text-white relative"
                        >
                            <div className="absolute bottom-0 left-0 p-8 opacity-10">
                                <Sparkles className="h-48 w-48 text-white" />
                            </div>

                            <div className="p-8 space-y-6 relative z-10">
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-4 backdrop-blur-sm">
                                    <CreditCard className="h-8 w-8" />
                                </div>

                                <h2 className="text-2xl font-bold">{t('redeem')}</h2>

                                <div className="space-y-4">
                                    <p className="text-white/80">
                                        Received a gift card? Enter your code below to add funds to your wallet.
                                    </p>
                                    <Input
                                        placeholder="XXXX-XXXX-XXXX"
                                        className="h-12 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder:text-white/40 focus:border-brand-pink"
                                    />
                                </div>

                                <Button className="w-full h-14 bg-white text-brand-dark hover:bg-gray-100 text-lg font-bold rounded-xl shadow-lg">
                                    {t('redeem')}
                                </Button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Balance Section */}
                    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                <span className="text-3xl font-bold">$</span>
                            </div>
                            <div>
                                <h3 className="text-gray-500 font-medium uppercase tracking-wide">{t('balance')}</h3>
                                <p className="text-4xl font-serif font-bold text-brand-dark">$0.00</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <Button variant="outline" className="h-12 px-6 rounded-xl border-2">
                                {t('history')}
                            </Button>
                            <Button className="h-12 px-6 bg-brand-red hover:bg-brand-dark text-white rounded-xl">
                                <Send className="h-4 w-4 mr-2" />
                                {t('send')}
                            </Button>
                        </div>
                    </div>

                </motion.div>
            </div>
        </div>
    )
}
