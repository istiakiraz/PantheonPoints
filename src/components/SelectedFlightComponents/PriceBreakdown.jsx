import React from "react";
import { Button } from "../ui/button";

export default function PriceBreakdown() {
  // Mock pricing data based on the screenshot
  const pricing = {
    basePoints: 85000,
    taxesFees: 1250,
  };

  return (
    <div className="2xl:w-9/12 w-11/12 mx-auto bg-[#daedf5] mb-10 lg:mb-20 rounded-3xl p-8 mt-6 border border-gray-100 ">
      <h2 className="text-2xl font-semibold text-cyan-600 mb-8">
      Price Breakdown
      </h2>

      <div className="space-y-4">
        {/* Base Points Row */}
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500 font-medium">
            Base Points Required
          </span>
          <span className="text-[#2d5a84] font-semibold">
            {pricing.basePoints.toLocaleString()}
          </span>
        </div>

        {/* Taxes Row */}
        <div className="flex justify-between items-center text-sm pb-6 border-b border-gray-300">
          <span className="text-gray-500 font-medium">Taxes & Fees (Cash)</span>
          <span className="text-[#2d5a84] font-semibold">
            ${pricing.taxesFees.toLocaleString()}
          </span>
        </div>

        {/* Total Cost Section */}
        <div className="flex justify-between items-start pt-4 mb-8">
          <span className="text-sm font-semibold text-blue-900 mt-2  tracking-tight">
            Total Cost
          </span>
          <div className="text-right">
            <h3 className="text-4xl font-semibold text-cyan-600 leading-none">
              {pricing.basePoints.toLocaleString()} pts
            </h3>
            <p className="text-gray-400 text-xs font-semibold mt-1">
              + ${pricing.taxesFees.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <Button className="w-full  py-6! cursor-pointer rounded-md text-sm uppercase tracking-widest transition-all active:scale-[0.98]">
          Book This Flight
        </Button>

        <p className="text-gray-600 text-center text-sm mt-4" >You will be redirected to the airline's website to complete your booking</p>
      </div>
    </div>
  );
}