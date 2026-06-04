import GradientBg from '@/assets/img/gradient.png'

function ContactHeroSection() {
    return (
        <section
            className="relative bg-no-repeat bg-cover bg-center min-h-[50vh] flex items-center justify-center bg-primary"
            style={{
                backgroundImage: `url(${GradientBg})`,
            }}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
                <div className="text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-white mb-4">
                        Contact Us
                    </h1>
                    <p className="text-white/80 text-base lg:text-lg max-w-xl mx-auto">
                        Let us know how we can help you
                    </p>
                </div>
            </div>
        </section>
    )
}

export default ContactHeroSection
