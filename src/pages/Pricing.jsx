import { useState } from 'react'
import PricingHeroSection from '@/components/pricing/PricingHeroSection'
import PricingPlans from '@/components/pricing/PricingPlans'
import PricingHelpSection from '@/components/pricing/PricingHelpSection'
import PricingCompareTable from '@/components/pricing/PricingCompareTable'
import TestimonialsSection from '@/components/pricing/TestimonialsSection'
import AboutCTASection from '@/components/about/AboutCTASection'

function Pricing() {
    const [billingPeriod, setBillingPeriod] = useState('monthly')

    return (
        <div className="bg-background">
            <PricingHeroSection
                billingPeriod={billingPeriod}
                setBillingPeriod={setBillingPeriod}
            />
            <PricingPlans billingPeriod={billingPeriod} />
            <PricingHelpSection />
            <PricingCompareTable />
            <TestimonialsSection />
            <AboutCTASection />
        </div>
    )
}

export default Pricing
