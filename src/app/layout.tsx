import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SSR task 3',
  description: 'Server Component',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}

