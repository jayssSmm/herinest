import { useNavigate } from 'react-router-dom'
import { Search, BadgeCheck, Home, Utensils, MapPin } from 'lucide-react'
import { popularTags } from '../data/mockData'

export default function Hero({ searchQuery, setSearchQuery }) {
  const navigate = useNavigate()

  // Searching happens on the Hostels page, which reads the text from ?q=
  const onSearch = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    navigate(q ? `/hostels?q=${encodeURIComponent(q)}` : '/hostels')
  }

  return (
    <section className="bg-surface-hero py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-12 items-center">
        <div className="flex flex-col gap-5">
          <h1 className="text-[40px] leading-[1.15] font-extrabold text-navy">
            New to HeriNest?<br />
            Find your hostel.<br />
            Find your mess.
          </h1>
          <p className="text-base text-body">Know the price before you move in.</p>

          <form onSubmit={onSearch} className="bg-card rounded-2xl shadow-card flex items-center p-2 gap-2 max-w-xl">
            <Search className="text-muted ml-3" size={20} />
            <input
              type="text"
              placeholder="Search hostel, mess, area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm text-navy placeholder:text-muted py-2"
            />
            <button type="submit" className="bg-brand-blue text-white rounded-xl px-5 py-3 flex items-center gap-2 text-sm font-semibold hover:bg-brand-blue-hover">
              <Search size={16} />
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted text-[13px]">Popular:</span>
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className="bg-skyfill text-navy text-[13px] font-medium px-4 py-1.5 rounded-full hover:bg-skyfill-hover transition"
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 bg-success-light text-success-text text-[13px] font-medium px-4 py-2 rounded-full w-fit">
            <BadgeCheck size={16} />
            Verified by Heritage Students
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative rounded-card overflow-hidden shadow-card bg-gray-200">
            <img
              src="/hero.jpeg"
              alt="Modern hostel building exterior"
              className="w-full h-[480px] object-cover dark:brightness-90"
            />
          </div>
          <div className="absolute top-4 left-4 bg-card rounded-full shadow-card px-4 py-2 flex items-center gap-2 text-sm font-medium text-navy">
            <Home size={16} /> Best Hostels
          </div>
          <div className="absolute top-1/3 -right-4 bg-card rounded-full shadow-card px-4 py-2 flex items-center gap-2 text-sm font-medium text-navy">
            <Utensils size={16} /> Affordable Food
          </div>
          <div className="absolute bottom-6 right-6 bg-card rounded-full shadow-card px-4 py-2 flex items-center gap-2 text-sm font-medium text-navy">
            <MapPin size={16} /> Near Campus
          </div>
        </div>
        <div className="relative lg:hidden">
          <div className="relative rounded-card overflow-hidden shadow-card bg-gray-200">
            <img
              src="/hero.jpeg"
              alt="Modern hostel building exterior"
              className="w-full h-[320px] object-cover dark:brightness-90"
            />
          </div>
          <div className="absolute top-4 left-4 bg-card rounded-full shadow-card px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium text-navy">
            <Home size={14} /> Best Hostels
          </div>
          <div className="absolute top-1/3 -right-2 bg-card rounded-full shadow-card px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium text-navy">
            <Utensils size={14} /> Affordable Food
          </div>
          <div className="absolute bottom-4 right-4 bg-card rounded-full shadow-card px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium text-navy">
            <MapPin size={14} /> Near Campus
          </div>
        </div>
      </div>
    </section>
  )
}
