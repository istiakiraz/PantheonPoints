import BadgeIcon from '@/assets/badge.png'
import CardIcon from '@/assets/card.png'

const offers = [
  {
    icon: BadgeIcon,
    bgColor: 'bg-icon-gold',
    title: 'Airline Loyalty Programs',
    description: "See all your points in one place.",
    bullets: [
      'Securely connect accounts via Plaid for personalized recommendations',
      'Your points balances auto-update in real time',
      'See all flight options with personalized recommendations for your balance',
      'Get alerted when award space opens on your saved routes',
    ],
  },
  {
    icon: CardIcon,
    bgColor: 'bg-icon-teal',
    title: 'Credit Card Rewards',
    description: "Map your best path to any destination.",
    bullets: [
      'Optional: Link cards to see all transferable points in one dashboard',
      "View your card's airline transfer partners and conversion rates",
      "Get recommendations on optimal transfers for each route",
      'Alerts when transfer bonuses appear for your preferred airlines',
    ],
  },
]

function MemberOfferSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left Content - Title */}
          <div className="w-full lg:w-1/3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-primary leading-tight">
              All Your Points. All Your Options. One Dashboard.
            </h2>
          </div>

          {/* Right Content - Offers */}
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {offers.map((offer, index) => (
                <div key={index} className="flex flex-col">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg ${offer.bgColor} flex items-center justify-center mb-4`}>
                    <img src={offer.icon} alt="" className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    {offer.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4">
                    {offer.description}
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-2">
                    {offer.bullets.map((bullet, bulletIndex) => (
                      <li
                        key={bulletIndex}
                        className="text-sm text-foreground flex items-start gap-2"
                      >
                        <span className="text-muted-foreground ">•</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MemberOfferSection

