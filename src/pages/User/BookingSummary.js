import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function BookingSummary(){
  const { showId } = useParams();
  return (
    <div style={{padding:20}}>
      <h2>Booking Summary</h2>
      <p>Show: {showId}</p>
      <p>Seats: (selected seats are mocked in this static UI)</p>
      <Link to={`/booking-confirmation/${showId}`}>Confirm Booking</Link>
    </div>
  )
}
