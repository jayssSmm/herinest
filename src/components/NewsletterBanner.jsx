import { useState } from 'react'
import { Map, Play, Smartphone } from 'lucide-react'

export default function NewsletterBanner() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (regex.test(email)) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <section className="bg-surface-banner py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
        <div>
          <h3 className="text-white font-bold text-xl">Stay Updated</h3>
          <p className="text-blue-100/70 text-sm mb-4">Subscribe to get updates on new hostels, mess and best deals.</p>
          <form onSubmit={handleSubscribe} className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-full px-4 py-3 text-sm text-navy bg-card outline-none"
            />
            <button type="submit" className="bg-brand-blue text-white rounded-full px-6 py-3 text-sm font-semibold hover:bg-brand-blue-hover">
              Subscribe
            </button>
          </form>
          {subscribed && <p className="text-success text-sm mt-2">Thanks for subscribing!</p>}
        </div>

        <div>
          <h3 className="text-white font-bold text-lg">Download Our App</h3>
          <p className="text-blue-100/70 text-sm mb-3">Coming Soon on</p>
          <div className="flex gap-3 mb-4">
            <div className="bg-black rounded-lg px-4 py-2 flex items-center gap-2 text-white text-xs">
              <Play size={16} className="fill-white" /> Google Play
            </div>
            <div className="bg-black rounded-lg px-4 py-2 flex items-center gap-2 text-white text-xs">
              <Smartphone size={16} /> App Store
            </div>
          </div>
        </div>
      </div>

      <div className="absolute right-6 -bottom-4 w-40 hidden lg:block">
        <div className="bg-card rounded-[24px] border-4 border-gray-800 shadow-2xl p-2 w-32 mx-auto">
          <div className="bg-surface-hero rounded-[16px] h-48 overflow-hidden">
            <div className="p-3">
              <div className="text-navy font-bold text-xs">HeriNest</div>
              <div className="w-full h-20 bg-border-light rounded-lg mt-2" />
              <div className="flex gap-2 mt-2">
                <div className="w-1/2 h-8 bg-border-light rounded" />
                <div className="w-1/2 h-8 bg-brand-blue rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
