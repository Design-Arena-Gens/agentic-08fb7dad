import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'BAVYA Pharmaceutical Inventory System',
  description: 'Comprehensive inventory and asset management for emergency healthcare services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
