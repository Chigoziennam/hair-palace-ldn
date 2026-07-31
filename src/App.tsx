import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { BookingProvider } from './lib/booking'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Concierge from './components/Concierge'
import WhatsAppFab from './components/WhatsAppFab'
import Landing from './pages/Landing'
import Book from './pages/Book'
import Owner from './pages/Owner'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BookingProvider>
      <ScrollToTop />
      <div className="relative min-h-screen overflow-x-hidden bg-shell-100">
        {/* The page-wide petal wash. Fixed, so scrolling moves content over light. */}
        <div aria-hidden className="pointer-events-none fixed inset-0 bg-petal-mesh opacity-70" />
        <div className="relative">
          <Nav />
          <main>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/book" element={<Book />} />
              <Route path="/owner" element={<Owner />} />
              <Route path="*" element={<Landing />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppFab />
          <Concierge />
        </div>
      </div>
    </BookingProvider>
  )
}
