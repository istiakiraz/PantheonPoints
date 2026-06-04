import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ClockIcon from '@/assets/clock.svg'
import InfoCircleIcon from '@/assets/info-circle.svg'
import ShieldTickIcon from '@/assets/shield-tick.svg'

const infoCards = [
    {
        id: 1,
        icon: ClockIcon,
        title: 'Quick Response',
        description: 'We typically respond within 2-4 hours during business days',
        subtext: 'Mon-Fri, 9AM-6PM EST',
    },
    {
        id: 2,
        icon: InfoCircleIcon,
        title: 'Help Center',
        description: 'Find instant answers to common questions',
        link: {
            text: 'BROWSE FAQ',
            href: '/faq',
        },
    },
    {
        id: 3,
        icon: ShieldTickIcon,
        title: 'Secure & Private',
        description: 'Your information is encrypted and never shared with third parties',
    },
]

function ContactInfoSection() {
    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {infoCards.map((card) => (
                        <div
                            key={card.id}
                            className="bg-[#EBFFFE] rounded-2xl p-8 text-center"
                        >
                            {/* Icon */}
                            <div className="flex justify-center mb-6">
                                <div className="w-14 h-14 bg-teal rounded-xl flex items-center justify-center">
                                    <img
                                        src={card.icon}
                                        alt={card.title}
                                        className="w-7 h-7"
                                    />
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-medium text-primary mb-3">
                                {card.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-muted-foreground mb-2">
                                {card.description}
                            </p>

                            {/* Subtext or Link */}
                            {card.subtext && (
                                <p className="text-sm text-muted-foreground">
                                    {card.subtext}
                                </p>
                            )}

                            {card.link && (
                                <Link
                                    to={card.link.href}
                                    className="inline-flex items-center gap-2 text-teal font-medium text-sm hover:underline mt-2"
                                >
                                    {card.link.text}
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ContactInfoSection
