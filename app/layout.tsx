import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Folio - Portfolio Builder',
  description: 'Domain-based portfolio builder. Drag, drop, and ship your portfolio on a subdomain.',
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