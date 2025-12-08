import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Building Code Academy - Coming Soon',
  description: 'Master building code through interactive, scenario-based learning. Join the waitlist to be notified when we launch.',
  openGraph: {
    title: 'Building Code Academy - Coming Soon',
    description: 'Master building code through interactive, scenario-based learning',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

