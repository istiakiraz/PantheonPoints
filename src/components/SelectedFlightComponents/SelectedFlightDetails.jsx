import React, { useState } from 'react';
import { Clock, Calendar, Users, Briefcase, MoveRight } from 'lucide-react';
import { format } from 'date-fns';

export default function SelectedFlightDetails() {
 // Use a "Lazy Initializer" function to read localStorage only once on mount
   const [searchData] = useState(() => {
     // Check if we are in a browser environment to avoid SSR errors
     if (typeof window !== 'undefined') {
       const savedData = localStorage.getItem('flightSearchData');
       return savedData ? JSON.parse(savedData) : null;
     }
     return null;
   });

  // Helper to format dates safely
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return format(new Date(dateString), "MMM dd, yyyy");
  };

  // If data hasn't loaded yet, show a simple placeholder or return null
  if (!searchData) return null;

  const details = [
    { 
      label: "Total Duration", 
      value: "14h 30m", // Hardcoded as per design or calculated later
      icon: <Clock className="w-4 h-4" /> 
    },
    { 
      label: "Date", 
      value: formatDate(searchData.departureDate), 
      icon: <Calendar className="w-4 h-4" /> 
    },
    { 
      label: "Passenger", 
      value: `${searchData.passengers} ${searchData.passengers === '1' ? 'Adult' : 'Passengers'}`, 
      icon: <Users className="w-4 h-4" /> 
    },
    { 
      label: "Cabin Class", 
      value:  "Business", 
      icon: <Briefcase className="w-4 h-4" /> 
    },
  ];

  return (
    <div className="w-11/12 2xl:w-9/12 mx-auto bg-white border border-gray-200 rounded-2xl p-3 md:p-6 overflow-hidden lg:mt-20 my-10">
      {/* Top Header Section */}
      <div className="bg-cyan-50/70 py-10 rounded-2xl border border-cyan-100 flex flex-col items-center justify-center">
        <h2 className="text-[#003061] font-semibold text-xl mb-6">Flight Details</h2>
        <div className="flex items-center gap-6">
          {/* Dynamic From */}
          <span className="text-4xl md:text-5xl font-semibold text-[#009bb3] tracking-tight uppercase">
            {searchData.from || 'LAX'}
          </span>
          
          <div className="flex items-center">
            <MoveRight className="text-[#ff5c5c] w-8 h-8 md:w-10 md:h-10" strokeWidth={2.5} />
            <MoveRight className="text-[#ff5c5c] w-8 h-8 md:w-10 md:h-10 -ml-4 rotate-180" strokeWidth={2.5} />
          </div>

          {/* Dynamic To */}
          <span className="text-4xl md:text-5xl font-semibold text-[#009bb3] tracking-tight uppercase">
            {searchData.to || 'ORD'}
          </span>
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 md:px-10 bg-gray-50/80 rounded-2xl mt-4 py-6 border border-gray-100">
        {details.map((item, index) => (
          <div key={index} className="flex flex-col gap-1">
            <span className="text-gray-400 text-[11px] font-semibold uppercase tracking-wider">
              {item.label}
            </span>
            <div className="flex items-center gap-2 text-[#003061] font-semibold text-sm md:text-base">
              <span className="text-[#003061]/50">{item.icon}</span>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}