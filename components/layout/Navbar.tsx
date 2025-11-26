"use client"

import * as React from "react"
import { Link } from "@/i18n/routing"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SideMenu } from "@/components/layout/SideMenu"
import { useTranslations } from "next-intl"

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false)
    const t = useTranslations('Navigation')

    return (
        <>
            <nav className="sticky top-0 z-40 w-full border-b border-brand-pink/20 bg-gradient-to-r from-brand-dark via-brand-red to-brand-dark backdrop-blur shadow-lg">
                <div className="container flex h-24 items-center justify-between px-4 md:px-6">
                    <Link href="/" className="flex items-center gap-2">
                        <Image
                            src="/ritualla-logo.png"
                            alt="Ritualla Logo"
                            width={220}
                            height={80}
                            className="h-16 w-auto object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] hover:scale-105 transition-transform"
                            priority
                        />
                    </Link>
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="hidden md:flex text-white hover:text-brand-pink hover:bg-white/10">
                            {t('forBusiness')}
                        </Button>
                        <Button variant="ghost" size="sm" className="hidden md:flex text-white hover:text-brand-pink hover:bg-white/10">
                            {t('downloadApp')}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden text-white hover:text-brand-pink hover:bg-white/10"
                            onClick={() => setIsMenuOpen(true)}
                        >
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                        <Button
                            className="hidden md:flex gap-2 bg-white/10 text-white border border-white/30 hover:bg-brand-pink hover:text-brand-dark hover:border-brand-pink"
                            onClick={() => setIsMenuOpen(true)}
                        >
                            <Menu className="h-4 w-4" />
                            {t('menu')}
                        </Button>
                    </div>
                </div>
            </nav>
            <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </>
    )
}
