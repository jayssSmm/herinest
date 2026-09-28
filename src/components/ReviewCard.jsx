import { Star } from 'lucide-react'

export default function ReviewCard({ review }) {
  return (
    <div className="bg-card rounded-2xl border border-border-light p-5 shadow-card">
      <div className="flex items-center gap-3 mb-2">
        <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
        <div>
          <h4 className="font-semibold text-navy text-[15px]">{review.name}</h4>
          <p className="text-muted text-[13px]">{review.course}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm mb-2">
        <Star size={14} className="text-star fill-star" />
        <span className="font-semibold text-navy">{review.rating}</span>
      </div>
      <p className="text-[14px] text-body leading-relaxed">{review.text}</p>
    </div>
  )
}
