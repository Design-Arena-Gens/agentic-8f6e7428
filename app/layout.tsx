import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GMIndia - Professional IT Solutions',
  description: 'Leading IT solutions provider offering cloud services, software development, cybersecurity, and digital transformation.',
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
