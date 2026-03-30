import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import type { Locale } from "@/types"
import { Toaster } from "@/components/ui"
import Schema from "@/components/schema/Schema"

interface SiteLayoutProps {
    children: React.ReactNode
    params: Promise<{ locale: string }>
}

export default async function SiteLayout({
    children,
    params,
}: SiteLayoutProps) {
    const { locale } = await params

    return (
        <div className="relative min-h-screen bg-void">
            <Schema locale={locale} />
            {children}
            <Toaster />
            <Navbar locale={locale as Locale} />
            <main id="main-content" className="relative z-10">
                {children}
            </main>
            <Footer locale={locale as Locale} />
        </div>
    )
}