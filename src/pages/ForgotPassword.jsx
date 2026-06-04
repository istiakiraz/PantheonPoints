import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import Logo from '@/assets/img/logo.png'
import SantoriniImage from '@/assets/img/Santorini_image.png'

function ForgotPassword() {
    const [email, setEmail] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Send reset code to:', email)
        // Handle forgot password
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
                        Forget Password
                    </h1>
                    <p className="text-muted-foreground">
                        Just enter the email address associated with your account, and we'll send you instructions on how to reset your password.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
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
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-gray-50 border-gray-200 h-12 rounded-lg"
                        />
                    </div>

                    {/* Send Code Button */}
                    <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-white font-medium h-12 rounded-[16px] text-base"
                    >
                        SEND CODE
                    </Button>
                </form>

                {/* Back to Sign In Link */}
                <p className="text-center mt-auto pt-12 text-muted-foreground">
                    Remember your password?{' '}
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

export default ForgotPassword
