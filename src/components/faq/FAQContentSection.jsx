import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqCategories = [
    {
        id: 'A',
        title: 'General',
        questions: [
            {
                id: 1,
                question: 'What is Pantheon Points?',
                answer: 'Pantheon Points is an award travel search engine that helps you find the cheapest award flights across every major airline loyalty program. Our SaverAI engine discovers alternative flight routes that cost fewer points, so you can fly more for less.',
            },
            {
                id: 2,
                question: 'How does Pantheon Points find cheaper redemption routes?',
                answer: 'Our SaverAI engine searches thousands of route combinations and checks nearby airports automatically. Instead of manually searching each airline\'s website, you search once, and we show you which programs offer the best point redemption value—including alternatives you\'d never find on your own.',
            },
            {
                id: 3,
                question: 'What is the SaverAI Engine?',
                answer: 'SaverAI is our proprietary AI that finds alternative flight routes requiring fewer points. It checks connecting flights, nearby airports, and hidden award availability across multiple airlines to uncover the cheapest award flights for your destination.',
            },
        ],
    },
      {
        id: 'B',
        title: 'Searching & Booking',
        questions: [
            {
                id: 4,
                question: 'How do I search for award flights?',
                answer: 'Enter your home airport and destination. We\'ll show you point costs across every airline, plus SaverAI alternatives from nearby airports that could save thousands of points.',
            },
            {
                id: 5,
                question: 'Can I book flights directly through Pantheon Points?',
                answer: 'Once you find your flight, we\'ll direct you to the airline\'s website to complete your booking. This ensures you earn miles and manage your reservation directly with the carrier.',
            },
            {
                id: 6,
                question: 'What does "Live" vs. "estimated" pricing mean?',
                answer: 'Some airlines publish live award prices. Others hide their charts, so we use AI to estimate costs based on historical data. Every result is clearly labeled as "Live" or "Estimated" so you know which is which.',
            },
        ],
    },
    {
        id: 'C',
        title: 'Points & Loyalty Programs',
        questions: [
            {
                id: 7,
                question: 'Which airline loyalty programs does Pantheon Points support?',
                answer: 'We support all major airline programs, including United MileagePlus, Delta SkyMiles, American AAdvantage, and 15+ others. You can search award availability across every program simultaneously.',
            },
            {
                id: 8,
                question: 'How do I connect my credit card or loyalty accounts?',
                answer: 'Go to Settings → Connected Accounts. We use Plaid\'s secure integration to connect your credit card points and airline miles. You can search flights with or without connecting accounts. Connection simply allows SaverAI to provide personalized recommendations based on your actual points balance.',
            },
            {
                id: 9,
                question: 'Does Pantheon Points store my login credentials?',
                answer: 'No. We use Plaid, a bank-level secure service, to connect your accounts. We never see or store your passwords. You can disconnect accounts anytime.',
            },
            {
                id: 10,
                question: 'How often does my points balance update?',
                answer: 'Free tier: Manual updates only\n Hermes: Auto-sync up to 5 accounts daily\n Apollo: Real-time balance tracking across unlimited accounts',
            },
        ],
    },
    {
        id: 'D',
        title: 'Pricing & Subscriptions',
        questions: [
            {
                id: 11,
                question: 'What are the different subscription tiers?',
                answer: '• Atrium (Free): 5 searches/day, 1 SaverAI route/day, basic features\n• Hermes ($9.99/mo): Unlimited searches, unlimited SaverAI, alternative airports, CSV export\n• Apollo ($29.99/mo): Everything in Hermes + priority speed, AI-ranked results, predictive availability, transfer bonus alerts',
            },
            {
                id: 12,
                question: 'Do I need a paid plan to search flights?',
                answer: 'No. Atrium is free forever and includes basic flight search with points across all airlines. Upgrade to unlock unlimited searches, SaverAI alternatives, and advanced features.',
            },
            {
                id: 13,
                question: 'Can I cancel anytime?',
                answer: 'Yes. Cancel or downgrade anytime from your account settings. Start with Atrium free to test the platform risk-free, then upgrade when you\'re ready.',
            },
            {
                id: 14,
                question: 'Do you offer annual plans?',
                answer: 'Yes. Save 17% with annual billing:\n • Hermes: $99/year (vs $119.88 monthly)\n • Apollo: $300/year (vs $359.88 monthly)',
            },
        ],
    },

    {
        id: 'E',
        title: 'Technical & Security',
        questions: [
            {
                id: 15,
                question: 'Is my data secure?',
                answer: 'Yes. We use bank-level encryption and never store your passwords. Account connections run through Plaid, the same service used by Venmo, Robinhood, and major banks.',
            },
            {
                id: 16,
                question: 'Will Pantheon Points work for international travelers?',
                answer: 'Yes. Our platform works worldwide. Set any airport as your home base and search flights globally. Point values are shown in the original loyalty program currency.',
            },
            {
                id: 17,
                question: 'What devices can I use?',
                answer: 'Pantheon Points works on desktop, tablet, and mobile browsers. We recommend Chrome, Safari, or Firefox for the best experience.',
            },
        ],
    },
    {
        id: 'F',
        title: 'Troubleshooting',
        questions: [
            {
                id: 18,
                question: 'Why aren\'t alternative routes showing for my search?',
                answer: 'Some routes have limited alternatives. Try searching with flexible dates or nearby departure cities. Upgrade to Hermes for unlimited SaverAI route suggestions.',
            },
            {
                id: 19,
                question: 'Why can\'t I connect my loyalty account?',
                answer: 'Check that your login credentials are correct. Some programs require 2-factor authentication. Complete that first, then try connecting again.',
            },
            {
                id: 20,
                question: 'I found a flight on Pantheon, but it\'s not available on the airline\'s site. Why?',
                answer: 'Award space changes quickly. Estimated availability may not always match real-time inventory. We recommend prioritizing "Live" pricing results for booking certainty, or checking the airline directly before committing points.',
            },
        ],
    },
]

function FAQContentSection() {
    const [openItems, setOpenItems] = useState({})

    const toggleItem = (questionId) => {
        setOpenItems((prev) => ({
            ...prev,
            [questionId]: !prev[questionId],
        }))
    }

    return (
        <section className="py-16 lg:py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {faqCategories.map((category) => (
                        <div
                            key={category.id}
                            className="border border-gray-200 rounded-2xl p-6 lg:p-8 h-fit"
                        >
                            {/* Category Title */}
                            <h3 className="text-2xl font-medium text-primary mb-6">
                                {category.id}. {category.title}
                            </h3>

                            {/* Questions */}
                            <div className="space-y-3">
                                {category.questions.map((item) => (
                                    <div key={item.id}>
                                        {/* Question Button */}
                                        <button
                                            onClick={() => toggleItem(item.id)}
                                            className="w-full flex items-center justify-between bg-gray-100 hover:bg-gray-100 rounded-xl px-5 py-4 transition-colors"
                                        >
                                            <span className="text-left text-primary text-sm font-medium">
                                                {item.id}. {item.question}
                                            </span>
                                            <ChevronDown
                                                className={cn(
                                                    'w-5 h-5 text-gray-400 shrink-0 ml-4 transition-transform duration-500 ease-in-out',
                                                    openItems[item.id] && 'rotate-180'
                                                )}
                                            />
                                        </button>

                                        {/* Answer */}
                                        <div
                                            className={cn(
                                                'grid transition-all duration-500 ease-in-out',
                                                openItems[item.id] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                            )}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="px-5 py-4 text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                                                    {item.answer}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FAQContentSection