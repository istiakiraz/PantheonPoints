import ContactHeroSection from '@/components/contact/ContactHeroSection'
import ContactFormSection from '@/components/contact/ContactFormSection'
import ContactInfoSection from '@/components/contact/ContactInfoSection'
import AboutCTASection from '@/components/about/AboutCTASection'

function Contact() {
    return (
        <div className="bg-background">
            <ContactHeroSection />
            <ContactFormSection />
            <ContactInfoSection />
            <AboutCTASection />
        </div>
    )
}

export default Contact
