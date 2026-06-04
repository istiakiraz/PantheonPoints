import FlightSearchForm from "@/components/EditFlightComponents/FlightSearchForm";
import UserStatus from "@/components/EditFlightComponents/UserStatus";
import WhyChoosePantheonPoints from "@/components/EditFlightComponents/WhyChoosePantheonPoints";
import FlightSearchHero from "@/components/FlightSearchResultComponents/FlightSearchHero";
import React from "react";

export default function EditFlightSearchPage() {
  return (
    <div>
      <FlightSearchHero />
      <UserStatus />
      <FlightSearchForm/>
      <WhyChoosePantheonPoints/>
    </div>
  );
}
