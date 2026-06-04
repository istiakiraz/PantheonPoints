import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

// UI Components
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

export default function FlightSearchForm() {
  const navigate = useNavigate();

  const { register, handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      tripType: 'roundtrip',
      stops: 'any',
      from: '',
      to: '',
      departureDate: null,
      returnDate: null,
      passengers: '',
      cabinClass: ''
    }
  });

  const tripType = watch('tripType');
  const stops = watch('stops');

  const onSubmit = (data) => {
    // Basic Validation
    if (!data.from || !data.to || !data.departureDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Save to localStorage
    localStorage.setItem('flightSearchData', JSON.stringify(data));
    
    // Navigate to results
    navigate('/flight-search');
  };

  return (
    <div className="2xl:w-9/12 w-11/12  mx-auto p-6 bg-white rounded-3xl mb-10 border border-gray-200">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Trip Type Toggle */}
        <div className="flex gap-2 p-1 bg-gray-50 rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setValue('tripType', 'roundtrip')}
            className={cn("px-6 py-2 text-xs font-bold rounded-lg transition-all", 
              tripType === 'roundtrip' ? "bg-white text-blue-900 shadow-sm" : "text-gray-400 hover:text-gray-600")}
          >
            Round Trip
          </button>
          <button
            type="button"
            onClick={() => setValue('tripType', 'oneway')}
            className={cn("px-6 py-2 text-xs font-bold rounded-lg transition-all", 
              tripType === 'oneway' ? "bg-white text-blue-900 shadow-sm" : "text-gray-400 hover:text-gray-600")}
          >
            One Way
          </button>
        </div>

        {/* Number of Stops */}
        <div className="space-y-3">
          <label className="text-xs font-bold mb-2 text-blue-900 ">Number of Stops</label>
          <div className="flex gap-3">
            {['any', 'non-stop', '1 stop', '2 stops'].map((stop) => (
              <button
                key={stop}
                type="button"
                onClick={() => setValue('stops', stop)}
                className={cn(
                  "px-6 py-2.5 text-xs font-medium rounded-xl border transition-all capitalize",
                  stops === stop 
                    ? "border-blue-900 bg-blue-50/50 text-blue-900 shadow-sm" 
                    : "border-gray-100 text-gray-400 hover:bg-gray-50"
                )}
              >
                {stop}
              </button>
            ))}
          </div>
        </div>

        {/* Main Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          
          {/* From */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-blue-900 ">From</label>
            <div className="relative">
              <select 
                {...register('from')}
                className="w-full h-12 px-4 bg-gray-50 border-none rounded-xl text-sm text-gray-700 appearance-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select departure city</option>
                <option value="LAX">Los Angeles (LAX)</option>
                <option value="JFK">New York (JFK)</option>
                <option value="ORD">Chicago (ORD)</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* To */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-blue-900 ">To</label>
            <div className="relative">
              <select 
                {...register('to')}
                className="w-full h-12 px-4 bg-gray-50 border-none rounded-xl text-sm text-gray-700 appearance-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select arrival city</option>
                <option value="ORD">Chicago (ORD)</option>
                <option value="CDG">Paris (CDG)</option>
                <option value="LHR">London (LHR)</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Departure Date */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-blue-900 ">Departure</label>
            <Controller
              control={control}
              name="departureDate"
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="w-full h-12 px-4 bg-gray-50 rounded-xl text-sm text-left flex items-center justify-between text-gray-600">
                      {field.value ? format(field.value, "PPP") : "Select date"}
                      <CalendarIcon className="w-4 h-4 text-gray-400" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} />
                  </PopoverContent>
                </Popover>
              )}
            />
          </div>

          {/* Return Date */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-blue-900 ">Return</label>
            <Controller
              control={control}
              name="returnDate"
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <button 
                      disabled={tripType === 'oneway'}
                      className={cn(
                        "w-full h-12 px-4 bg-gray-50 rounded-xl text-sm text-left flex items-center justify-between",
                        tripType === 'oneway' ? "opacity-50 cursor-not-allowed" : "text-gray-600"
                      )}
                    >
                      {field.value ? format(field.value, "PPP") : "Select date"}
                      <CalendarIcon className="w-4 h-4 text-gray-400" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} />
                  </PopoverContent>
                </Popover>
              )}
            />
          </div>

          {/* Passengers */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-blue-900 ">Passengers</label>
            <div className="relative">
              <select 
                {...register('passengers')}
                className="w-full h-12 px-4 bg-gray-50 border-none rounded-xl text-sm text-gray-700 appearance-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select passengers</option>
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="family">Family (2+2)</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Cabin Class */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-blue-900 ">Cabin Class</label>
            <div className="relative">
              <select 
                {...register('cabinClass')}
                className="w-full h-12 px-4 bg-gray-50 border-none rounded-xl text-sm text-gray-700 appearance-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select class</option>
                <option value="Economy">Economy</option>
                <option value="Business">Business</option>
                <option value="First">First Class</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <Button 
          type="submit"
          className="w-full h-10 text-white uppercase  tracking-widest rounded-xl mt-4"
        >
          Search Flights
        </Button>
      </form>
    </div>
  );
}