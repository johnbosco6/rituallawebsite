"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { CreditCard, Plus, ShieldCheck, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PaymentMethodsPage() {
    const t = useTranslations('PaymentMethods')

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="container px-4 md:px-6 max-w-4xl mx-auto">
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

                    {/* Main Card */}
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                        <div className="p-6 md:p-8 space-y-8">

                            {/* Saved Cards Section */}
                            <div>
                                <h2 className="text-xl font-bold text-brand-dark mb-4 flex items-center gap-2">
                                    <CreditCard className="h-5 w-5 text-brand-red" />
                                    {t('savedCards')}
                                </h2>

                                {/* Empty State (Mock) */}
                                <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-200">
                                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CreditCard className="h-8 w-8 text-gray-400" />
                                    </div>
                                    <p className="text-gray-500 font-medium mb-4">{t('noCards')}</p>
                                    <Button className="bg-brand-dark hover:bg-brand-red text-white">
                                        <Plus className="h-4 w-4 mr-2" />
                                        {t('addNew')}
                                    </Button>
                                </div>
                            </div>

                            {/* Secure Payment Badge */}
                            <div className="bg-green-50 rounded-xl p-4 flex items-center gap-4 border border-green-100">
                                <div className="bg-green-100 p-2 rounded-full">
                                    <ShieldCheck className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-green-800">{t('secure')}</h3>
                                    <p className="text-xs text-green-600">
                                        Your payment information is encrypted and secure.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
