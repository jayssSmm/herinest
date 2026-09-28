import { useState } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { Castle, Crown, Phone, Mail, MapPin, Building2, Bed, Users, Bath, Tv, Upload, Save, IndianRupee } from 'lucide-react'

const iconMap = {
  Castle,
  Crown,
  Phone,
  Mail,
  MapPin,
  Building2,
  Bed,
  Users,
  Bath,
  Tv,
}

const uploadSections = [
  { label: 'UPLOAD IMAGE: WHOLE HOSTEL - Let\'s see the beast!', icon: Building2 },
  { label: 'UPLOAD IMAGE: 1-BED ROOM - For the lone wolf', icon: Bed },
  { label: 'UPLOAD IMAGE: 2-BED ROOM - The dynamic duo!', icon: Users },
  { label: 'UPLOAD IMAGE: 3-BED ROOM - Triple Trouble!', icon: Users },
  { label: 'UPLOAD IMAGE: TOILETS & FACILITIES - Clean or..?', icon: Bath },
  { label: 'UPLOAD IMAGE: COMMON AREA - Where the magic happens!', icon: Tv },
]

export default function ListHostel() {
  const [guestRoomOption, setGuestRoomOption] = useState('withFood')

  return (
    <div className="min-h-screen bg-page relative">
      <ThemeToggle className="absolute top-4 right-4 z-20 bg-card" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-navy mb-8">List Your Hostel</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-navy mb-6">1. Hostel Identity & Contacts</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">Give us your grand title!</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                      <Castle size={20} />
                    </span>
                    <input
                      type="text"
                      placeholder="Name of Hostel"
                      className="w-full bg-transparent pl-10 pr-4 py-2.5 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">Who calls the shots?</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                      <Crown size={20} />
                    </span>
                    <input
                      type="text"
                      placeholder="Ownner Name"
                      className="w-full bg-transparent pl-10 pr-4 py-2.5 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">For sneaky text messages</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                      <Phone size={20} />
                    </span>
                    <input
                      type="tel"
                      placeholder="Contact Details/Phone"
                      className="w-full bg-transparent pl-10 pr-4 py-2.5 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">Where do I send the cool spam?</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                      <Mail size={20} />
                    </span>
                    <input
                      type="email"
                      placeholder="Email ID"
                      className="w-full bg-transparent pl-10 pr-4 py-2.5 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">For the postman (is he a mythical creature?)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                      <MapPin size={20} />
                    </span>
                    <input
                      type="text"
                      placeholder="Address of Hostel"
                      className="w-full bg-transparent pl-10 pr-4 py-2.5 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-navy mb-6">2. Photo Safari</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {uploadSections.map((section) => (
                  <div key={section.label} className="bg-card rounded-xl border border-border-light p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-body">
                        <section.icon size={24} />
                      </span>
                      <span className="text-sm font-semibold text-navy leading-tight">{section.label}</span>
                    </div>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 bg-brand-blue text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-brand-blue-hover transition"
                    >
                      <Upload size={14} />
                      Upload Photo
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-blue-50 dark:bg-skyfill/40 border border-blue-100 dark:border-border-light rounded-xl p-4">
                <p className="text-xs font-semibold text-navy mb-1">IMPORTANT NOTICE: All above-listed prices *INCLUDE* food (3 meals/day)! Let's get serious.</p>
                <p className="text-xs font-semibold text-navy mt-3">THE BIG FOOD QUESTION:</p>
                <p className="text-xs text-body mt-1">If they're just here for the chow, what's the damage?</p>
                <p className="text-xs text-gray-500 dark:text-muted">(Daily Food Price *Without* Room, all meals) <span className="font-semibold text-navy">[₹]</span></p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-navy mb-1">3. Cash is King (Pricing with Food)</h2>
              <p className="text-sm text-body mb-4">For the "I don't play well with others" type (Price with Food)</p>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Single Room</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-border-light text-sm text-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-card">
                    <option>With Food</option>
                    <option>Without Food</option>
                  </select>
                </div>
                <p className="text-xs text-gray-500 dark:text-muted">(All prices are per person)</p>
                
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Single Room</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-border-light text-sm text-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-card">
                    <option>With Food</option>
                    <option>Without Food</option>
                  </select>
                </div>
                <p className="text-xs text-gray-500 dark:text-muted">(All prices are per person)</p>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-navy mb-1">3. Cash is King (Pricing & Food Details)</h2>
              <p className="text-sm text-body mb-5">Pricing (Room + Food) - Select Your Option!</p>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-navy mb-2">SINGLE ROOM <span className="font-normal text-gray-500 dark:text-muted">(per person)</span></label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Enter Price With Food (₹)"
                      className="w-full bg-transparent px-3 py-2 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
                    />
                    <input
                      type="text"
                      placeholder="Enter Without Food (₹)"
                      className="w-full bg-transparent px-3 py-2 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy mb-2">DOUBLE ROOM <span className="font-normal text-gray-500 dark:text-muted">(per person)</span></label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Enter Price With Food (₹)"
                      className="w-full bg-transparent px-3 py-2 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
                    />
                    <input
                      type="text"
                      placeholder="Enter Without Food (₹)"
                      className="w-full bg-transparent px-3 py-2 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy mb-2">TRIPLE ROOM <span className="font-normal text-gray-500 dark:text-muted">(per person)</span></label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Enter Price With Food (₹)"
                      className="w-full bg-transparent px-3 py-2 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
                    />
                    <input
                      type="text"
                      placeholder="Enter Without Food (₹)"
                      className="w-full bg-transparent px-3 py-2 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy mb-2">GUEST ROOM <span className="font-normal text-gray-500 dark:text-muted">(Optional) (per day)</span></label>
                  <div className="flex rounded-lg border border-border-light overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setGuestRoomOption('withFood')}
                      className={`flex-1 py-2 text-xs font-semibold transition ${
                        guestRoomOption === 'withFood'
                          ? 'bg-brand-blue text-white'
                          : 'bg-card text-navy hover:bg-surface-light'
                      }`}
                    >
                      Price With Food
                    </button>
                    <button
                      type="button"
                      onClick={() => setGuestRoomOption('withoutFood')}
                      className={`flex-1 py-2 text-xs font-semibold transition border-l border-border-light ${
                        guestRoomOption === 'withoutFood'
                          ? 'bg-brand-blue text-white'
                          : 'bg-card text-navy hover:bg-surface-light'
                      }`}
                    >
                      Price Without Food
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">Other Cool Stuff we should know?</label>
                  <textarea
                    placeholder="Specific House Rules (or just common sense?)"
                    rows={4}
                    className="w-full bg-transparent px-4 py-3 rounded-lg border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue resize-none"
                  />
                </div>

                <button
                  type="button"
                  className="w-full bg-brand-blue text-white font-semibold text-sm py-3 rounded-full hover:bg-brand-blue-hover transition flex items-center justify-center gap-2"
                >
                  <Save size={18} />
                  Save and Publish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
