import { useState, useEffect } from 'react'
import { Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'
import {  useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

function SearchForm() {
    const navigate = useNavigate()
    const [isOneWay, setIsOneWay] = useState(false)
    const [date, setDate] = useState()
    const [startDate, setStartDate] = useState()
    const [endDate, setEndDate] = useState()
    const [formData, setFormData] = useState({
        from: '',
        to: '',
        way: 'roundtrip',
        passengers: '',
        loyaltyProgram: ''
    })

    // Watch the 'way' field to determine calendar type
    useEffect(() => {
        setIsOneWay(formData.way === 'oneway')
    }, [formData.way])

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault()
        
        const searchData = {
            ...formData,
            date: isOneWay ? date : undefined,
            startDate: !isOneWay ? startDate : undefined,
            endDate: !isOneWay ? endDate : undefined
        }
        
        // Store form data in localStorage
        localStorage.setItem('flightSearchData', JSON.stringify(searchData))
        
        // Navigation happens via Link component
        navigate('/flight-search')
       
    }

    const handleInputChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        
        // Reset dates when changing way type
        if (name === 'way') {
            if (value === 'oneway') {
                setDate(undefined)
                setStartDate(undefined)
                setEndDate(undefined)
            } else {
                setDate(undefined)
                setStartDate(undefined)
                setEndDate(undefined)
            }
        }
    }

    return (
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <form onSubmit={handleSubmit}>
                <div className="bg-white/20 backdrop-blur-md rounded-xl shadow-xl p-4 lg:p-6 border border-white/30">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 items-end">
                        {/* From */}
                        <div className="lg:col-span-1">
                            <label className="block text-sm font-medium text-white mb-2">From</label>
                            <Select 
                                value={formData.from}
                                onValueChange={(value) => handleInputChange('from', value)}
                                required
                            >
                                <SelectTrigger className="w-full  bg-white/90 border-white/50 h-11! text-gray-700">
                                    <SelectValue placeholder="Select origin" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="jfk">New York (JFK)</SelectItem>
                                    <SelectItem value="lax">Los Angeles (LAX)</SelectItem>
                                    <SelectItem value="ord">Chicago (ORD)</SelectItem>
                                    <SelectItem value="lhr">London (LHR)</SelectItem>
                                    <SelectItem value="cdg">Paris (CDG)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* To */}
                        <div className="lg:col-span-1">
                            <label className="block text-sm font-medium text-white mb-2">To</label>
                            <Select 
                                value={formData.to}
                                onValueChange={(value) => handleInputChange('to', value)}
                                required
                            >
                                <SelectTrigger className="w-full bg-white/90 border-white/50 h-11! text-gray-700">
                                    <SelectValue placeholder="Select destination" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="jfk">New York (JFK)</SelectItem>
                                    <SelectItem value="lax">Los Angeles (LAX)</SelectItem>
                                    <SelectItem value="ord">Chicago (ORD)</SelectItem>
                                    <SelectItem value="lhr">London (LHR)</SelectItem>
                                    <SelectItem value="cdg">Paris (CDG)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Way */}
                        <div className="lg:col-span-1">
                            <label className="block text-sm font-medium text-white mb-2">Way</label>
                            <Select 
                                value={formData.way}
                                onValueChange={(value) => handleInputChange('way', value)}
                            >
                                <SelectTrigger className="w-full bg-white/90 border-white/50 h-11! text-gray-700">
                                    <SelectValue placeholder="Select way" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="oneway">One Way</SelectItem>
                                    <SelectItem value="roundtrip">Round Trip</SelectItem>
                                    <SelectItem value="multicity">Multi-City</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Date - Changes based on trip type */}
                        <div className="lg:col-span-1">
                            <label className="block text-sm font-medium text-white mb-2">Date</label>
                            <div className="relative">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <button
                                            type="button"
                                            className={cn(
                                                "w-full h-11! px-3 pr-10 bg-white/90 border border-white/50 rounded-md text-sm text-left",
                                                (isOneWay ? !date : (!startDate || !endDate))
                                                    ? "text-gray-500"
                                                    : "text-gray-700"
                                            )}
                                        >
                                            {isOneWay ? (
                                                date ? format(date, "MMM dd, yyyy") : "Select date"
                                            ) : (
                                                startDate && endDate 
                                                    ? `${format(startDate, "MMM dd")} - ${format(endDate, "MMM dd")}`
                                                    : "Select date range"
                                            )}
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        {isOneWay ? (
                                            <CalendarComponent
                                                mode="single"
                                                selected={date}
                                                onSelect={(selectedDate) => {
                                                    setDate(selectedDate)
                                                }}
                                                initialFocus
                                                className="rounded-md border"
                                            />
                                        ) : (
                                            <CalendarComponent
                                                mode="range"
                                                selected={{
                                                    from: startDate,
                                                    to: endDate
                                                }}
                                                onSelect={(range) => {
                                                    setStartDate(range?.from)
                                                    setEndDate(range?.to)
                                                }}
                                                initialFocus
                                                className="rounded-md border"
                                            />
                                        )}
                                    </PopoverContent>
                                </Popover>
                                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 pointer-events-none" />
                            </div>
                        </div>

                        {/* Passengers */}
                        <div className="lg:col-span-1">
                            <label className="block text-sm font-medium text-white mb-2">Passengers</label>
                            <Select 
                                value={formData.passengers}
                                onValueChange={(value) => handleInputChange('passengers', value)}
                                required
                            >
                                <SelectTrigger className="w-full bg-white/90 border-white/50 h-11! text-gray-700">
                                    <SelectValue placeholder="Select passengers" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">1 Adult</SelectItem>
                                    <SelectItem value="2">2 Adults</SelectItem>
                                    <SelectItem value="3">3 Adults</SelectItem>
                                    <SelectItem value="4">4 Adults</SelectItem>
                                    <SelectItem value="family">2 Adults + 2 Children</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Loyalty Program */}
                        <div className="lg:col-span-1">
                            <label className="block text-sm font-medium text-white mb-2">Loyalty Program</label>
                            <Select 
                                value={formData.loyaltyProgram}
                                onValueChange={(value) => handleInputChange('loyaltyProgram', value)}
                            >
                                <SelectTrigger className="w-full bg-white/90 border-white/50 h-11! text-gray-700">
                                    <SelectValue placeholder="Select program" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="amex">American Express</SelectItem>
                                    <SelectItem value="chase">Chase Ultimate Rewards</SelectItem>
                                    <SelectItem value="citi">Citi ThankYou</SelectItem>
                                    <SelectItem value="capital">Capital One Miles</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Search Button */}
                        <div className="lg:col-span-1">
                          
                                <Button 
                                    type="button"
                                    className="w-full h-11! bg-primary hover:bg-primary/90 text-white font-semibold"
                                    onClick={(e) => {
                                        // Validate required fields
                                        if (!formData.from || !formData.to || !formData.passengers) {
                                            e.preventDefault()
                                            toast.error('Please fill in all required fields')
                                            return
                                        }
                                        
                                        // Validate dates based on trip type
                                        if (isOneWay && !date) {
                                            e.preventDefault()
                                            toast.error('Please select a date')
                                            return
                                        }
                                        
                                        if (!isOneWay && (!startDate || !endDate)) {
                                            e.preventDefault()
                                            toast.error('Please select a date range')
                                            return
                                        }
                                        
                                        handleSubmit(e)
                                    }}
                                >
                                    SEARCH
                                </Button>
                           
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default SearchForm
