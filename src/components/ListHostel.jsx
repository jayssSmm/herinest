import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { Castle, Crown, Phone, Mail, MapPin, Building2, Bed, Users, Bath, Tv, Upload, Save, Utensils, ImagePlus, X } from 'lucide-react'
import { addSessionListing, compressImage, roomTypes } from '../utils/listings'

const uploadSections = [
  { title: 'Whole hostel', hint: "Let's see the beast!", short: 'Whole hostel', icon: Building2 },
  { title: '1-bed room', hint: 'For the lone wolf', short: '1-bed room', icon: Bed },
  { title: '2-bed room', hint: 'The dynamic duo', short: '2-bed room', icon: Users },
  { title: '3-bed room', hint: 'Triple trouble', short: '3-bed room', icon: Users },
  { title: 'Toilets & facilities', hint: 'Clean or..?', short: 'Toilets & facilities', icon: Bath },
  { title: 'Common area', hint: 'Where the magic happens', short: 'Common area', icon: Tv },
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

function Section({ step, title, subtitle, children }) {
  return (
    <section className="bg-card rounded-2xl border border-border-light shadow-card p-5 sm:p-7">
      <div className="flex items-start gap-3 mb-6">
        <span className="shrink-0 w-8 h-8 rounded-full bg-skyfill text-link text-sm font-bold flex items-center justify-center">{step}</span>
        <div>
          <h2 className="text-lg font-bold text-navy leading-8">{title}</h2>
          {subtitle && <p className="text-sm text-body -mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

function Money({ value, onChange, placeholder, error, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm">₹</span>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`${inputBase} ${borderFor(error)} pl-7 pr-2 py-2.5`}
      />
    </div>
  )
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

  const textField = (field, Icon, label, hint, placeholder, type = 'text') => (
    <div>
      <label className="block text-sm font-semibold text-navy mb-1">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          <Icon size={18} />
        </span>
        <input
          type={type}
          value={form[field]}
          onChange={set(field)}
          placeholder={placeholder}
          aria-invalid={!!errors[field]}
          className={`${inputBase} ${borderFor(errors[field])} pl-10 pr-4 py-2.5`}
        />
      </div>
      {errors[field] ? <FieldError message={errors[field]} /> : <p className="text-xs text-muted mt-1">{hint}</p>}
    </div>
  )

  const uploadButton = 'inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full cursor-pointer transition'

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy">List your Hostel/Flat</h1>
          <p className="text-body text-sm mt-1">Fill in the details below. Your listing shows up on the Hostels page as soon as you publish it.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 items-start">
          {/* ---------- Left column ---------- */}
          <div className="space-y-6">
            <Section step="1" title="Hostel details" subtitle="Who you are and how students can reach you.">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">
                {textField('name', Castle, 'Hostel name', 'Give it a grand title.', 'e.g. Heritage Boys Hostel')}
                {textField('owner', Crown, 'Owner name', 'Who calls the shots?', 'Full name')}
                {textField('phone', Phone, 'Phone number', '10 digits, no country code.', '98XXXXXXXX', 'tel')}
                {textField('email', Mail, 'Email', 'Where enquiries will be sent.', 'you@example.com', 'email')}
                <div className="sm:col-span-2">{textField('address', MapPin, 'Address', 'For the postman (is he a mythical creature?)', 'Street, area, city, PIN')}</div>
              </div>
            </Section>

            <Section step="2" title="Photos" subtitle="Add a photo for each spot you have. All optional, but listings with photos get noticed.">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {uploadSections.map((section, i) => (
                  <div key={section.title}>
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
                    {photos[i] ? (
                      <div className="relative group aspect-[4/3] rounded-xl overflow-hidden border border-border-light">
                        <img src={photos[i]} alt={section.short} className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 inset-x-0 bg-black/55 text-white text-xs font-medium px-3 py-1.5">{section.title}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${section.short} photo`}
                          onClick={() => setPhotos((p) => { const n = { ...p }; delete n[i]; return n })}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
                        >
                          <X size={14} />
                        </button>
                        <label htmlFor={`photo-${i}`} className={`${uploadButton} absolute top-2 left-2 bg-white/90 text-navy hover:bg-white`}>
                          Change
                        </label>
                      </div>
                    ) : (
                      <label
                        htmlFor={`photo-${i}`}
                        className="aspect-[4/3] rounded-xl border-2 border-dashed border-border-light hover:border-brand-blue hover:bg-skyfill/40 transition cursor-pointer flex flex-col items-center justify-center text-center px-2 gap-1"
                      >
                        <section.icon size={22} className="text-muted" />
                        <span className="text-sm font-semibold text-navy leading-tight">{section.title}</span>
                        <span className="text-xs text-muted">{section.hint}</span>
                        <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-link"><ImagePlus size={13} /> Add photo</span>
                      </label>
                    )}
                  </div>
                ))}
              </div>
              <FieldError message={errors.photos} />
            </Section>

            <Section step="3" title="Food & mess" subtitle="Optional. A menu photo also lists you under Food & Mess.">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-semibold text-navy mb-1">Food menu photo</p>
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
                  {menu ? (
                    <div className="rounded-xl border border-border-light overflow-hidden">
                      <img src={menu} alt="Food menu" className="w-full max-h-56 object-contain bg-skyfill" />
                      <div className="flex items-center gap-2 p-2.5">
                        <label htmlFor="menu-photo" className={`${uploadButton} bg-skyfill text-link hover:bg-skyfill-hover`}><Upload size={13} /> Change</label>
                        <button type="button" onClick={() => setMenu('')} className="text-xs font-semibold text-red-500 hover:underline">Remove</button>
                      </div>
                    </div>
                  ) : (
                    <label
                      htmlFor="menu-photo"
                      className="h-40 rounded-xl border-2 border-dashed border-border-light hover:border-brand-blue hover:bg-skyfill/40 transition cursor-pointer flex flex-col items-center justify-center text-center gap-1"
                    >
                      <Utensils size={22} className="text-muted" />
                      <span className="text-sm font-semibold text-navy">What's cooking?</span>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-link"><ImagePlus size={13} /> Add menu photo</span>
                    </label>
                  )}
                  <FieldError message={errors.menu} />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-1">Food-only price (per day)</label>
                  <Money value={form.foodOnly} onChange={set('foodOnly')} placeholder="e.g. 280" error={errors.foodOnly} />
                  {errors.foodOnly ? (
                    <FieldError message={errors.foodOnly} />
                  ) : (
                    <p className="text-xs text-muted mt-1">For students who only want the meals, all meals, without a room. Leave blank if you don't offer it.</p>
                  )}
                </div>
              </div>
            </Section>
          </div>

          {/* ---------- Right column ---------- */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <Section step="4" title="Pricing" subtitle="Per person. Fill the ones you offer, leave the rest blank.">
              <div className="grid grid-cols-[64px_1fr_1fr] gap-x-2 gap-y-3 items-start">
                <span />
                <span className="text-xs font-semibold text-body">With food</span>
                <span className="text-xs font-semibold text-body">Without food</span>
                {roomTypes.map(({ key, label }) => (
                  <div key={key} className="contents">
                    <span className="text-sm font-semibold text-navy pt-2.5">{label}</span>
                    <div>
                      <Money value={form.prices[key].withFood} onChange={setPrice(key, 'withFood')} placeholder="0" error={errors[`${key}.withFood`]} />
                      <FieldError message={errors[`${key}.withFood`]} />
                    </div>
                    <div>
                      <Money value={form.prices[key].withoutFood} onChange={setPrice(key, 'withoutFood')} placeholder="0" error={errors[`${key}.withoutFood`]} />
                      <FieldError message={errors[`${key}.withoutFood`]} />
                    </div>
                  </div>
                ))}
              </div>
              <FieldError message={errors.prices} />

              <div className="border-t border-border-light mt-6 pt-5">
                <p className="text-sm font-semibold text-navy mb-2">Guest room <span className="font-normal text-muted">(optional, per day)</span></p>
                <div className="flex rounded-lg border border-border-light overflow-hidden mb-2">
                  {[[true, 'With food'], [false, 'Without food']].map(([val, text], idx) => (
                    <button
                      key={text}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, guestWithFood: val }))}
                      className={`flex-1 py-2 text-xs font-semibold transition ${idx ? 'border-l border-border-light' : ''} ${
                        form.guestWithFood === val ? 'bg-brand-blue text-white' : 'bg-card text-navy hover:bg-surface-light'
                      }`}
                    >
                      {text}
                    </button>
                  ))}
                </div>
                <Money value={form.guestPrice} onChange={set('guestPrice')} placeholder="Price per day" error={errors.guestPrice} />
                <FieldError message={errors.guestPrice} />
              </div>
            </Section>

            <Section step="5" title="House rules" subtitle="Other cool stuff we should know.">
              <textarea
                value={form.rules}
                onChange={set('rules')}
                placeholder="Visiting hours, curfew, guests, smoking... (or just common sense?)"
                rows={4}
                className={`${inputBase} border-border-light px-4 py-3 resize-none`}
              />
            </Section>

            {submitError && (
              <p className="text-sm text-red-500 font-medium bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-lg px-4 py-3">{submitError}</p>
            )}
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-brand-blue text-white font-semibold text-sm py-3.5 rounded-full hover:bg-brand-blue-hover transition flex items-center justify-center gap-2 shadow-card"
            >
              <Save size={18} />
              Save and Publish
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
