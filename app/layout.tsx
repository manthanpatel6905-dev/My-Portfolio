import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '600'],
  display: 'swap',
})

const SITE_URL = 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Patel Manthan — Aspiring MERN Stack Developer',
    template: '%s | Patel Manthan',
  },
  description:
    'Portfolio of Patel Manthan, a BCA student and aspiring MERN stack developer.',
  keywords: [
    'Patel Manthan',
    'Full Stack Developer',
    'MERN Stack Developer',
    'React Developer',
    'Next.js',
    'BCA Student',
    'Web Developer',
    'Gujarat',
    'Portfolio',
  ],
  authors: [{ name: 'Patel Manthan' }],
  creator: 'Patel Manthan',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Patel Manthan — Aspiring MERN Stack Developer',
    description:
      'BCA student and aspiring MERN stack developer.',
    siteName: 'Patel Manthan Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Patel Manthan — Aspiring MERN Stack Developer',
    description:
      'BCA student and aspiring MERN stack developer.',
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4f1e8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${archivo.variable} ${jetbrains.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
