import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const plans = [
    {
        name: 'Atrium',
        description: 'Start Free. Upgrade Anytime.',
        monthlyPrice: 0,
        annualPrice: 0,
        priceLabel: 'forever',
        badge: null,
        cardStyle: 'default',
        buttonVariant: 'primary',
        checkColor: 'text-teal',
        features: [
            '5 searches per day (economy only)',
            '1 SaverAI route per day',
            '3 weekly email alerts',
            'Connect one loyalty account',
            'Basic point valuations',
            'Standard search filters',
        ],
    },
    {
        name: 'Hermes',
        description: 'Most Popular',
        monthlyPrice: 9.99,
        annualPrice: 8.29,
        priceLabel: 'mo',
        badge: 'Best Value',
        cardStyle: 'featured',
        buttonVariant: 'teal',
        checkColor: 'text-teal',
        features: [
            'Unlimited searches (all cabin classes)',
            'Unlimited SaverAI alternative routes',
            'Alternative airport discovery',
            'Unlimited alerts (email + browser push)',
            'Connect up to 5 loyalty accounts (auto-sync)',
            'Enhanced point valuations',
            'Export to CSV',
        ],
    },
    {
        name: 'Apollo',
        description: 'Maximum Power for Expert Travelers',
        monthlyPrice: 29.99,
        annualPrice: 24.89,
        priceLabel: 'mo',
        badge: 'Premium',
        cardStyle: 'gold',
        buttonVariant: 'gold',
        checkColor: 'text-amber-500',
        features: [
            'Priority search speed (fastest results)',
            'AI-ranked results by best value',
            'Predictive award availability modeling',
            'Real-time instant alerts (email + push)',
            'Unlimited auto-sync across all programs',
            'Multi-program optimized valuations',
            'Automatic transfer bonus detection & alerts',
            'Advanced search tools (multi-date, AI recommendations)',
        ],
    },
]

function PricingPlans({ billingPeriod }) {
    return (
        <section className="bg-transparent -mt-32 relative z-10 pb-16 lg:pb-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
                    {plans.map((plan, index) => (
                        <PricingCard
                            key={index}
                            plan={plan}
                            billingPeriod={billingPeriod}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

function PricingCard({ plan, billingPeriod }) {
    const price = billingPeriod === 'annual' ? plan.annualPrice : plan.monthlyPrice

    // Card wrapper classes based on style
    const getCardClasses = () => {
        switch (plan.cardStyle) {
            case 'gold':
                return 'bg-gradient-to-b from-amber-50 to-amber-100 border-2 border-amber-200 rounded-2xl'
            case 'featured':
                return 'bg-white rounded-2xl border-4 border-teal-light border'
            default:
                return 'bg-white border border-teal rounded-2xl'
        }
    }

    // Button classes based on variant
    const buttonClasses = {
        primary: 'bg-primary hover:bg-primary/90 text-white',
        teal: 'bg-teal hover:bg-teal/90 text-white',
        gold: 'bg-amber-400 hover:bg-amber-500 text-primary',
    }

    // Badge classes based on card style
    const getBadgeClasses = () => {
        switch (plan.cardStyle) {
            case 'gold':
                return 'bg-amber-400 text-primary font-semibold'
            case 'featured':
                return 'bg-cyan-50 text-cyan-600 border border-cyan-200 font-semibold'
            default:
                return ''
        }
    }

    // Price color based on card style
    const priceColorClass = plan.cardStyle === 'gold' ? 'text-amber-500' : 'text-primary'

    return (
        <div className={`p-6 lg:p-8 ${getCardClasses()}`}>
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-xl font-medium text-primary">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>
                {plan.badge && (
                    <span className={`text-xs px-3 py-1 rounded-full ${getBadgeClasses()}`}>
                        {plan.badge}
                    </span>
                )}
            </div>

            {/* Price */}
            <div className="mb-6">
                <span className={`text-4xl lg:text-5xl font-medium ${priceColorClass}`}>
                    ${price === 0 ? '0' : price.toFixed(2)}
                </span>
                <span className="text-muted-foreground text-base">/{plan.priceLabel}</span>
            </div>

            {/* CTA Button */}
            <Button
                asChild
                className={`w-full py-6 text-sm font-medium rounded-lg mb-6 ${buttonClasses[plan.buttonVariant]}`}
            >
                <Link to="/signup">GET STARTED</Link>
            </Button>

            {/* Features */}
            <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 shrink-0 mt-0.5 ${plan.checkColor}`} />
                        <span className="text-sm text-foreground">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default PricingPlans
