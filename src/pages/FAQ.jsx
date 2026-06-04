import FAQHeroSection from '@/components/faq/FAQHeroSection'
import FAQContentSection from '@/components/faq/FAQContentSection'
import AboutCTASection from '@/components/about/AboutCTASection'

function FAQ() {
    return (
        <div className="bg-background">
            <FAQHeroSection />
            <FAQContentSection />
            <AboutCTASection />
        </div>
    )
}

export default FAQ
