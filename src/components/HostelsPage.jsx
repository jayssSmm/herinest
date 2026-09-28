import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import Header from './Header'
import Footer from './Footer'
import { HostelCard, getAllHostels } from './PopularHostels'

export default function HostelsPage() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const all = useMemo(getAllHostels, [])

  const q = query.trim().toLowerCase()
  const visible = q
    ? all.filter((h) => [h.name, h.address, h.owner].some((f) => f?.toLowerCase().includes(q)))
    : all

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header searchQuery={query} setSearchQuery={setQuery} />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold text-navy">Hostels</h1>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative w-full sm:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or address"
                className="w-full bg-transparent pl-9 pr-4 py-2.5 rounded-full border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
              />
            </div>
            <Link
              to="/list-hostel"
              className="text-center bg-brand-blue text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-brand-blue-hover transition"
            >
              List your Hostel/Flat
            </Link>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8">
          {visible.length === 0 ? (
            <p className="text-center text-body py-12">
              {all.length === 0
                ? 'No hostels listed yet. Use "List your Hostel/Flat" to add one.'
                : 'No hostels match your search.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((hostel) => (
                <HostelCard key={hostel.id} hostel={hostel} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
