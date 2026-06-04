import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

function PricingHelpSection() {
    return (
        <section className="py-16 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-linear-to-r from-blue-600 via-blue-700 to-blue-800 rounded-2xl px-8 py-12 lg:px-16 lg:py-16 text-center">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-4">
                        Which Plan Is Right for You?
                    </h2>
                    <p className="text-white/80 text-base lg:text-lg mb-4 max-w-2xl mx-auto">
                       Casual searcher? Start with Atrium free. Booking 2+ trips a year? Hermes gives you everything. Power user who wants premium redemptions? Apollo is your edge. 
                    </p>
                    <p className="text-white/80 text-base lg:text-lg mb-8 max-w-2xl mx-auto">
                      All plans include our award travel search engine that allows flight search with points across every major airline. Downgrade or cancel anytime. 
                    </p>
                    <Button
                        asChild
                        className="bg-white hover:bg-white/90 text-primary px-8 py-6 text-sm font-medium rounded"
                    >
                        <Link to="/compare">See Full Comparison</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default PricingHelpSection
