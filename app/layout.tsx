import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zen Rubik\'s Cube',
  description: 'A soothing, soul-calming 3D Rubik\'s Cube animation',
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
