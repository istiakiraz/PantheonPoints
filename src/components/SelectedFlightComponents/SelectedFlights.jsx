import React, {  useState } from 'react';
import { Plane, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

export default function SelectedFlights() {
// Use a "Lazy Initializer" function to read localStorage only once on mount
  const [searchData] = useState(() => {
    // Check if we are in a browser environment to avoid SSR errors
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('flightSearchData');
      return savedData ? JSON.parse(savedData) : null;
    }
    return null;
  });

  if (!searchData) return null;

  return (
    <div className="w-11/12 2xl:w-9/12 mx-auto bg-white border border-gray-100 rounded-2xl p-6 md:p-8 my-6">
      <h2 className="text-primary text-2xl font-semibold mb-8">Your Selected Flights</h2>

      <Link to="/flight-details" className="relative bg-gray-100 border border-gray-100 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Airline Info */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="bg-[#009bb3] p-3 rounded-xl">
            <Plane className="text-white -rotate-45 w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-primary font-semibold text-sm">United Airlines</span>
            <span className="text-gray-400 text-xs">UA 123</span>
          </div>
        </div>

        {/* Dynamic Flight Times & Route */}
        <div className="flex flex-1 items-center justify-center gap-4 md:gap-12 w-full">
          {/* Departure */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-[10px] uppercase font-semibold tracking-wider mb-1">Depart</p>
            <p className="text-primary text-3xl font-semibold">9:05 AM</p>
            <p className="text-primary font-semibold text-xs uppercase">{searchData.from}</p>
            <p className="text-gray-400 text-[10px]">
              {searchData.departureDate ? format(new Date(searchData.departureDate), "MMM dd, yyyy") : "N/A"}
            </p>
          </div>

          {/* Duration Visual */}
          <div className="flex flex-col items-center flex-1 max-w-[150px]">
            <span className="text-gray-400 text-[10px] flex items-center gap-1 mb-1">
              <Clock className="w-3 h-3" /> 7h 15m
            </span>
            <div className="relative w-full h-[2px] bg-gray-200">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
            <span className="text-gray-400 text-[10px] mt-1 uppercase tracking-tighter">
              {searchData.stops === "any" ? "Nonstop" : searchData.stops}
            </span>
          </div>

          {/* Arrival */}
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-[10px] uppercase font-semibold tracking-wider mb-1">Arrive</p>
            <p className="text-primary text-3xl font-semibold">8:45 PM</p>
            <p className="text-primary font-semibold text-xs uppercase">{searchData.to}</p>
            <p className="text-gray-400 text-[10px]">
              {searchData.departureDate ? format(new Date(searchData.departureDate), "MMM dd, yyyy") : "N/A"}
            </p>
          </div>
        </div>

        {/* Dynamic Cabin Badge */}
        <div className="absolute top-6 right-6 md:static">
          <span className="bg-[#e0f7f9] text-[#009bb3] px-4 py-1.5 rounded-full text-xs font-semibold">
            {/* {searchData.cabinClass}  */}
            Business
          </span>
        </div>

      </Link>
    </div>
  );
}
