import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Map, ChevronRight } from 'lucide-react'
import { getAllHostels } from './PopularHostels'
import { getAllFood } from './FoodCard'
import MessListItem from './MessListItem'
import { HERITAGE } from '../utils/geo'
import { fakeRating } from '../utils/ratings'

// Only hostels that already have valid coordinates are shown (session listings without them are skipped).
const ownPoint = (h) => {
  const lat = parseFloat(h.latitude)
  const lng = parseFloat(h.longitude)
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null
}

// Same hostel pin as /map: blue, or bigger and orange when selected.
const pin = (selected) => {
  const s = selected ? 30 : 24
  return L.divIcon({
    className: '',
    iconSize: [s, s],
    iconAnchor: [s / 2, s * 1.207],
    html: `<div style="width:${s}px;height:${s}px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${selected ? '#F97316' : '#2563EB'};border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.4)"></div>`,
  })
}

// Same dot style as the "You" marker on /map, in navy for the campus.
const heritageIcon = L.divIcon({
  className: '',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  html: '<div style="width:18px;height:18px;border-radius:50%;background:#1E2A5B;border:3px solid #fff;box-shadow:0 0 0 4px rgba(30,42,91,.25)"></div>',
})

export default function ExploreMapSection() {
  const [map, setMap] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const mapEl = useRef(null)
  const markers = useRef(null)

  const located = useMemo(
    () => getAllHostels().map((hostel) => ({ hostel, point: ownPoint(hostel) })).filter((x) => x.point),
    [],
  )

  // Nearby Mess & Food: the first 3 entries (session listings with a menu, then food_seed),
  // each with the same stable rating the /review page shows for that id.
  const messes = useMemo(() => getAllFood().slice(0, 3).map((f) => ({ ...f, ...fakeRating(f.id) })), [])

  // ---- Create the Leaflet map once, centred on Heritage ----
  useEffect(() => {
    if (!mapEl.current) return
    const m = L.map(mapEl.current, { scrollWheelZoom: false }).setView([HERITAGE.lat, HERITAGE.lng], 14)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(m)
    L.marker([HERITAGE.lat, HERITAGE.lng], { icon: heritageIcon, keyboard: false })
      .addTo(m)
      .bindTooltip('Heritage Institute of Technology', { direction: 'top', offset: [0, -10] })
    markers.current = L.layerGroup().addTo(m)
    setMap(m)
    const ro = new ResizeObserver(() => m.invalidateSize())
    ro.observe(mapEl.current)
    return () => {
      ro.disconnect()
      m.remove()
      setMap(null)
    }
  }, [])

  // ---- Draw hostel pins (the selected one is bigger and orange) ----
  useEffect(() => {
    if (!map) return
    markers.current.clearLayers()
    located.forEach(({ hostel, point }) => {
      const selected = hostel.id === selectedId
      L.marker([point.lat, point.lng], { icon: pin(selected), zIndexOffset: selected ? 1000 : 0 })
        .addTo(markers.current)
        .bindTooltip(hostel.name, { direction: 'top', offset: [0, -28], permanent: selected })
        .on('click', () => setSelectedId(hostel.id))
    })
  }, [map, located, selectedId])

  // ---- Zoom so Heritage and all hostels fit ----
  useEffect(() => {
    if (!map) return
    const pts = [[HERITAGE.lat, HERITAGE.lng], ...located.map((x) => [x.point.lat, x.point.lng])]
    map.fitBounds(pts, { padding: [40, 40], maxZoom: 16 })
  }, [map, located])

  return (
    <section className="bg-page py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8">
        {/* Left: heading, map (fills the column height), legend */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-h3 font-bold text-navy">Explore Around You</h3>
          </div>

          <div className="relative flex-1 min-h-[340px]">
            {/* isolate keeps Leaflet's high z-index panes below the sticky header */}
            <div ref={mapEl} className="isolate absolute inset-0 rounded-2xl border border-border-light overflow-hidden" />
            <Link
              to="/map"
              className="absolute bottom-4 left-4 z-[500] bg-brand-blue text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-blue-hover"
            >
              <Map size={14} /> Open Full Map
            </Link>
          </div>

          <div className="flex flex-wrap gap-5 mt-3 text-sm text-body">
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-brand-blue" /> Hostels</span>
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-navy" /> Heritage Institute of Technology</span>
          </div>
        </div>

        {/* Right: same heading row, then the cards start level with the top of the map */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-h3 font-bold text-navy">Nearby Mess & Food</h3>
            <Link to="/food-mess" className="text-link text-sm font-semibold flex items-center gap-1 hover:underline">
              View all <ChevronRight size={14} />
            </Link>
          </div>

          <div className="flex flex-col gap-3 flex-1">
            {messes.map((mess) => (
              <MessListItem key={mess.id} mess={mess} className="flex-1" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}