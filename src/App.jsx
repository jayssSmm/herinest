import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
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

  const handleSearch = () => {
    console.log('Search query:', searchQuery)
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/list-hostel" element={<ListHostel />} />
        <Route path="/" element={
          <div className="min-h-screen bg-page">
            <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} onSearch={handleSearch} />
            <main>
              <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} onSearch={handleSearch} />
              <LookingForSection />
              <PopularHostels />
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
