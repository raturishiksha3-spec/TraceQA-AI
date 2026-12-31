import { Route, Routes, useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Requirements from './pages/Requirements.jsx'
import Login from './pages/Login.jsx'

function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-slate-600">This page is not part of the current frontend preview.</p>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white">Back to home</Link>
    </section>
  )
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const name = { '/': 'Home', '/dashboard': 'Dashboard', '/requirements': 'Requirements', '/login': 'Login' }[pathname] || 'Page not found'
    document.title = `${name} | TraceQA AI`
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/requirements" element={<Requirements />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
