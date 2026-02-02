import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'tast',
  description: 'tast',
  generator: 'tast',
}

export const fonts = {
  geist: _geist,
  geistMono: _geistMono,
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${_geist.className} ${_geistMono.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
