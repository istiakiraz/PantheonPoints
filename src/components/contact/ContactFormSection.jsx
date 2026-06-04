import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import ContactImage from '@/assets/img/contat_us.png'

const categories = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'support', label: 'Technical Support' },
    { value: 'billing', label: 'Billing & Subscriptions' },
    { value: 'partnership', label: 'Partnership' },
    { value: 'feedback', label: 'Feedback' },
]

function ContactFormSection() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        category: '',
        message: '',
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleCategoryChange = (value) => {
        setFormData((prev) => ({ ...prev, category: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Form submitted:', formData)
        // Handle form submission
    }

    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
                    {/* Left Side - Form */}
                    <div className="w-full lg:w-1/2">
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 lg:p-10">
                            <h2 className="text-2xl lg:text-3xl font-medium text-primary mb-[50px]">
                                Connect with us
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* First Name & Last Name Row */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName" className="text-primary">
                                            First Name
                                        </Label>
                                        <Input
                                            id="firstName"
                                            name="firstName"
                                            placeholder="First name here"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            className="bg-gray-50 border-gray-200 h-12 rounded-lg"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName" className="text-primary">
                                            Last Name
                                        </Label>
                                        <Input
                                            id="lastName"
                                            name="lastName"
                                            placeholder="Last name here"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            className="bg-gray-50 border-gray-200 h-12 rounded-lg"
                                        />
                                    </div>
                                </div>

                                {/* Email & Categories Row */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-primary">
                                            Email Address
                                        </Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="Email address here"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="bg-gray-50 border-gray-200 h-12 rounded-lg"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="category" className="text-primary">
                                            Categories
                                        </Label>
                                        <Select
                                            value={formData.category}
                                            onValueChange={handleCategoryChange}
                                        >
                                            <SelectTrigger className="bg-gray-50 border-gray-200 h-12! rounded-lg w-full">
                                                <SelectValue placeholder="Select categories" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categories.map((category) => (
                                                    <SelectItem
                                                        className="text-primary h-12"
                                                        key={category.value}
                                                        value={category.value}
                                                    >
                                                        {category.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="space-y-2">
                                    <Label htmlFor="message" className="text-primary">
                                        Your Message
                                    </Label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        placeholder="Type your message here"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        rows={5}
                                        className="bg-gray-50 border-gray-200 rounded-lg resize-none h-[135px]"
                                    />
                                </div>

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    className="w-full bg-primary hover:bg-primary/90 text-white font-medium h-12 rounded text-base mt-[50px]"
                                >
                                    SEND MESSAGE
                                </Button>
                            </form>
                        </div>
                    </div>

                    {/* Right Side - Image */}
                    <div className="w-full lg:w-1/2">
                        <img
                            src={ContactImage}
                            alt="Customer support representative"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactFormSection
