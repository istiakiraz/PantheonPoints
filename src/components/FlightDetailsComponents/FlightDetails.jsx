import React, {  useState } from 'react';
import { Calendar, Users, Clock, Briefcase, MoveRight, MoveLeft } from 'lucide-react';

export default function FlightDetails() {


// Use a "Lazy Initializer" function to read localStorage only once on mount
  const [searchData] = useState(() => {
    // Check if we are in a browser environment to avoid SSR errors
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('flightSearchData');
      return savedData ? JSON.parse(savedData) : null;
    }
    return null;
  });

  const formatDate = (dateString) => {
    if (!dateString) return "Dec 15, 2025";
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const details = [
    {
      label: "Total Duration",
      value: "14h 30m", // Mock value as per image
      icon: <Clock className="w-4 h-4 text-primary" />
    },
    {
      label: "Date",
      value: formatDate(searchData?.date),
      icon: <Calendar className="w-4 h-4 text-primary" />
    },
    {
      label: "Passengers",
      value: searchData?.passengers === "family" ? "4 Adults" : (searchData?.passengers || "1 Adult"),
      icon: <Users className="w-4 h-4 text-primary" />
    },
    {
      label: "Cabin",
      value: "Business", // Defaulting to image style
      icon: <Briefcase className="w-4 h-4 text-primary" />
    }
  ];

  return (
    <div className="2xl:w-9/12 w-11/12 mx-auto bg-white border border-gray-200 rounded-3xl p-8 my-10 ">
      <div className="flex flex-col gap-6">
        
        {/* Route Header */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-cyan-600">Flight Details</h2>
          <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
            <span>{searchData?.from || "JFK"}</span>
            <div className="flex items-center -space-x-1 text-red-500">
              <MoveLeft className="w-4 h-4" />
              <MoveRight className="w-4 h-4" />
            </div>
            <span>{searchData?.to || "CDG"}</span>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-2">
          {details.map((item, index) => (
            <div key={index} className="flex flex-col gap-2">
              <span className="text-gray-400 text-[11px] font-medium uppercase tracking-wide">
                {item.label}
              </span>
              <div className="flex items-center gap-2">
                {item.icon}
                <span className="text-primary font-bold text-sm">
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}