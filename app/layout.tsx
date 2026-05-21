import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: 'Akanksha | Digital Marketing Portfolio',
  description: 'Passionate digital marketer specializing in SEO, Google Ads, Meta Ads, and data-driven growth strategies. View my portfolio and case studies.',
  keywords: ['Digital Marketing', 'SEO', 'Google Ads', 'Meta Ads', 'Content Marketing', 'Analytics'],
  authors: [{ name: 'Akanksha' }],
  openGraph: {
    title: 'Akanksha | Digital Marketing Portfolio',
    description: 'Passionate digital marketer specializing in SEO, Google Ads, Meta Ads, and data-driven growth strategies.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akanksha | Digital Marketing Portfolio',
    description: 'Passionate digital marketer specializing in SEO, Google Ads, Meta Ads, and data-driven growth strategies.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f7ff' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1625' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
