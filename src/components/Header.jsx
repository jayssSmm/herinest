import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Building2, Utensils, MapPin, Star, Repeat } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { navItems, popularTags } from '../data/mockData'

const iconMap = {
  Home,
  Building2,
  Utensils,
  MapPin,
  Star,
  Repeat,
}

export default function Header({ searchQuery, setSearchQuery, onSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  // The active item comes from the current URL, so it stays right on navigation and refresh.
  const isActive = (item) =>
    item.to === '/' ? pathname === '/' : !!item.to && (pathname === item.to || pathname.startsWith(`${item.to}/`))

  // Always close the mobile menu after navigating.
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch?.()
  }

  return (
    <header className="sticky top-0 z-50 bg-page border-b border-border-light">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="36" height="36" rx="8" className="fill-logo" />
            <path d="M9 20 L18 12 L27 20" stroke="#F5821F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="12" y="19" width="12" height="8" rx="1.5" fill="white" />
          </svg>
          <div className="flex flex-col">
            <span className="text-[22px] font-bold leading-none">
              <span className="text-navy">Heri</span>
              <span className="text-orange">Nest</span>
            </span>
            <span className="text-[11px] text-muted mt-0.5">Find Your Perfect Stay Near Heritage</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <Link
                key={item.label}
                to={item.to || '#'}
                aria-current={isActive(item) ? 'page' : undefined}
                className={`flex items-center gap-1.5 text-[15px] font-medium relative pb-1 ${
                  isActive(item) ? 'text-link' : 'text-navy hover:text-link'
                }`}
              >
                {Icon && <Icon size={16} />}
                {item.label}
                {isActive(item) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-brand-blue rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/login" className="hidden sm:block px-5 py-2.5 rounded-full border-[1.5px] border-brand-blue text-link font-medium text-sm hover:bg-skyfill">
            Login
          </Link>
          <Link to="/signup" className="hidden sm:block px-5 py-2.5 rounded-full bg-brand-blue text-white font-semibold text-sm hover:bg-brand-blue-hover">
            Sign Up
          </Link>
          <button type="button" aria-label="Toggle menu" aria-expanded={mobileOpen} className="md:hidden w-10 h-10 flex items-center justify-center" onClick={() => setMobileOpen(!mobileOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-page border-t border-border-light px-6 py-4 flex flex-col gap-3">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <Link key={item.label} to={item.to || '#'} onClick={() => setMobileOpen(false)} aria-current={isActive(item) ? 'page' : undefined} className={`flex items-center gap-2 text-[15px] font-medium ${isActive(item) ? 'text-link' : 'text-navy'}`}>
                {Icon && <Icon size={18} />}
                {item.label}
              </Link>
            )
          })}
          <div className="flex gap-3 mt-2">
            <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 text-center px-5 py-2.5 rounded-full border-[1.5px] border-brand-blue text-link font-medium text-sm">Login</Link>
            <Link to="/signup" onClick={() => setMobileOpen(false)} className="flex-1 text-center px-5 py-2.5 rounded-full bg-brand-blue text-white font-semibold text-sm">Sign Up</Link>
          </div>
        </div>
      )}
    </header>
  )
}
