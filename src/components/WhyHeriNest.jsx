import { ShieldCheck, Users, BadgePercent, Clock } from 'lucide-react'
import { whyItems } from '../data/mockData'

const iconMap = {
  ShieldCheck,
  Users,
  BadgePercent,
  Clock,
}

export default function WhyHeriNest() {
  return (
    <div>
      <h3 className="text-h3 font-bold text-navy">Why HeriNest?</h3>
      <div className="grid grid-cols-2 gap-6 mt-6">
        {whyItems.map((item, idx) => {
          const Icon = iconMap[item.icon]
          return (
            <div key={idx} className="flex flex-col gap-2">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${item.bg}`}>
                <Icon size={22} className={item.color} />
              </div>
              <h4 className="font-semibold text-navy text-[15px]">{item.title}</h4>
              <p className="text-muted text-[13px]">{item.subtitle}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
