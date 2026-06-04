import PriceBreakdown from '@/components/SelectedFlightComponents/PriceBreakdown'
import SelectedFlightDetails from '@/components/SelectedFlightComponents/SelectedFlightDetails'
import SelectedFlights from '@/components/SelectedFlightComponents/SelectedFlights'
import React from 'react'

export default function SelectedFlightsPage() {
  return (
    <div>
        <SelectedFlightDetails/>
        <SelectedFlights/>
        <PriceBreakdown/>
    </div>
  )
}
