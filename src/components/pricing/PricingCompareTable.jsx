import { Check } from 'lucide-react'

// const comparisonData = [
//     {
//         feature: 'Daily Flight Searches',
//         atrium: '5/day (Economy only)',
//         hermes: { hasCheck: true, text: 'Unlimited (All cabins)' },
//         apollo: 'Unlimited + Priority Search Speed',
//     },
//     {
//         feature: 'Nearby Airport Discovery',
//         atrium: '-',
//         hermes: { hasCheck: true, text: '(Dynamic Radius)' },
//         apollo: { hasCheck: true, text: '(AI-ranked by lowest redemption score)' },
//     },
//     {
//         feature: 'Pantheon SaverAIT Hidden Saver Routes Engine',
//         atrium: '1 AI-generated saver route/day',
//         hermes: { hasCheck: true, text: 'Unlimited + personalized alternative routes' },
//         apollo: 'Unlimited + predictive sweet- spot modeling + live scoring + faster refresh',
//     },
//     {
//         feature: 'Points Alerts',
//         atrium: '3 Weekly (Email only)',
//         hermes: { hasCheck: true, text: 'Unlimited Daily (Email + Browser Push)' },
//         apollo: 'Real-Time Instant Alerts (Email + Browser Push)',
//     },
//     {
//         feature: 'Loyalty Program Sync',
//         atrium: '1 Manual Program',
//         hermes: '5 Auto-Sync Programs',
//         apollo: 'Unlimited Auto-Sync + Live Points Balance Tracking',
//     },
//     {
//         feature: 'Points-to-Cash Valuation Tool',
//         atrium: { hasCheck: true, text: 'Basic Valuations' },
//         hermes: { hasCheck: true, text: 'Enhanced Valuations' },
//         apollo: { hasCheck: true, text: 'Dynamic, Multi-Program Optimized Valuations' },
//     },
//     {
//         feature: 'Transfer Bonus Detection',
//         atrium: '-',
//         hermes: '-',
//         apollo: { hasCheck: true, text: 'Exclusive (Automatic Monitoring + Instant Alerts)' },
//     },
//     {
//         feature: 'Advanced Search Tools (Multi-date + AI Best-Day Recommendation)',
//         atrium: '-',
//         hermes: '-',
//         apollo: { hasCheck: true, text: '(Enhanced Precision + Faster AI Scoring)' },
//     },
//     {
//         feature: 'Export to CSV',
//         atrium: '-',
//         hermes: { hasCheck: true, text: '' },
//         apollo: { hasCheck: true, text: '(Advanced Export Formats)' },
//     },
// ]

const comparisonData = [
    {
        feature: 'Daily Searches',
        atrium: '5 (economy)',
        hermes: { hasCheck: true, text: 'Unlimited' },
        apollo: 'Unlimited + faster',
    },
    {
        feature: 'SaverAI Routes',
        atrium: '1/day',
        hermes: { hasCheck: true, text: 'Unlimited' },
        apollo: 'Unlimited + predictive',
    },
    {
        feature: 'Nearby Airports',
        atrium: '-',
        hermes: { hasCheck: true, text: '' },
        apollo: { hasCheck: true, text: 'AI-ranked' },
    },
    {
        feature: 'Alerts',
        atrium: '3/week email',
        hermes: { hasCheck: true, text: 'Unlimited' },
        apollo: 'Real-time',
    },
    {
        feature: 'Loyalty Accounts',
        atrium: '1 manual',
        hermes: '5 auto-sync',
        apollo: 'Unlimited auto-sync',
    },
    {
        feature: 'Valuation',
        atrium: 'Basic',
        hermes: { hasCheck: true, text: 'Enhanced' },
        apollo: { hasCheck: true, text: 'Premium' },
    },
    {
        feature: 'Transfer Bonuses',
        atrium: '-',
        hermes: '-',
        apollo: { hasCheck: true, text: 'Automatic' },
    },
    {
        feature: 'Advanced Tools',
        atrium: '-',
        hermes: '-',
        apollo: { hasCheck: true, text: 'Multi-date + AI' },
    },
    {
        feature: 'Export',
        atrium: '-',
        hermes: { hasCheck: true, text: 'CSV' },
        apollo: { hasCheck: true, text: 'Advanced formats' },
    },
];

function PricingCompareTable() {
    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-primary mb-12">
                    Pantheon Points Subscription Tier And Pricing
                </h2>

                <div className="overflow-x-auto">
                    <div className="border border-gray-200 overflow-hidden">
                        <table className="w-full">
                            {/* Header */}
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    <th className="text-left py-4 px-6 text-primary font-medium text-lg border-r border-gray-200 w-[25%]">
                                        Feature
                                    </th>
                                    <th className="text-center py-4 px-4 text-primary font-medium text-lg border-r border-gray-200 w-[25%]">
                                        Atrium 
                                        {/* (Free) */}
                                    </th>
                                    <th className="text-center py-4 px-4 text-primary font-medium text-lg border-r border-gray-200 w-[25%]">
                                        Hermes
                                         {/* ($9.99/mo) or $99/Year */}
                                    </th>
                                    <th className="text-center py-4 px-4 text-primary font-medium text-lg w-[25%]">
                                        Apollo
                                         {/* ($29.99/mo) or $300/Year */}
                                    </th>
                                </tr>
                            </thead>

                            {/* Body */}
                            <tbody>
                                {comparisonData.map((row, index) => (
                                    <tr key={index} className="border-b border-gray-100 last:border-b-0">
                                        <td className="py-4 px-6 text-muted-foreground text-sm border-r border-gray-200 bg-white">
                                            {row.feature}
                                        </td>
                                        <td className="py-4 px-4 text-center border-r border-gray-200 bg-white">
                                            <CellContent value={row.atrium} />
                                        </td>
                                        <td className="py-4 px-4 text-center border-r border-gray-200 bg-white">
                                            <CellContent value={row.hermes} />
                                        </td>
                                        <td className="py-4 px-4 text-center bg-white">
                                            <CellContent value={row.apollo} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    )
}

function CellContent({ value }) {
    // If it's a simple string
    if (typeof value === 'string') {
        if (value === '-') {
            return <span className="text-muted-foreground text-sm">-</span>
        }
        return <span className="text-muted-foreground text-sm">{value}</span>
    }

    // If it's an object with hasCheck
    if (value.hasCheck) {
        return (
            <div className="flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-teal shrink-0" />
                {value.text && (
                    <span className="text-muted-foreground text-sm">{value.text}</span>
                )}
            </div>
        )
    }

    return null
}

export default PricingCompareTable
