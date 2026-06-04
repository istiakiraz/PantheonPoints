import aboutHero from '@/assets/img/about_hero.png'

function AboutHeroSection() {
  return (
    <section className="relative bg-no-repeat bg-cover bg-center h-[clamp(40vh,100vh,80vh)]" style={{
      backgroundImage: `url(${aboutHero})`,
    }}>
      {/* Bottom gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-[60vh] bg-linear-to-t from-navy/90 via-navy/60 to-transparent" />
      {/* Headline */}
      <div className="inset-0 flex items-end h-full relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-40">
          <h1 className="text-white text-2xl sm:text-[40px] lg:text-[76px] font-medium text-center">
           We Were Tired of Overpaying in Points
          </h1>
        </div>
      </div>
    </section>
  )
}

export default AboutHeroSection
