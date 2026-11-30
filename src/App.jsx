import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'

const Footer = lazy(() => import('./components/Footer'))
const SupportWidget = lazy(() => import('./components/SupportWidget'))
const CampusTicker = lazy(() => import('./components/CampusTicker'))
const CookieBanner = lazy(() => import('./components/CookieBanner'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const TermsOfUse = lazy(() => import('./pages/TermsOfUse'))

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Suspense fallback={null}>
                <Footer />
                <SupportWidget />
                <CampusTicker />
                <CookieBanner />
              </Suspense>
            </>
          }
        />
        <Route
          path="/privacy"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#FAFAF7]" />}>
              <PrivacyPolicy />
            </Suspense>
          }
        />
        <Route
          path="/terms"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#FAFAF7]" />}>
              <TermsOfUse />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
