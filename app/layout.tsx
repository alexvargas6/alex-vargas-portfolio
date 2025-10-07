// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const SITE_URL = 'https://alex-vargas.mx'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Alex Vargas',
    template: '%s | Alex Vargas',
  },
  description:
    'Desarrollador de software fullstack. Laravel, .NET, React/Vue; migraciones de sistemas, SP/triggers y plataformas web.',
  keywords: [
    'Alex Vargas', 'Manuel Vargas', 'Desarrollador Laravel', 'Fullstack',
    'PHP', 'Laravel', '.NET', 'React', 'Vue', 'SQL Server', 'MySQL', 'REST APIs', 'Migraciones'
  ],
  authors: [{ name: 'Manuel (Alex) Vargas', url: SITE_URL }],
  creator: 'Alex Vargas',
  publisher: 'Alex Vargas',
  category: 'technology',
  alternates: { canonical: '/' },
  applicationName: 'Alex Vargas – Portafolio',
  icons: {
    icon: [{ url: '/68472343.jpg', type: 'image/jpeg' }],
    apple: [{ url: '/68472343.jpg' }],
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'Alex Vargas – Desarrollador de Software Fullstack',
    description:
      'Fullstack con foco en Laravel. Migraciones de legacy a REST, SP/triggers, front con React/Vue.',
    siteName: 'Alex Vargas',
    images: [{ url: '/68472343.jpg', width: 1200, height: 630, alt: 'Alex Vargas – Portafolio' }],
    locale: 'es_MX',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Vargas – Desarrollador de Software Fullstack',
    description:
      'Laravel, .NET, React/Vue. Migraciones de sistemas, SP/triggers y plataformas web.',
    images: ['/68472343.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0f14' },
  ],
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b0f14',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
       <head>
        <meta
          name="openai-domain-verification"
          content="dv-URI6ci3j8xK0El0iE9T63leK"
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Alex (Manuel) Vargas',
              url: SITE_URL,
              jobTitle: 'Desarrollador de Software Fullstack',
              sameAs: [
                'https://www.linkedin.com/in/manuel-alejandro-vargas-749047212',
                'https://github.com/alexvargas6'
              ],
              homeLocation: {
                '@type': 'Place',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Mérida',
                  addressRegion: 'Yucatán',
                  addressCountry: 'MX'
                }
              }
            }),
          }}
        />
      </body>
    </html>
  )
}
