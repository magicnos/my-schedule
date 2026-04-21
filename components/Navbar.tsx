"use client"
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Calendar, LogIn, LayoutDashboard, Settings } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Utility for easier tailwind class management
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { label: 'トップ', href: '/', icon: Calendar },
    { label: '管理画面', href: '/admin', icon: LayoutDashboard },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-6 transition-transform">
                <Calendar className="text-white" size={20} />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900">Google Scheduler</span>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link 
                key={item.href}
                href={item.href} 
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                  pathname === item.href 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
            <div className="h-4 w-[1px] bg-slate-200 mx-2" />
            <Link 
              href="/admin/login" 
              className="flex items-center gap-1.5 text-sm font-semibold text-white bg-slate-900 px-4 py-2 rounded-lg hover:bg-slate-800 transition-all shadow-sm active:scale-95"
            >
              <LogIn size={16} />
              ログイン
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="p-2 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div 
        className={cn(
          "md:hidden fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-16 transition-all duration-300 ease-in-out origin-top",
          isOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0 pointer-events-none"
        )}
      >
        <div className="px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              onClick={() => setIsOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all",
                pathname === item.href 
                  ? "text-blue-600 bg-blue-50" 
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          ))}
          <div className="border-t border-slate-100 my-4" />
          <Link 
            href="/admin/login" 
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-xl text-base font-bold text-white bg-slate-900 shadow-md"
          >
            <LogIn size={20} />
            ログイン
          </Link>
        </div>
      </div>
    </nav>
  )
}
