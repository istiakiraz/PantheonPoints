import React, { useState } from 'react';
import { Plane, Clock, ArrowUpDown } from 'lucide-react';

const ItinerarySegment = ({ airline, flightNo, depart, arrive, duration, cabin, isLast }) => (
  <div className="relative flex flex-col gap-6">
    {/* Airline Header */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="bg-cyan-600 p-2 rounded-lg">
          <Plane className="text-white -rotate-45 w-5 h-5" />
        </div>
        <div className="flex items-center gap-2">
          <h4 className="font-semibold text-primary text-sm">{airline}</h4>
          <span className="text-gray-300 text-xs">•</span>
          <p className="text-gray-400 text-xs">{flightNo}</p>
        </div>
      </div>
      <div className="bg-cyan-50 text-cyan-600 px-4 py-1.5 rounded-full text-xs font-semibold">
        {cabin}
      </div>
    </div>

    {/* Schedule Row */}
    <div className="flex gap-16 ml-14">
      <div className="space-y-1">
        <p className="text-gray-400 text-[10px] uppercase font-semibold tracking-wider">Depart</p>
        <h3 className="text-primary font-semibold text-base">{depart.airport} {depart.time}</h3>
        <p className="text-gray-400 text-[10px]">{depart.date}</p>
      </div>

      <div className="space-y-1 text-right md:text-left">
        <p className="text-gray-400 text-[10px] uppercase font-semibold tracking-wider">Arrive</p>
        <h3 className="text-primary font-semibold text-base">{arrive.airport} {arrive.time}</h3>
        <p className="text-gray-400 text-[10px]">{arrive.date}</p>
      </div>
    </div>

    {/* Duration Info */}
    <div className="flex items-center gap-2 ml-14 text-gray-400">
      <Clock className="w-3 h-3" />
      <span className="text-[10px] font-medium">{duration} Flight Duration</span>
    </div>

    {/* Vertical Connection Line with Red Arrows */}
    {!isLast && (
      <div className="absolute left-[22px] top-12 -bottom-6 w-px flex flex-col items-center">
        <div className="w-px h-full border-l border-dashed border-gray-200"></div>
        <div className="absolute top-1/2 -translate-y-1/2 bg-white py-2">
          <div className="flex flex-col items-center -space-y-2 text-red-500">
             <ArrowUpDown className="w-4 h-4" />
          </div>
        </div>
      </div>
    )}
  </div>
);

export default function DetailedItinerary() {
  const [searchData] = useState(() => {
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

  const segments = [
    {
      airline: "United Airlines",
      flightNo: "UA 123",
      depart: { airport: searchData?.from || "JFK", time: "8:30 AM", date: formatDate(searchData?.date) },
      arrive: { airport: "LHR", time: "8:45 PM", date: formatDate(searchData?.date) },
      duration: "7h 15m",
      cabin: "Business"
    },
    {
      airline: "British Airways",
      flightNo: "BA 456",
      depart: { airport: "LHR", time: "11:30 PM", date: formatDate(searchData?.date) },
      arrive: { airport: searchData?.to || "CDG", time: "1:45 AM", date: "Dec 16, 2025" },
      duration: "1h 15m",
      cabin: "Business"
    }
  ];

  return (
    <div className="2xl:w-9/12 w-11/12 mx-auto bg-white border border-gray-200 mb-10 rounded-3xl p-8 ">
      <h2 className="text-2xl font-semibold text-cyan-600 mb-10">Detailed Itinerary</h2>
      
      <div className="flex flex-col gap-12">
        {segments.map((segment, index) => (
          <ItinerarySegment 
            key={index} 
            {...segment} 
            isLast={index === segments.length - 1} 
          />
        ))}
      </div>
    </div>
  );
}
