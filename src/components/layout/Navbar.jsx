import { Link, NavLink } from 'react-router-dom'
import { Bell, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Logo from '@/assets/img/Pantheon_Official_Logo 1.png'

const navLinks = [
  { name: 'HOME', path: '/' },
  { name: 'DASHBOARD', path: '/dashboard', authRequired: true },
  { name: 'ABOUT', path: '/about' },
  { name: 'PRICING', path: '/pricing' },
  { name: 'FAQ', path: '/faq' },
  { name: 'CONTACT US', path: '/contact' },
]

function Navbar({ isAuthenticated = false, user = null, transparent = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const filteredLinks = navLinks.filter(link => 
    !link.authRequired || (link.authRequired && isAuthenticated)
  )

  // Detect scroll for shrinking navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Determine if navbar should be transparent (only when at top and transparent prop is true)
  const isTransparent = transparent && !scrolled

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  return (
    <>
      <header className={cn(
        "w-full z-50 transition-all duration-300",
        transparent ? "fixed top-0" : "sticky top-0",
        isTransparent ? "bg-transparent" : "bg-primary",
        scrolled && "shadow-lg"
      )}>
        <nav className={cn(
          "container mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300",
          scrolled ? "py-2" : "py-4"
        )}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="shrink-0">
              <img
                src={Logo}
                alt="Pantheon Points"
                className={cn(
                  "w-auto transition-all duration-300",
                  scrolled ? "h-10" : "h-16"
                )}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {filteredLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-medium tracking-wide transition-colors relative py-2',
                      isActive
                        ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white'
                        : 'text-white/80 hover:text-white'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Right Side - Auth Buttons or User Menu */}
            <div className="hidden lg:flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  {/* Notification Bell */}
                  <button className="text-white/80 hover:text-white transition-colors p-2">
                    <Bell className="h-5 w-5" />
                  </button>

                  {/* User Avatar & Name */}
                  <div className="flex items-center gap-3">
                    <Avatar className={cn(
                      "border-2 border-white/20 transition-all duration-300",
                      scrolled ? "h-8 w-8" : "h-10 w-10"
                    )}>
                      <AvatarImage src={user?.avatar || 'https://placehold.co/40x40.png'} alt={user?.name} />
                      <AvatarFallback className="bg-teal-light text-white">
                        {user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-white text-sm font-medium">
                      {user?.name || 'User'}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  {/* Sign In Button */}
                  <Button 
                    asChild
                    className={cn(
                      "bg-teal hover:bg-teal/90 text-white font-medium transition-all duration-300",
                      scrolled ? "px-6 h-9" : "px-8"
                    )}
                  >
                    <Link to="/signin">SIGN IN</Link>
                  </Button>

                  {/* Sign Up Button */}
                  <Button 
                    asChild
                    variant="outline"
                    className={cn(
                      "border-teal text-teal hover:bg-teal hover:text-white font-medium bg-transparent transition-all duration-300",
                      scrolled ? "px-6 h-9" : "px-8"
                    )}
                  >
                    <Link to="/signup">SIGN UP</Link>
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-white p-2 z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300',
          mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu Slide Panel */}
      <div
        className={cn(
          'fixed top-0 right-0 h-full w-[70%] max-w-sm bg-primary z-50 lg:hidden',
          'transform transition-transform duration-300 ease-in-out',
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Menu Content */}
        <div className="flex flex-col px-6 pb-6 h-[calc(100%-64px)] overflow-y-auto">
          {/* Navigation Links */}
          <div className="flex flex-col gap-1">
            {filteredLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'text-base font-medium tracking-wide transition-colors py-3 px-4 rounded-lg',
                    isActive
                      ? 'text-white bg-white/10'
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
          
          {/* Mobile Auth Section */}
          <div className="flex flex-col gap-3 mt-auto pt-6 border-t border-white/10">
            {isAuthenticated ? (
              <div className="flex items-center gap-3 px-4 py-3">
                <Avatar className="h-12 w-12 border-2 border-white/20">
                  <AvatarImage src={user?.avatar || 'https://placehold.co/40x40.png'} alt={user?.name} />
                  <AvatarFallback className="bg-teal-light text-white">
                    {user?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <span className="text-white font-medium block">
                    {user?.name || 'User'}
                  </span>
                  <span className="text-white/60 text-sm">View Profile</span>
                </div>
              </div>
            ) : (
              <>
                <Button 
                  asChild
                  className="bg-teal hover:bg-teal/90 text-white font-medium w-full"
                >
                  <Link to="/signin" onClick={() => setMobileMenuOpen(false)}>SIGN IN</Link>
                </Button>
                <Button 
                  asChild
                  variant="outline"
                  className="border-teal text-teal hover:bg-teal hover:text-white font-medium bg-transparent w-full"
                >
                  <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>SIGN UP</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
