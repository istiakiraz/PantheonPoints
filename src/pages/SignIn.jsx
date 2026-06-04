import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import Logo from '@/assets/img/logo.png'
import SantoriniImage from '@/assets/img/Santorini_image.png'

function SignIn() {
    const [showPassword, setShowPassword] = useState(false)
    const [rememberPassword, setRememberPassword] = useState(false)
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Sign in:', formData, { rememberPassword })
        // Handle sign in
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
                        Welcome Back
                    </h1>
                    <p className="text-muted-foreground">
                        Welcome back to Pantheon Points! We're thrilled to have you return.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* User Name */}
                    <div className="space-y-2">
                        <Label htmlFor="username" className="text-primary font-medium">
                            User Name
                        </Label>
                        <Input
                            id="username"
                            name="username"
                            placeholder="Devid Adam"
                            value={formData.username}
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

                    {/* Remember Password & Forgot Password */}
                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={rememberPassword}
                                onChange={(e) => setRememberPassword(e.target.checked)}
                                className="w-5 h-5 rounded border-gray-300 text-teal focus:ring-teal accent-teal"
                            />
                            <span className="text-sm text-muted-foreground">
                                Remember Password
                            </span>
                        </label>
                        <Link
                            to="/forgot-password"
                            className="text-sm text-teal hover:underline font-medium"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    {/* Sign In Button */}
                    <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-white font-medium h-12 rounded-[16px] text-base"
                    >
                        SIGN IN
                    </Button>
                </form>

                {/* Sign Up Link */}
                <p className="text-center mt-auto pt-12 text-muted-foreground">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-teal font-medium hover:underline">
                        SIGN UP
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

export default SignIn
