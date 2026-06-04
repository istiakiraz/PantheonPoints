import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import Logo from '@/assets/img/logo.png'
import SantoriniImage from '@/assets/img/Santorini_image.png'

function SignUp() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [agreeTerms, setAgreeTerms] = useState(false)
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Sign up:', formData, { agreeTerms })
        // Handle sign up
    }

    return (
        <div className="h-screen flex p-4">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-20 xl:px-28 py-[100px]">
                {/* Logo */}
                <Link to="/" className="mb-16">
                    <img
                        src={Logo}
                        alt="Pantheon Points"
                        className="h-20 w-auto"
                    />
                </Link>

                {/* Welcome Text */}
                <div className="mb-8">
                    <h1 className="text-4xl lg:text-5xl font-medium text-primary mb-3">
                        Sign Up for an Account
                    </h1>
                    <p className="text-muted-foreground">
                        Empower your team with insights, feedback, and meaningful progress.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* First Name & Last Name Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="firstName" className="text-primary font-medium">
                                First Name
                            </Label>
                            <Input
                                id="firstName"
                                name="firstName"
                                placeholder="Devid"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                className="bg-gray-50 border-gray-200 h-12 rounded-lg"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lastName" className="text-primary font-medium">
                                Last Name
                            </Label>
                            <Input
                                id="lastName"
                                name="lastName"
                                placeholder="Adam"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                className="bg-gray-50 border-gray-200 h-12 rounded-lg"
                            />
                        </div>
                    </div>

                    {/* Email Address */}
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-primary font-medium">
                            Email Address
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="darwis@shopswift.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="bg-gray-50 border-gray-200 h-12 rounded-lg"
                        />
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-primary font-medium">
                            Password
                        </Label>
                        <div className="relative">
                            <Input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleInputChange}
                                className="bg-gray-50 border-gray-200 h-12 rounded-lg pr-12"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? (
                                    <Eye className="w-5 h-5" />
                                ) : (
                                    <EyeOff className="w-5 h-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="text-primary font-medium">
                            Confirm Password
                        </Label>
                        <div className="relative">
                            <Input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                className="bg-gray-50 border-gray-200 h-12 rounded-lg pr-12"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showConfirmPassword ? (
                                    <Eye className="w-5 h-5" />
                                ) : (
                                    <EyeOff className="w-5 h-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Terms & Conditions */}
                    <div className="flex items-start gap-2">
                        <input
                            type="checkbox"
                            id="agreeTerms"
                            checked={agreeTerms}
                            onChange={(e) => setAgreeTerms(e.target.checked)}
                            className="w-5 h-5 mt-0.5 rounded border-gray-300 text-teal focus:ring-teal accent-teal"
                        />
                        <label htmlFor="agreeTerms" className="text-sm text-muted-foreground cursor-pointer">
                            Are you agree to Pantheon Points{' '}
                            <Link to="/terms" className="text-teal hover:underline font-medium">
                                Terms of Condition
                            </Link>{' '}
                            and{' '}
                            <Link to="/privacy" className="text-teal hover:underline font-medium">
                                Privacy Policy
                            </Link>
                        </label>
                    </div>

                    {/* Sign Up Button */}
                    <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-white font-medium h-12 rounded-[16px] text-base"
                    >
                        SIGN UP
                    </Button>
                </form>

                {/* Sign In Link */}
                <p className="text-center mt-auto pt-12 text-muted-foreground">
                    Already had an account?{' '}
                    <Link to="/signin" className="text-teal font-medium hover:underline">
                        SIGN IN
                    </Link>
                </p>
            </div>

            {/* Right Side - Image */}
            <div className="hidden lg:block lg:w-1/2">
                <img
                    src={SantoriniImage}
                    alt="Santorini"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    )
}

export default SignUp
