import React, { useState } from 'react';
import { seatLayout } from '../../data/mockData';
import Seat from '../../components/Seat';
import { Link, useParams } from 'react-router-dom';

export default function SeatSelection(){
  const [selected, setSelected] = useState([]);
  const { showId } = useParams();
  const toggle = (seat) => {
    setSelected(s => s.includes(seat.id) ? s.filter(x=>x!==seat.id) : [...s,seat.id]);
  }
  return (
    <div style={{padding:20}}>
      <h2>Select Seats</h2>
      <div style={{display:'inline-block',padding:12,background:'#fafafa'}}>
        {seatLayout.map((row,ri)=> (
          <div key={ri} style={{display:'flex'}}>
            {row.map(seat=> <Seat key={seat.id} seat={seat} onSelect={toggle} />)}
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <p>Selected: {selected.join(', ') || 'none'}</p>
        <Link to={`/booking-summary/${showId}`}>Proceed</Link>
      </div>
    </div>
  )
}
