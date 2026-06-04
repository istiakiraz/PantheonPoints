import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import useLenis from '@/hooks/useLenis'

// Pages that should have transparent navbar
const transparentNavbarPages = ['/faq', '/contact']

function RootLayout() {
  // Initialize Lenis smooth scroll
  useLenis()

  const location = useLocation()

  // Check if current page should have transparent navbar
  const hasTransparentNavbar = transparentNavbarPages.includes(location.pathname)

  // TODO: Replace with actual auth state from context/store
  const isAuthenticated = false
  const user = {
    name: 'Patrik Hugya',
    avatar: 'https://placehold.co/40x40.png',
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
       <ScrollRestoration />
      <Navbar isAuthenticated={isAuthenticated} user={user} transparent={hasTransparentNavbar} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default RootLayout
