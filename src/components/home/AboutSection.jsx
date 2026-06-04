import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import AboutImage from '@/assets/img/about_us.png'

function AboutSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <img
              src={AboutImage}
              alt="Tropical resort with overwater bungalows"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2">
            <span className="text-teal text-sm font-semibold tracking-widest uppercase mb-4 block">
              ABOUT US
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-primary leading-tight mb-6">
              Built by Travelers Tired of Overpaying in Points
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
             After years of manually checking airline sites for better award rates, we knew there had to be a smarter way. So we built it. Pantheon Points combines real-time airline data with AI-powered routing to uncover the deals hiding in plain sight. Now thousands of travelers use our platform to search smarter, book cheaper, and explore more destinations with the points they already have.
            </p>
            <Button 
              asChild
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-sm font-semibold rounded uppercase tracking-wider"
            >
              <Link to="/about">About Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection

