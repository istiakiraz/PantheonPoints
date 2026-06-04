import BookFlight from '@/components/FlightDetailsComponents/BookFlight'
import DetailedItinerary from '@/components/FlightDetailsComponents/DetailedItinerary'
import FlightDetails from '@/components/FlightDetailsComponents/FlightDetails'
import React from 'react'

export default function FlightDetailsPage() {
  return (
    <div>
      <FlightDetails/>
      <DetailedItinerary/>
      <BookFlight/>
    </div>
  )
}
