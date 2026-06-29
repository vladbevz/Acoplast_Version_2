import type { Metadata } from 'next'
import { Barlow_Condensed, Inter } from 'next/font/google'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-barlow',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '900'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Acoplast Version 2 — Enseignes & Signalétique à Arles',
  description:
    'Spécialiste en enseignes lumineuses, signalétique, impression numérique, marquage de véhicules et décoration de magasins à Arles (13). SCOP depuis 2006. Devis gratuit sous 48h.',
  keywords: [
    'enseignes Arles',
    'signalétique Arles',
    'impression numérique Arles',
    'marquage véhicules Arles',
    'décoration magasin',
    'enseigne lumineuse 13',
    'communication visuelle Bouches-du-Rhône',
    'SCOP Arles',
  ],
  authors: [{ name: 'Acoplast Version 2' }],
  creator: 'Acoplast Version 2',
  publisher: 'Acoplast Version 2',
  metadataBase: new URL('https://acoplast-version2.fr'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Acoplast Version 2 — Enseignes & Signalétique à Arles',
    description:
      'Expert en communication visuelle : enseignes, signalétique, impression numérique, marquage de véhicules. SCOP fondée en 2006 à Arles.',
    url: 'https://acoplast-version2.fr',
    siteName: 'Acoplast Version 2',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Acoplast Version 2 — Communication visuelle à Arles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Acoplast Version 2 — Enseignes & Signalétique à Arles',
    description:
      'Expert en communication visuelle : enseignes, signalétique, impression numérique. SCOP depuis 2006 à Arles.',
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
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'Store'],
      '@id': 'https://acoplast-version2.fr/#business',
      name: 'Acoplast Version 2',
      alternateName: 'Acoplast V2',
      description:
        'Spécialiste en enseignes lumineuses, signalétique, impression numérique, marquage de véhicules et décoration de magasins à Arles.',
      url: 'https://acoplast-version2.fr',
      telephone: '+33490961738',
      email: 'acoplastversion2@orange.fr',
      foundingDate: '2006',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '1 Rue Nicolas Copernic, ZI Nord – BP 62011',
        addressLocality: 'Arles',
        postalCode: '13200',
        addressRegion: 'Bouches-du-Rhône',
        addressCountry: 'FR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 43.6766,
        longitude: 4.6278,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '18:00',
        },
      ],
      sameAs: ['https://www.facebook.com/acoplastversion2'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services Acoplast Version 2',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Enseignes murales & lumineuses' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Enseignes drapeaux & totems' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Signalétique intérieure' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Signalétique extérieure' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Impression numérique grand format' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Marquage de véhicules' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Décoration de magasins' } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://acoplast-version2.fr/#website',
      url: 'https://acoplast-version2.fr',
      name: 'Acoplast Version 2',
      publisher: { '@id': 'https://acoplast-version2.fr/#business' },
      inLanguage: 'fr-FR',
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${barlowCondensed.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-inter antialiased">{children}</body>
    </html>
  )
}
