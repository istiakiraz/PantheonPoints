import LocationMapIcon from '@/assets/location_map.svg'
import AirplainIcon from '@/assets/airplain.svg'
import CompasIcon from '@/assets/compas.svg'
import KayakImage from '@/assets/img/rear-view-man-kayak-sea.png'

const features = [
    {
        icon: LocationMapIcon,
        title: 'Enter home airport',
        bgColor: 'bg-icon-gold',
    },
    {
        icon: AirplainIcon,
        title: 'Scan alternative routes',
        bgColor: 'bg-icon-orange',
    },
    {
        icon: CompasIcon,
        title: 'Show lowest redemption',
        bgColor: 'bg-icon-teal',
    },
]

function AboutHowItWorks() {
    return (
        <section className="bg-white py-16 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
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
                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    {/* Icon */}
                                    <div className="shrink-0">
                                        <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center`}>
                                            <img src={feature.icon} alt="" className="w-6 h-6" />
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-lg font-semibold text-primary">
                                        {feature.title}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="w-full lg:w-1/2">
                        <img
                            src={KayakImage}
                            alt="Person kayaking on the sea"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutHowItWorks
