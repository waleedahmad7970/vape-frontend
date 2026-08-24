import { Analytics } from '@vercel/analytics/next'
import { DM_Sans, Instrument_Serif } from 'next/font/google'
import { Providers } from '@/components/providers'
import './globals.css'

const bodyFont = DM_Sans({ subsets: ['latin'], variable: '--font-body' })
const displayFont = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-display' })

export const metadata = {
  title: 'Vapor/Room — Premium vape hardware and e-liquid',
  description: 'Shop curated vape hardware, e-liquid, disposables, coils, batteries, and accessories. Adults 21+ only.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport = {
  colorScheme: 'light',
  themeColor: '#fbfaf6',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        <Providers>{children}</Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
