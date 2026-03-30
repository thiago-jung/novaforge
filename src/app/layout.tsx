import type { Metadata } from "next"
import { fontVariables } from "@/lib/fonts"
import "@/styles/globals.css"

export const metadata: Metadata = {
  title: {
    template: "%s // NOVAFORGE",
    default: "NOVAFORGE Indústrias Extraplanetárias",
  },
  description:
    "Forja orbital e usinagem de precisão operando no Cinturão de Asteroides.",
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning>
      <body className={`${fontVariables} bg-void text-primary font-mono antialiased`}>
        {children}
      </body>
    </html>
  )
}