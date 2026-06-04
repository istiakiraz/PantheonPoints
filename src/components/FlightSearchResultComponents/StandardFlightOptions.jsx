import React, {  useState } from "react";
import { Plane, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const FlightCard = ({
  airline,
  flightNo,
  departure,
  arrival,
  duration,
  cost,
  searchData,
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-gray-100 rounded-xl p-6 mb-4 border border-gray-100 ">
      <div className="w-full">
        {/* Left: Airline Info */}
        <div className="flex items-start gap-4 mb-4 md:mb-6 w-full md:w-1/4">
          <div className="bg-cyan-600 p-2 rounded-lg">
            <Plane className="text-white -rotate-45 w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 text-sm">{airline}</h4>
            <p className="text-gray-400 text-xs">{flightNo}</p>
          </div>
        </div>

        {/* Middle: Flight Schedule */}
        <div className="flex flex-1 items-center justify-between mb-4 md:mb-0 lg:pr-8 w-full py-6 md:py-0">
          <div className="text-left">
            <h2 className="text-3xl font-bold text-primary">
              {departure.time}
            </h2>
            {/* Dynamic Airport from LocalStorage */}
            <p className="font-bold text-gray-500 text-sm mt-1 uppercase">
              {searchData?.from || departure.airport}
            </p>
            <p className="text-gray-400 text-xs">{departure.date}</p>
          </div>

          <div className="flex flex-col items-center flex-1 px-4">
            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
              <span className="border border-gray-300 rounded-full p-0.5">
                <Clock className="w-3 h-3" />
              </span>
              {duration}
            </div>
            <div className="relative w-full flex items-center">
              <div className="h-0.5 w-full bg-gray-200"></div>
              <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
            <p className="text-gray-400 text-xs mt-1">Nonstop</p>
          </div>

          <div className="text-right">
            <h2 className="text-3xl font-bold text-primary">{arrival.time}</h2>
            {/* Dynamic Airport from LocalStorage */}
            <p className="font-bold text-gray-500 text-sm mt-1 uppercase">
              {searchData?.to || arrival.airport}
            </p>
            <p className="text-gray-400 text-xs">{arrival.date}</p>
          </div>
        </div>
      </div>

      <div className="hidden md:block w-px h-24 bg-gray-200 mx-8"></div>

      <div className="flex flex-col items-end w-full md:w-1/5">
        <div className="text-right mb-4">
          <h2 className="text-4xl font-semibold text-primary leading-none">
            {cost.toLocaleString()}
          </h2>
          <p className="text-gray-400 text-xs mt-1">Points</p>
          {/* Optional: Show Loyalty Program */}
          <p className="text-[10px] text-cyan-600 font-bold uppercase mt-1">
            {searchData?.loyaltyProgram} Partner
          </p>
        </div>
        <Link to="/selected-flight">
          <Button className="font-medium py-3 px-6 rounded-lg transition-colors text-sm uppercase cursor-pointer tracking-wide w-full">
            Select Flight
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default function StandardFlightOptions() {
 // Use a "Lazy Initializer" function to read localStorage only once on mount
   const [searchData] = useState(() => {
     // Check if we are in a browser environment to avoid SSR errors
     if (typeof window !== 'undefined') {
       const savedData = localStorage.getItem('flightSearchData');
       return savedData ? JSON.parse(savedData) : null;
     }
     return null;
   });

  // Helper to format the ISO date string
  const formatDate = (dateString) => {
    if (!dateString) return "Dec 15, 2025";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const flightData = {
    airline: "United Airlines",
    flightNo: "UA 123",
    departure: {
      time: "9:05",
      airport: searchData?.from || "LAX",
      date: formatDate(searchData?.date),
    },
    arrival: {
      time: "3:45",
      airport: searchData?.to || "ORD",
      date: formatDate(searchData?.date),
    },
    duration: "7h 15m",
    cost: 18235,
  };

  return (
    <div className="2xl:w-9/12 w-11/12 rounded-2xl p-3 md:p-6 border mx-auto my-10 bg-white ">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-semibold text-primary">
            Standard Flight Options
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Showing flights for{" "}
            <span className="font-semibold text-gray-700">
              {searchData?.passengers || "1 Adult"}
            </span>
          </p>
        </div>
        {searchData?.way === "oneway" && (
          <span className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase">
            One Way
          </span>
        )}
      </header>

      <div className="space-y-4">
        <FlightCard {...flightData} searchData={searchData} />
        <FlightCard {...flightData} searchData={searchData} />
        <FlightCard {...flightData} searchData={searchData} />
      </div>
    </div>
  );
}
