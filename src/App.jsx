// App.jsx
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Cookie from './components/Cookie'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import TechDetail from './pages/TechDetail'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/teknologi/:slug" element={<TechDetail />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/privatypolitik" element={<Privacy />} />
      </Routes>
      <Footer />
      <Cookie />
    </>
  )
}