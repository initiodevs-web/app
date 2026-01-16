import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Ali Memon | Luxury Real Estate Dubai | RERA 57476',
  description: 'Your Gateway to Dubai\'s Most Exclusive Properties. Top 1% Dubai Realtor specializing in luxury villas, penthouses, and investment properties. RERA License: 57476',
  keywords: 'Dubai real estate, luxury properties Dubai, Ali Memon realtor, villas Dubai, penthouses Dubai, property investment',
  openGraph: {
    title: 'Ali Memon | Luxury Real Estate Dubai',
    description: 'Your Gateway to Dubai\'s Most Exclusive Properties',
    images: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
