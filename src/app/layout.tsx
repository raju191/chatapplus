import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'ChatApplus - Connect Instantly, Share Freely',
  description:
    'ChatApplus is a next-generation messaging app with real-time chat, HD video calls, stories, and end-to-end encryption. Stay connected securely.',
  keywords: ['chat app', 'messaging', 'video calls', 'encrypted chat', 'ChatApplus'],
  icons: {
    icon: [
      { url: '/logo.jpeg', type: 'image/jpeg' },
    ],
    shortcut: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
  openGraph: {
    title: 'ChatApplus - Connect Instantly, Share Freely',
    description:
      'Next-generation messaging with real-time chat, stories, HD video calls, and end-to-end encryption.',
    type: 'website',
    images: ['/logo.jpeg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="min-h-screen bg-slate-950 antialiased">{children}</body>
    </html>
  )
}
