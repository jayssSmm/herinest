import { Star } from 'lucide-react'

export default function MessListItem({ mess }) {
  const tagClass = mess.type === 'Veg' ? 'bg-success-light text-success-text' : 'bg-orange-light text-orange'

  return (
    <div className="flex items-center gap-3 bg-card border border-border-light rounded-xl p-3 shadow-card hover:shadow-card-hover transition">
      <img src={mess.image} alt={mess.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-[15px] text-navy truncate">{mess.name}</h4>
        <p className="text-[13px] text-muted">Lunch ₹{mess.lunch} | Dinner ₹{mess.dinner}</p>
        <p className="text-[13px] text-muted">Monthly ₹{mess.monthly.toLocaleString()}</p>
      </div>
      <div className="text-right flex flex-col items-end gap-1 flex-shrink-0">
        <div className="flex items-center gap-1 text-sm">
          <Star size={14} className="text-star fill-star" />
          <span className="font-semibold text-navy">{mess.rating}</span>
          <span className="text-muted text-[13px]">({mess.reviews})</span>
        </div>
        <span className="text-[13px] text-muted">{mess.distance}</span>
        <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${tagClass}`}>{mess.type}</span>
      </div>
    </div>
  )
}
