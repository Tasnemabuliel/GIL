import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GILIMESIKA - מערכת הקורס',
  description: 'מערכת קורסים דמו להצגת חוויית הלמידה',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
