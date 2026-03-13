import './globals.css'
import { Inter } from 'next/font/google'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>

        <nav className="bg-blue-600 text-white p-4 flex gap-6">
          <Link href="/">CodeClub</Link>
          <Link href="/scratch">Scratch</Link>
          <Link href="/python">Python</Link>
          <Link href="/web">Web</Link>
        </nav>

        <main className="p-10">
          {children}
        </main>

      </body>
    </html>
  )
}