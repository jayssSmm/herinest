import { Star, ImageOff } from 'lucide-react'

// One row in the home page's "Nearby Mess & Food" list. `mess` is a food_seed entry
// (or a session listing) plus rating/reviews; the image is that entry's own menu photo.
export default function MessListItem({ mess, className = '' }) {
  const tagClass = mess.type === 'Veg' ? 'bg-success-light text-success-text' : 'bg-orange-light text-orange'

  return (
    <div className={`flex items-center gap-3 bg-card border border-border-light rounded-xl p-3 shadow-card hover:shadow-card-hover transition ${className}`}>
      {mess.menu ? (
        <img src={mess.menu} alt={`${mess.name} - menu`} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
      ) : (
        <div className="w-16 h-16 rounded-lg bg-skyfill flex items-center justify-center text-muted flex-shrink-0">
          <ImageOff size={20} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-[15px] text-navy truncate">{mess.name}</h4>
        {mess.foodOnly && (
          <p className="text-[13px] text-muted">Food only ₹{Number(mess.foodOnly).toLocaleString('en-IN')}/day</p>
        )}
      </div>
      <div className="text-right flex flex-col items-end gap-1 flex-shrink-0">
        <div className="flex items-center gap-1 text-sm">
          <Star size={14} className="text-star fill-star" />
          <span className="font-semibold text-navy">{mess.rating.toFixed(1)}</span>
          <span className="text-muted text-[13px]">({mess.reviews})</span>
        </div>
        {mess.type && (
          <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${tagClass}`}>{mess.type}</span>
        )}
      </div>
    </div>
  )
}