import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"
import { notFound } from "next/navigation"
import type { Locale } from "@/types"

const SUPPORTED_LOCALES: Locale[] = ["pt", "en"]

interface LocaleLayoutProps {
    children: React.ReactNode
    params: Promise<{ locale: string }>
}

export default async function LocaleLayout({
    children,
    params,
}: LocaleLayoutProps) {
    const { locale } = await params

    if (!SUPPORTED_LOCALES.includes(locale as Locale)) {
        notFound()
    }

    const messages = await getMessages({ locale })

    return (
        <html lang={locale} suppressHydrationWarning>
            <body>
                <NextIntlClientProvider locale={locale} messages={messages}>
                    {children}
                </NextIntlClientProvider>
            </body>
        </html>
    )
}