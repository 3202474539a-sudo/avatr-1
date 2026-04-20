import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AVATR | Global Model Display',
  description: 'AVATR full model display: 06, 06T, 07, 11, 12, 011, 012. Premium intelligent electric vehicles for overseas export. Contact for cooperation.',
  keywords: ['AVATR', 'Electric Vehicle', 'EV', 'Smart Car', 'Premium EV', 'AVATR 11', 'AVATR 12', 'AVATR 06', 'AVATR 07', 'Export'],
  authors: [{ name: 'AVATR' }],
  creator: 'AVATR',
  publisher: 'AVATR',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://avatr.com',
    siteName: 'AVATR',
    title: 'AVATR | Global Model Display',
    description: 'AVATR full model display - Premium intelligent electric vehicles for overseas export',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AVATR | Global Model Display',
    description: 'AVATR full model display - Premium intelligent electric vehicles',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-white">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
