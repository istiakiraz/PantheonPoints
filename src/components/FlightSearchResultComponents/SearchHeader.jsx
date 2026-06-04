import React, {  useState } from 'react';
import { Calendar, Users, MoveRight, MoveLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

export default function SearchHeader() {
// Use a "Lazy Initializer" function to read localStorage only once on mount
  const [searchData] = useState(() => {
    // Check if we are in a browser environment to avoid SSR errors
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('flightSearchData');
      return savedData ? JSON.parse(savedData) : null;
    }
    return null;
  });

  // Helper to format the date
  const formatDate = (dateString) => {
    if (!dateString) return "Dec 15, 2025";
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="w-11/12 mx-auto 2xl:w-9/12 mt-10 bg-[#f4f9fb] py-10 px-6 rounded-3xl border border-gray-300 mb-8">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Route Section */}
        <div className="flex items-center gap-6 mb-8">
          <h1 className="text-5xl font-semibold text-cyan-600 uppercase tracking-tight">
            {searchData?.from || "LAX"}
          </h1>
          
          <div className="flex flex-col items-center justify-center text-red-500">
            <div className="flex items-center -space-x-1">
              <MoveLeft className="w-6 h-6" />
              <MoveRight className="w-6 h-6" />
            </div>
          </div>

          <h1 className="text-5xl font-semibold text-cyan-600 uppercase tracking-tight">
            {searchData?.to || "ORD"}
          </h1>
        </div>

        {/* Info & Action Section */}
        <div className="flex flex-wrap items-center justify-center gap-12 w-full">
          
          {/* Date Info */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-400 text-xs font-medium ml-7">Date</span>
            <div className="flex items-center gap-2 text-[#2d5a84] font-bold">
              <Calendar className="w-5 h-5" />
              <span>{formatDate(searchData?.date)}</span>
            </div>
          </div>

          {/* Passenger Info */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-400 text-xs font-medium ml-7">Passenger</span>
            <div className="flex items-center gap-2 text-[#2d5a84] font-bold">
              <Users className="w-5 h-5" />
              <span className="capitalize">{searchData?.passengers || "1"}</span>
            </div>
          </div>

          {/* Edit Button */}
          <div className="ml-4">
           <Link to="/edit-flight-search" >
            <Button 
              variant="outline" 
              className="border-[#2d5a84] text-[#2d5a84] cursor-pointer hover:bg-blue-50 px-8 py-6 rounded-xl font-bold text-xs tracking-widest uppercase"
            >
              Edit Search
            </Button>
           </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
