import { Tag, MapPin, UtensilsCrossed, Star, Sofa } from 'lucide-react'
import { lookingForItems } from '../data/mockData'

const iconMap = {
  Tag,
  MapPin,
  UtensilsCrossed,
  Star,
  Sofa,
}

export default function LookingForSection() {
  return (
    <section className="bg-page py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-h2 font-bold text-navy">What are you looking for?</h2>
          <p className="text-muted mt-2">Find the best option for your needs</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
          {lookingForItems.map((item, idx) => {
            const Icon = iconMap[item.icon]
            return (
              <div key={idx} className="border border-border-light rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:shadow-card-hover transition">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center ${item.bg}`}>
                  <Icon size={24} className={item.color} />
                </div>
                <h3 className="font-semibold text-navy text-[16px]">{item.title}</h3>
                <p className="text-muted text-[13px]">{item.subtitle}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
