import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { Castle, Crown, Phone, Mail, MapPin, Building2, Bed, Users, Bath, Tv, Upload, Save, Utensils } from 'lucide-react'
import { addSessionListing, compressImage, roomTypes } from '../utils/listings'

const uploadSections = [
  { label: 'UPLOAD IMAGE: WHOLE HOSTEL - Let\'s see the beast!', short: 'Whole hostel', icon: Building2 },
  { label: 'UPLOAD IMAGE: 1-BED ROOM - For the lone wolf', short: '1-bed room', icon: Bed },
  { label: 'UPLOAD IMAGE: 2-BED ROOM - The dynamic duo!', short: '2-bed room', icon: Users },
  { label: 'UPLOAD IMAGE: 3-BED ROOM - Triple Trouble!', short: '3-bed room', icon: Users },
  { label: 'UPLOAD IMAGE: TOILETS & FACILITIES - Clean or..?', short: 'Toilets & facilities', icon: Bath },
  { label: 'UPLOAD IMAGE: COMMON AREA - Where the magic happens!', short: 'Common area', icon: Tv },
]

const inputBase =
  'w-full bg-transparent rounded-lg border text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition'
const borderFor = (err) => (err ? 'border-red-500' : 'border-border-light')

const isNumber = (v) => /^\d+(\.\d+)?$/.test(v.trim())

const emptyPrices = () => ({
  single: { withFood: '', withoutFood: '' },
  double: { withFood: '', withoutFood: '' },
  triple: { withFood: '', withoutFood: '' },
})

function FieldError({ message }) {
  return message ? <p className="text-xs text-red-500 mt-1">{message}</p> : null
}

export default function ListHostel() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', owner: '', phone: '', email: '', address: '',
    prices: emptyPrices(),
    guestPrice: '', guestWithFood: true,
    foodOnly: '', rules: '',
  })
  const [photos, setPhotos] = useState({}) // { [slotIndex]: dataUrl }
  const [menu, setMenu] = useState('') // single optional menu image (dataUrl)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  const setPrice = (room, field) => (e) =>
    setForm((f) => ({ ...f, prices: { ...f.prices, [room]: { ...f.prices[room], [field]: e.target.value } } }))

  const handlePhoto = async (index, file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((er) => ({ ...er, photos: 'Please choose an image file.' }))
      return
    }
    try {
      const dataUrl = await compressImage(file)
      setPhotos((p) => ({ ...p, [index]: dataUrl }))
      setErrors((er) => ({ ...er, photos: undefined }))
    } catch {
      setErrors((er) => ({ ...er, photos: 'Could not read that image. Try another one.' }))
    }
  }

  // Menu photos need to stay readable, so they get a bigger size than the room photos.
  const handleMenu = async (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((er) => ({ ...er, menu: 'Please choose an image file.' }))
      return
    }
    try {
      setMenu(await compressImage(file, 1200, 0.6))
      setErrors((er) => ({ ...er, menu: undefined }))
    } catch {
      setErrors((er) => ({ ...er, menu: 'Could not read that image. Try another one.' }))
    }
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Hostel name is required.'
    if (!form.owner.trim()) e.owner = 'Owner name is required.'
    const phone = form.phone.replace(/[\s-]/g, '')
    if (!phone) e.phone = 'Phone number is required.'
    else if (!/^\d{10}$/.test(phone)) e.phone = 'Enter a valid 10-digit phone number.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email address.'
    if (!form.address.trim()) e.address = 'Address is required.'

    let anyPrice = false
    for (const { key } of roomTypes) {
      for (const field of ['withFood', 'withoutFood']) {
        const v = form.prices[key][field]
        if (v.trim()) {
          anyPrice = true
          if (!isNumber(v)) e[`${key}.${field}`] = 'Numbers only.'
        }
      }
    }
    if (!anyPrice) e.prices = 'Enter at least one room price.'
    if (form.guestPrice.trim() && !isNumber(form.guestPrice)) e.guestPrice = 'Numbers only.'
    if (form.foodOnly.trim() && !isNumber(form.foodOnly)) e.foodOnly = 'Numbers only.'
    return e
  }

  const handleSubmit = () => {
    setSubmitError('')
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      setSubmitError('Please fix the highlighted fields.')
      return
    }
    const clean = (o) => ({ withFood: o.withFood.trim(), withoutFood: o.withoutFood.trim() })
    const listing = {
      id: `session-${Date.now()}`,
      name: form.name.trim(),
      owner: form.owner.trim(),
      phone: form.phone.replace(/[\s-]/g, ''),
      email: form.email.trim(),
      address: form.address.trim(),
      photos: uploadSections
        .map((s, i) => (photos[i] ? { label: s.short, src: photos[i] } : null))
        .filter(Boolean),
      prices: {
        single: clean(form.prices.single),
        double: clean(form.prices.double),
        triple: clean(form.prices.triple),
      },
      guest: form.guestPrice.trim() ? { price: form.guestPrice.trim(), withFood: form.guestWithFood } : null,
      foodOnly: form.foodOnly.trim(),
      rules: form.rules.trim(),
      ...(menu ? { menu } : {}),
    }
    try {
      addSessionListing(listing)
    } catch {
      setSubmitError('Could not save the listing (browser storage is full). Try fewer or smaller photos.')
      return
    }
    navigate('/hostels')
  }

  const textField = (field, Icon, label, placeholder, type = 'text') => (
    <div>
      <label className="block text-sm font-semibold text-navy mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          <Icon size={20} />
        </span>
        <input
          type={type}
          value={form[field]}
          onChange={set(field)}
          placeholder={placeholder}
          className={`${inputBase} ${borderFor(errors[field])} pl-10 pr-4 py-2.5`}
        />
      </div>
      <FieldError message={errors[field]} />
    </div>
  )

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
                {textField('name', Castle, 'Give us your grand title!', 'Name of Hostel')}
                {textField('owner', Crown, 'Who calls the shots?', 'Owner Name')}
                {textField('phone', Phone, 'For sneaky text messages', 'Contact Details/Phone', 'tel')}
                {textField('email', Mail, 'Where do I send the cool spam?', 'Email ID', 'email')}
                {textField('address', MapPin, 'For the postman (is he a mythical creature?)', 'Address of Hostel')}
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-navy mb-6">2. Photo Safari</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {uploadSections.map((section, i) => (
                  <div key={section.label} className="bg-card rounded-xl border border-border-light p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-body">
                        <section.icon size={24} />
                      </span>
                      <span className="text-sm font-semibold text-navy leading-tight">{section.label}</span>
                    </div>
                    {photos[i] && (
                      <img src={photos[i]} alt={section.short} className="w-full h-28 object-cover rounded-lg mb-3" />
                    )}
                    <input
                      id={`photo-${i}`}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        handlePhoto(i, e.target.files[0])
                        e.target.value = ''
                      }}
                    />
                    <label
                      htmlFor={`photo-${i}`}
                      className="inline-flex items-center gap-2 bg-brand-blue text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-brand-blue-hover transition cursor-pointer"
                    >
                      <Upload size={14} />
                      {photos[i] ? 'Change Photo' : 'Upload Photo'}
                    </label>
                  </div>
                ))}

                <div className="bg-card rounded-xl border border-border-light p-4 sm:col-span-2">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-body">
                      <Utensils size={24} />
                    </span>
                    <span className="text-sm font-semibold text-navy leading-tight">
                      UPLOAD IMAGE: FOOD MENU - What's cooking? (optional, shows up under Food &amp; Mess)
                    </span>
                  </div>
                  {menu && <img src={menu} alt="Food menu" className="w-full max-h-64 object-contain rounded-lg mb-3 bg-skyfill" />}
                  <input
                    id="menu-photo"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      handleMenu(e.target.files[0])
                      e.target.value = ''
                    }}
                  />
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="menu-photo"
                      className="inline-flex items-center gap-2 bg-brand-blue text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-brand-blue-hover transition cursor-pointer"
                    >
                      <Upload size={14} />
                      {menu ? 'Change Menu' : 'Upload Menu'}
                    </label>
                    {menu && (
                      <button type="button" onClick={() => setMenu('')} className="text-xs font-semibold text-red-500 hover:underline">
                        Remove
                      </button>
                    )}
                  </div>
                  <FieldError message={errors.menu} />
                </div>
              </div>
              <FieldError message={errors.photos} />

              <div className="mt-6 bg-blue-50 dark:bg-skyfill/40 border border-blue-100 dark:border-border-light rounded-xl p-4">
                <p className="text-xs font-semibold text-navy mb-1">IMPORTANT NOTICE: All above-listed prices *INCLUDE* food (3 meals/day)! Let's get serious.</p>
                <p className="text-xs font-semibold text-navy mt-3">THE BIG FOOD QUESTION:</p>
                <p className="text-xs text-body mt-1">If they're just here for the chow, what's the damage?</p>
                <p className="text-xs text-gray-500 dark:text-muted mb-2">(Daily Food Price *Without* Room, all meals) <span className="font-semibold text-navy">[₹]</span></p>
                <input
                  type="text"
                  inputMode="numeric"
                  value={form.foodOnly}
                  onChange={set('foodOnly')}
                  placeholder="Daily food price (₹) - optional"
                  className={`${inputBase} ${borderFor(errors.foodOnly)} px-3 py-2`}
                />
                <FieldError message={errors.foodOnly} />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-navy mb-1">3. Cash is King (Pricing & Food Details)</h2>
              <p className="text-sm text-body mb-5">Pricing (Room + Food) - Select Your Option!</p>

              <div className="space-y-5">
                {roomTypes.map(({ key, label }) => (
                  <div key={key}>
                    <label className="block text-xs font-bold text-navy mb-2">{label.toUpperCase()} ROOM <span className="font-normal text-gray-500 dark:text-muted">(per person)</span></label>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={form.prices[key].withFood}
                          onChange={setPrice(key, 'withFood')}
                          placeholder="Enter Price With Food (₹)"
                          className={`${inputBase} ${borderFor(errors[`${key}.withFood`])} px-3 py-2`}
                        />
                        <FieldError message={errors[`${key}.withFood`]} />
                      </div>
                      <div>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={form.prices[key].withoutFood}
                          onChange={setPrice(key, 'withoutFood')}
                          placeholder="Enter Without Food (₹)"
                          className={`${inputBase} ${borderFor(errors[`${key}.withoutFood`])} px-3 py-2`}
                        />
                        <FieldError message={errors[`${key}.withoutFood`]} />
                      </div>
                    </div>
                  </div>
                ))}
                <FieldError message={errors.prices} />

                <div>
                  <label className="block text-xs font-bold text-navy mb-2">GUEST ROOM <span className="font-normal text-gray-500 dark:text-muted">(Optional) (per day)</span></label>
                  <div className="flex rounded-lg border border-border-light overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, guestWithFood: true }))}
                      className={`flex-1 py-2 text-xs font-semibold transition ${
                        form.guestWithFood ? 'bg-brand-blue text-white' : 'bg-card text-navy hover:bg-surface-light'
                      }`}
                    >
                      Price With Food
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, guestWithFood: false }))}
                      className={`flex-1 py-2 text-xs font-semibold transition border-l border-border-light ${
                        !form.guestWithFood ? 'bg-brand-blue text-white' : 'bg-card text-navy hover:bg-surface-light'
                      }`}
                    >
                      Price Without Food
                    </button>
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={form.guestPrice}
                    onChange={set('guestPrice')}
                    placeholder="Guest room price per day (₹)"
                    className={`${inputBase} ${borderFor(errors.guestPrice)} px-3 py-2 mt-2`}
                  />
                  <FieldError message={errors.guestPrice} />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">Other Cool Stuff we should know?</label>
                  <textarea
                    value={form.rules}
                    onChange={set('rules')}
                    placeholder="Specific House Rules (or just common sense?)"
                    rows={4}
                    className={`${inputBase} border-border-light px-4 py-3 resize-none`}
                  />
                </div>

                {submitError && <p className="text-sm text-red-500 font-medium">{submitError}</p>}

                <button
                  type="button"
                  onClick={handleSubmit}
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
