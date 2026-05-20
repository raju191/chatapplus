import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.chatapplus.com'),
  title: 'ChatApp+ - Connect Instantly, Share Freely',
  description:
    'ChatApp+ is a next-generation messaging app built in India with real-time chat, stories, and end-to-end encryption. Download now on Google Play Store.',
  keywords: ['chat app', 'messaging', 'Indian messaging app', 'encrypted chat', 'ChatApp+', 'ChatApplus'],
  icons: {
    icon: [
      { url: '/logo.jpeg', type: 'image/jpeg' },
    ],
    shortcut: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
  openGraph: {
    title: 'ChatApp+ - Connect Instantly, Share Freely',
    description:
      'Next-generation messaging app built in India with real-time chat, stories, and end-to-end encryption.',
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
