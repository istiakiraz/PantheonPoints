import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import SkyBg from '@/assets/img/sky.png'

function AboutCTASection() {
    return (
        <section
            className="relative bg-no-repeat bg-cover bg-center py-20 lg:py-28"
            style={{
                backgroundImage: `url(${SkyBg})`,
            }}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-primary leading-tight mb-4">
                       Travel More. Spend Less. Start Today.
                    </h2>
                    <p className="text-muted text-base mb-8 max-w-2xl">
                       Join our community of smart travelers.
                    </p>
                    <Button
                        asChild
                        className="bg-teal hover:bg-teal/90 text-white px-10 py-6 text-sm font-semibold rounded-full uppercase tracking-wider"
                    >
                        <Link to="/search">Start Searching Free</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default AboutCTASection
