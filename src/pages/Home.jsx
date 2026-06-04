import HeroSection from '@/components/home/HeroSection'
import CTASection from '@/components/home/CTASection'
import AboutSection from '@/components/home/AboutSection'
import HowItWorksSection from '@/components/home/HowItWorksSection'
import MemberOfferSection from '@/components/home/MemberOfferSection'
import CompareSection from '@/components/home/CompareSection'

function Home() {
  return (
    <div className="bg-background text-foreground">
      <HeroSection />
      <CTASection />
      <AboutSection />
      <HowItWorksSection />
      <MemberOfferSection />
      <CompareSection />

      {/* Additional sections will be added here */}
    </div>
  )
}

export default Home
