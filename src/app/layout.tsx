import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { WhatsAppButton } from '@/components/WhatsAppButton'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nova Dental - Centre dentaire spécialisé en esthétique dentaire',
  description: 'Centre dentaire spécialisé en esthétique dentaire et en traitement ODF, soins dentaires, et prothèse. Frange maritime en face hôtel Santa Cruz.',
  keywords: 'dentiste, esthétique dentaire, traitement ODF, soins dentaires, prothèse, Oran, centre dentaire, Nova Dental',
  authors: [{ name: 'Nova Dental' }],
  creator: 'Nova Dental',
  publisher: 'Nova Dental',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://novadental-center.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Nova Dental - Centre dentaire spécialisé en esthétique dentaire',
    description: 'Centre dentaire spécialisé en esthétique dentaire et en traitement ODF, soins dentaires, et prothèse. Frange maritime en face hôtel Santa Cruz.',
    url: 'https://novadental-center.com',
    siteName: 'Nova Dental',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nova Dental - Centre dentaire spécialisé en esthétique dentaire',
      },
    ],
    locale: 'fr_DZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nova Dental - Centre dentaire spécialisé en esthétique dentaire',
    description: 'Centre dentaire spécialisé en esthétique dentaire et en traitement ODF, soins dentaires, et prothèse. Frange maritime en face hôtel Santa Cruz.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} bg-gradient-elegant min-h-screen`}>
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
        <WhatsAppButton />
      </body>
    </html>
  )
} 