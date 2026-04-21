import '@/styles/globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-5xl">
          {children}
        </main>
        <footer className="bg-white border-t border-slate-200 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Google Scheduler. Built with Next.js
        </footer>
      </body>
    </html>
  )
}
