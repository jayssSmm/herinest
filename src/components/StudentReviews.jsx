import { Star } from 'lucide-react'
import { reviews } from '../data/mockData'
import ReviewCard from './ReviewCard'

export default function StudentReviews() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-h3 font-bold text-navy">What Students Say</h3>
        <a href="#" className="text-link text-sm font-semibold hover:underline">View all reviews</a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {reviews.map((review, idx) => (
          <ReviewCard key={idx} review={review} />
        ))}
      </div>
    </div>
  )
}
