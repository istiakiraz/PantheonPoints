import AboutHeroSection from '@/components/about/AboutHeroSection'
import OurStory from '@/components/about/OurStory'
import AboutHowItWorks from '@/components/about/AboutHowItWorks'
import AboutCTASection from '@/components/about/AboutCTASection'

function About() {
  return (
    <div className="bg-background">
      <AboutHeroSection />
      <OurStory />
      <AboutHowItWorks />
      <AboutCTASection />
    </div>
  )
}

export default About

