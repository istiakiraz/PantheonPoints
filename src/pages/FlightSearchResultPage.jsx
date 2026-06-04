import AIPoweredFlights from "@/components/FlightSearchResultComponents/AIPoweredFlights";
import FlightSearchHero from "@/components/FlightSearchResultComponents/FlightSearchHero";
import SaverFlightOptions from "@/components/FlightSearchResultComponents/SaverFlightOptions";
import SearchHeader from "@/components/FlightSearchResultComponents/SearchHeader";
import StandardFlightOptions from "@/components/FlightSearchResultComponents/StandardFlightOptions";
import React from "react";

export default function FlightSearchResultPage() {
  return (
    <div>
      <FlightSearchHero />
      <SearchHeader />
      <StandardFlightOptions />
      <AIPoweredFlights />
      <SaverFlightOptions />
    </div>
  );
}
