import { useState } from 'react'
import { Star, MapPin, Heart, BadgeCheck, ChevronRight } from 'lucide-react'
import { hostels } from '../data/mockData'

export default function PopularHostels() {
  return (
    <section className="bg-surface-light py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-h2 font-bold text-navy">Popular Hostels Near Heritage</h2>
          <a href="#" className="text-link text-sm font-semibold flex items-center gap-1 hover:underline">
            View all <ChevronRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hostels.map((hostel, idx) => (
            <HostelCard key={idx} hostel={hostel} />
          ))}
        </div>
      </div>
    </section>
  )
}

function HostelCard({ hostel }) {
  const [liked, setLiked] = useState(false)

  return (
    <div className="bg-card rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 cursor-pointer">
      <div className="relative h-[180px]">
        <img src={hostel.image} alt={hostel.name} className="w-full h-full object-cover" />
        {hostel.verified && (
          <span className="absolute top-3 left-3 bg-success text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1">
            <BadgeCheck size={12} /> Student Verified
          </span>
        )}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card flex items-center justify-center shadow hover:scale-110 transition"
        >
          <Heart size={16} className={liked ? 'text-red-500 fill-red-500' : 'text-muted'} />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-semibold text-[17px] text-navy">{hostel.name}</h3>
        <div className="flex items-center gap-1 text-sm">
          <Star size={14} className="text-star fill-star" />
          <span className="font-semibold text-navy">{hostel.rating}</span>
          <span className="text-muted">({hostel.reviews} reviews)</span>
        </div>
        <div className="flex items-center gap-1 text-[13px] text-muted">
          <MapPin size={13} />
          {hostel.distance} from Heritage
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-[18px] font-bold text-navy">₹{hostel.price.toLocaleString()}</span>
          <span className="text-[13px] text-muted">/month</span>
        </div>
        <div className="flex gap-2 mt-1">
          <span className="bg-skyfill text-navy text-[11px] font-medium px-2.5 py-1 rounded-full">{hostel.sharing}</span>
          {hostel.food && (
            <span className="bg-success-light text-success-text text-[11px] font-medium px-2.5 py-1 rounded-full">Food Available</span>
          )}
        </div>
      </div>
    </div>
  )
}
