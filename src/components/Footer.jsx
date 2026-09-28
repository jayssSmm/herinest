import { Link } from 'react-router-dom'
import { Instagram, Facebook, Youtube, Linkedin } from 'lucide-react'
import { footerLinks } from '../data/mockData'

const socialIcons = {
  Instagram: { icon: Instagram, class: 'bg-gradient-to-tr from-pink-500 to-orange-400' },
  Facebook: { icon: Facebook, class: 'bg-blue-600' },
  Youtube: { icon: Youtube, class: 'bg-red-600' },
  Linkedin: { icon: Linkedin, class: 'bg-blue-700' },
}

// Quick links that already have a page.
const quickLinkRoutes = { Home: '/', Hostels: '/hostels', 'Food & Mess': '/food-mess', Reviews: '/review', Map: '/map' }

export default function Footer() {
  return (
    <footer className="bg-page pt-12 pb-6 border-t border-border-light">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8 pb-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="36" height="36" rx="8" className="fill-logo" />
              <path d="M9 20 L18 12 L27 20" stroke="#F5821F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="12" y="19" width="12" height="8" rx="1.5" fill="white" />
            </svg>
            <span className="text-[22px] font-bold">
              <span className="text-navy">Heri</span>
              <span className="text-orange">Nest</span>
            </span>
          </div>
          <p className="text-muted text-sm">Find Your Perfect Stay Near Heritage</p>
          <p className="text-muted text-sm mt-1">A platform by Heritage students, for Heritage students.</p>
        </div>

        <div>
          <h4 className="font-semibold text-navy mb-3 text-[15px]">Quick Links</h4>
          <ul className="flex flex-col gap-2 text-sm text-body">
            {footerLinks.quickLinks.map((link) => (
              <li key={link}>
                {quickLinkRoutes[link] ? (
                  <Link to={quickLinkRoutes[link]} className="hover:text-link">{link}</Link>
                ) : (
                  <a href="#" className="hover:text-link">{link}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-navy mb-3 text-[15px]">For Students</h4>
          <ul className="flex flex-col gap-2 text-sm text-body">
            {footerLinks.forStudents.map((link) => (
              <li key={link}><a href="#" className="hover:text-link">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-navy mb-3 text-[15px]">Legal</h4>
          <ul className="flex flex-col gap-2 text-sm text-body">
            {footerLinks.legal.map((link) => (
              <li key={link}><a href="#" className="hover:text-link">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-navy mb-3 text-[15px]">Follow Us</h4>
          <div className="flex gap-3 mt-2">
            {Object.entries(socialIcons).map(([name, { icon: Icon, class: cls }]) => (
              <a key={name} href="#" className={`w-9 h-9 rounded-full flex items-center justify-center text-white ${cls}`}>
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border-light pt-4 text-center text-xs text-muted">
        © 2025 HeriNest. All rights reserved.
      </div>
    </footer>
  )
}
