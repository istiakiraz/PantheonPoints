import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import HeroBg from '@/assets/img/hero.png'
import SearchForm from '@/components/home/SearchForm'

function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-88px)] flex flex-col">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${HeroBg})`,
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/50 to-transparent" />
      </div>

      {/* Search Form */}
      <SearchForm />

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-6xl">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-medium text-white leading-tight mb-6">
             Your Travel Points Just Got More Powerful
              {/* <br />
              <span className="text-white">Save Miles, Travel Further.</span> */}
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl">
              One search. Every airline. Alternative routes that cost fewer points. See what your miles can book right now.
            </p>
            <Button
              asChild
              className="bg-teal hover:bg-teal/90 text-white px-8 py-6 text-base font-semibold rounded-lg"
            >
              <Link to="/how-it-works">Start Searching Free</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

