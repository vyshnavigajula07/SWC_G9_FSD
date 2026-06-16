import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  return (
    <div style={{padding:20}}>
      <h2>User Dashboard</h2>
      <p>Welcome to CineVerse (static UI)</p>
      <div style={{display:'flex',gap:12}}>
        <Link to="/movies">Browse Movies</Link>
        <Link to="/bookings">My Bookings</Link>
      </div>
    </div>
  )
}
