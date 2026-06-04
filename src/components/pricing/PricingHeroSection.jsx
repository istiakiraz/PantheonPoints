import PricingBanner from '@/assets/img/pricing_banner.png'
import { Switch } from '@/components/ui/switch'

function PricingHeroSection({ billingPeriod, setBillingPeriod }) {
    const isAnnual = billingPeriod === 'annual'

    return (
        <section
            className="relative bg-no-repeat bg-cover bg-top min-h-[80vh] flex items-center"
            style={{
                backgroundImage: `url(${PricingBanner})`,
            }}
        >
            {/* Bottom gradient overlay */}
            <div className="absolute inset-x-0 bottom-0 h-[50vh] bg-linear-to-t from-primary via-primary/60 to-transparent" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
                <div className="flex flex-col items-center text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight mb-4">
                        Fly Further For Less
                    </h1>
                    <p className="text-white/80 text-base lg:text-lg mb-8">
                       Find alternative flight routes and discover the cheapest award flights to every destination. Start free, upgrade or downgrade anytime.
                    </p>

                    {/* Billing Toggle */}
                    <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-7 py-2.5 border border-white/30">
                        <span
                            className={`text-lg font-medium cursor-pointer transition-all ${!isAnnual ? 'text-white' : 'text-white/70'}`}
                            onClick={() => setBillingPeriod('monthly')}
                        >
                            Monthly
                        </span>

                        {/* Switch */}
                        <Switch
                            checked={isAnnual}
                            onCheckedChange={(checked) => setBillingPeriod(checked ? 'annual' : 'monthly')}
                            className="data-[state=checked]:bg-teal data-[state=unchecked]:bg-gray-300"
                        />

                        <span
                            className={`text-lg font-medium cursor-pointer transition-all ${isAnnual ? 'text-white' : 'text-white/70'}`}
                            onClick={() => setBillingPeriod('annual')}
                        >
                            Annual
                        </span>

                        <span className="bg-teal-light text-primary text-lg font-medium px-4 py-2 rounded-full ml-1">
                            Save 17%
                        </span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PricingHeroSection
