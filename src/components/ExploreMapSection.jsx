import { Link } from 'react-router-dom'
import { MapPin, Map, ChevronRight } from 'lucide-react'
import { messes } from '../data/mockData'
import MessListItem from './MessListItem'

export default function ExploreMapSection() {
  return (
    <section className="bg-page py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8">
        <div>
          <h3 className="text-h3 font-bold text-navy">Explore Around You</h3>
          <div className="flex flex-wrap gap-5 my-4 text-sm text-body">
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-brand-blue" /> Hostels</span>
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-success" /> Mess & Food</span>
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-orange" /> PG</span>
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-purple" /> Tiffin Service</span>
          </div>

          <div className="relative h-[320px] rounded-2xl bg-gray-100 dark:bg-surface-light border border-border-light overflow-hidden">
            <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9CA3AF" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <MapPin size={32} className="text-navy fill-navy" />
              <div className="bg-card rounded-lg shadow-card px-3 py-1.5 text-xs font-semibold text-navy mt-1 whitespace-nowrap">
                Heritage Institute of Technology
              </div>
            </div>

            <MapPin size={20} className="absolute top-[20%] left-[25%] text-brand-blue fill-brand-blue" />
            <MapPin size={18} className="absolute top-[30%] right-[20%] text-success fill-success" />
            <MapPin size={16} className="absolute bottom-[25%] left-[15%] text-orange fill-orange" />
            <MapPin size={18} className="absolute top-[15%] right-[30%] text-purple fill-purple" />
            <MapPin size={16} className="absolute bottom-[35%] right-[15%] text-brand-blue fill-brand-blue" />
            <MapPin size={18} className="absolute top-[45%] left-[75%] text-success fill-success" />

            <Link to="/map" className="absolute bottom-4 left-4 bg-brand-blue text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-blue-hover">
              <Map size={14} /> Open Full Map
            </Link>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-h3 font-bold text-navy">Nearby Mess & Food</h3>
            <a href="#" className="text-link text-sm font-semibold flex items-center gap-1 hover:underline">
              View all <ChevronRight size={14} />
            </a>
          </div>

          <div className="flex flex-col gap-3 mt-4">
            {messes.map((mess, idx) => (
              <MessListItem key={idx} mess={mess} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
