import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'AffByAI – Build Affiliate Sites in Minutes with AI',
  description: 'Generate complete affiliate sites with AI-powered content, SEO, and monetization. Build in minutes, not months.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="pt-16 flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
