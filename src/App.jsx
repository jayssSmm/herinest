import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import LookingForSection from './components/LookingForSection'
import PopularHostels from './components/PopularHostels'
import ExploreMapSection from './components/ExploreMapSection'
import WhyHeriNest from './components/WhyHeriNest'
import StudentReviews from './components/StudentReviews'
import NewsletterBanner from './components/NewsletterBanner'
import Footer from './components/Footer'
import Signup from './components/Signup'
import Login from './components/Login'
import ListHostel from './components/ListHostel'
import HostelsPage from './components/HostelsPage'
import FoodMessPage from './components/FoodMessPage'
import ReviewPage from './components/ReviewPage'

function Placeholder({ title }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-page">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-navy mb-2">{title}</h1>
        <p className="text-muted">This page is under construction.</p>
      </div>
    </div>
  )
}

// Scrolls to the element named in the URL hash (e.g. /#hostels) after navigation.
function ScrollToHash() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 0)
    return () => clearTimeout(t)
  }, [hash])
  return null
}

function WhyAndReviewsSection() {
  return (
    <section className="bg-surface-light py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10">
        <WhyHeriNest />
        <StudentReviews />
      </div>
    </section>
  )
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')

  // The hostels list filters live as you type; submitting just scrolls to it.
  const handleSearch = (e) => {
    e?.preventDefault?.()
    document.getElementById('hostels')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Router>
      <ScrollToHash />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/list-hostel" element={<ListHostel />} />
        <Route path="/hostels" element={<HostelsPage />} />
        <Route path="/food-mess" element={<FoodMessPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/" element={
          <div className="min-h-screen bg-page">
            <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} onSearch={handleSearch} />
            <main>
              <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} onSearch={handleSearch} />
              <LookingForSection />
              <PopularHostels searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
              <ExploreMapSection />
              <WhyAndReviewsSection />
              <NewsletterBanner />
            </main>
            <Footer />
          </div>
        } />
      </Routes>
    </Router>
  )
}
