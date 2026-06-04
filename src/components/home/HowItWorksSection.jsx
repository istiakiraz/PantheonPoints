import LocationMapIcon from '@/assets/location_map.svg'
import AirplainIcon from '@/assets/airplain.svg'
import CompasIcon from '@/assets/compas.svg'
import HowItWorksImage from '@/assets/img/how_to_works.png'

const features = [
  {
    icon: LocationMapIcon,
    title: 'Tell Us Where You Are',
    description: "Enter your home city, and we'll automatically find the best airports near you for smarter point redemptions.",
    bgColor: 'bg-icon-gold',
    bullets: [
      'Start from where you live',
      'We map nearby airports automatically',
      'Get results tailored to your region',
    ],
  },
  {
    icon: AirplainIcon,
    title: 'Search Where You Want To Go',
    description: "Pick your dream destination. We'll show you what it costs across every major airline program.",
    bgColor: 'bg-icon-orange',
    bullets: [
      'See real-time availability and point costs',
      'Compare multiple airlines side by side',
      'Spot the best value routes instantly',
    ],
  },
  {
    icon: CompasIcon,
    title: 'Let SaverAI Do the Heavy Work',
    description: "Our AI automatically finds alternative routes and nearby airports that cost significantly fewer points for the same trip.",
    bgColor: 'bg-icon-orange',
    bullets: [
      "Nearby airports you didn't think to check",
      "Connecting routes that save 30-50% in points",
      "Hidden deals that aren't obvious in standard searches",
    ],
  },
]

function HowItWorksSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left Content */}
          <div className="w-full lg:w-1/2">
            <span className="text-icon-teal text-sm font-semibold tracking-widest uppercase mb-4 block">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-primary leading-tight mb-10">
              How Pantheon Points<br />
              Helps You Travel Smarter
            </h2>

            {/* Features */}
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  {/* Icon */}
                  <div className="shrink-0">
                    <div className={`w-10 h-10 rounded-lg ${feature.bgColor} flex items-center justify-center`}>
                      <img src={feature.icon} alt="" className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      {feature.description}
                    </p>
                    <ul className="space-y-1.5">
                      {feature.bullets.map((bullet, bulletIndex) => (
                        <li
                          key={bulletIndex}
                          className="text-sm text-foreground  flex items-start gap-2"
                        >
                          <span className="text-muted-foreground  ">•</span>
                         <span> {bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2">
            <img
              src={HowItWorksImage}
              alt="Eiffel Tower in Paris"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
