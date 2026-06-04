import React, { useState } from 'react';
import { Plane, Clock, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

const SaverFlightCard = ({ airline, flightNo, departure, arrival, duration, cost, originalCost, searchData }) => {
  return (
    <div className="flex flex-col bg-gray-100 rounded-2xl p-6 mb-4 border border-gray-100 ">
      
      {/* Top Badges Row */}
      <div className="flex flex-wrap gap-2 mb-6">
        <div className="flex items-center gap-1.5 bg-[#004a7c] text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
          <Zap className="w-3 h-3 fill-current" />
          Saver Flight
        </div>
        <div className=" text-[#22c55e] border border-[#22c55e] px-3 py-1 rounded-md text-[10px] font-bold">
          Save 33% (6,150 Points)
        </div>
        <div className="bg-[#44bd32] text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase">
          Live Pricing
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className='w-full'>
          {/* Airline Info */}
          <div className="flex items-start gap-4 mb-4 md:mb-6 w-full md:w-1/4">
            <div className="bg-cyan-600 p-2 rounded-lg">
              <Plane className="text-white -rotate-45 w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-700 text-sm">{airline}</h4>
              <p className="text-gray-400 text-xs">{flightNo}</p>
            </div>
          </div>

          {/* Schedule */}
          <div className="flex flex-1 items-center justify-between mb-4 md:mb-0 lg:pr-8 w-full py-2">
            <div className="text-left">
              <h2 className="text-3xl font-bold text-primary">{departure.time}</h2>
              <p className="font-bold text-gray-400 text-xs mt-1 uppercase tracking-tight">{searchData?.from || departure.airport}</p>
              <p className="text-gray-300 text-[10px] font-medium">{departure.date}</p>
            </div>

            <div className="flex flex-col items-center flex-1 px-4">
              <div className="flex items-center gap-2 text-gray-400 text-[10px] mb-1">
                <Clock className="w-3 h-3" />
                {duration}
              </div>
              <div className="relative w-full flex items-center">
                <div className="h-px w-full bg-gray-200"></div>
                <div className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
              </div>
              <p className="text-gray-400 text-[10px] mt-1">Nonstop</p>
            </div>

            <div className="text-right">
              <h2 className="text-3xl font-bold text-primary">{arrival.time}</h2>
              <p className="font-bold text-gray-400 text-xs mt-1 uppercase tracking-tight">{searchData?.to || arrival.airport}</p>
              <p className="text-gray-300 text-[10px] font-medium">{arrival.date}</p>
            </div>
          </div>
        </div>

        <div className="hidden md:block w-px h-20 bg-gray-100 mx-8"></div>

        {/* Pricing */}
        <div className="flex flex-col items-end w-full md:w-1/5">
          <div className="text-right mb-4">
            <h2 className="text-4xl font-semibold text-[#00a2c1] leading-none">{cost.toLocaleString()}</h2>
            <p className="text-gray-400 text-[10px] font-bold mt-1">Points</p>
            <p className="text-gray-400 text-[10px] line-through mt-0.5">{originalCost.toLocaleString()} Points</p>
          </div>
             <Link to="/selected-flight">
          <Button className="bg-[#00a2c1] hover:bg-[#008ba5] text-white font-bold py-3 px-6 rounded-lg text-xs cursor-pointer uppercase tracking-widest w-full border-none">
            Select Saver Flight
          </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function SaverFlightOptions() {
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

  const flightData = {
    airline: "United Airlines",
    flightNo: "UA 123",
    departure: { 
      time: "9:05", 
      airport: "LAX", 
      date: formatDate(searchData?.date) 
    },
    arrival: { 
      time: "3:45", 
      airport: "ORD", 
      date: formatDate(searchData?.date) 
    },
    duration: "7h 15m",
    cost: 18235,
    originalCost: 18450
  };

  return (
    <div className="2xl:w-9/12 w-11/12 rounded-2xl p-3 md:p-6 border mx-auto my-10 lg:mb-20 bg-white">
      <div className="space-y-4">
        <SaverFlightCard {...flightData} searchData={searchData} />
        <SaverFlightCard {...flightData} searchData={searchData} />
        <SaverFlightCard {...flightData} searchData={searchData} />
      </div>
    </div>
  );
}