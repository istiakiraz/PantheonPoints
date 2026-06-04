import React from 'react';
import { Zap, TrendingDown } from 'lucide-react';

export default function AIPoweredFlights() {
  return (
    <div className="w-11/12 2xl:w-9/12 mx-auto bg-linear-to-r from-[#5a84ff] via-[#a855f7] to-[#ec4899] rounded-2xl p-8 mb-10 text-white">
      <div className="flex flex-col gap-6">
        
        {/* Header Section */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8 fill-white/20" />
            <h2 className="text-4xl font-semibold tracking-tight">
              AI-Powered Saver Flights
            </h2>
          </div>
          <p className="text-white/80 text-sm font-medium ml-1">
            Save up to 40% on points with our intelligent flight matching system
          </p>
        </div>

        {/* Badges Section */}
        <div className="flex flex-wrap gap-3 mt-2">
          {/* Badge 1 */}
          <div className="flex items-center gap-2 bg-white/10 border border-white/30 px-4 py-2 rounded-xl backdrop-blur-sm">
            <TrendingDown className="w-4 h-4" />
            <span className="text-xs font-semibold">Lower Points Required</span>
          </div>

          {/* Badge 2 */}
          <div className="flex items-center gap-2 bg-white/10 border border-white/30 px-4 py-2 rounded-xl backdrop-blur-sm">
            <Zap className="w-4 h-4" />
            <span className="text-xs font-semibold">Same Great Service</span>
          </div>
        </div>

      </div>
    </div>
  );
}
