import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  // 1. Title Tag (Under 60 chars, optimized keyword spacing)
  title: 'Dental Clinic | Dr. Gautam Roy | Garia, Kalibazar',
  
  // 2. Meta Description (Under 160 chars, high keywords density)
  description: 'Painless, thoughtful dental care in Kalibazar, Garia by Dr. Gautam Roy. Book root canals, implants, whitening, and emergency appointments via WhatsApp.',
  
  generator: 'Dynoflix',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },

  // 3. Canonical Tag (Tells search crawlers this is the main URL format)
  alternates: {
    canonical: 'https://grdentalcare.co.in',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8fbfa',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
