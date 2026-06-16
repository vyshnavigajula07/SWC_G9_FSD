import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function BookingConfirmation(){
  const { showId } = useParams();
  return (
    <div style={{padding:20}}>
      <h2>Booking Confirmed</h2>
      <p>Your booking for show {showId} is confirmed (mock).</p>
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  )
}
