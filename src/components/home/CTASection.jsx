import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import CTAImage from '@/assets/img/image_1.png'

function CTASection() {
  return (
    <section className="bg-white pt-20 pb-8 lg:pt-28 lg:pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-teal">
          <div className="flex flex-col lg:flex-row items-stretch lg:gap-[245px]">
            {/* Text Content */}
            <div className="lg:w-[80%] flex flex-col justify-center text-left px-6 sm:px-8 lg:px-12 py-8 lg:py-12 order-2 lg:order-1">
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-[2rem] font-normal text-white italic leading-snug mb-6 lg:mb-8">
                SaverAI Finds Cheaper Alternative Routes. You Get the Same Trip for Fewer Points.
              </h2>
              <div>
                <Button 
                  asChild
                  className="bg-primary hover:bg-primary/90 text-white px-6 lg:px-8 py-2.5 text-xs lg:text-sm font-semibold rounded uppercase tracking-wider"
                >
                  <Link to="/signup">Sign Up to Start Searching</Link>
                </Button>
              </div>
            </div>

            {/* Image - Overflowing at top */}
            <div className="lg:w-[50%] flex justify-center lg:justify-end items-end order-1 lg:order-2 relative">
              <img
                src={CTAImage}
                alt="Traveler with luggage"
                className="w-auto h-56 sm:h-64 lg:h-80 xl:h-[350px] object-contain -mt-16 sm:-mt-20 lg:-mt-24 lg:mr-8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
