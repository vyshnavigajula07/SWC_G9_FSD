import React from 'react';

export default function Seat({ seat, onSelect }){
  const booked = seat.status === 'booked';
  return (
    <button
      onClick={() => !booked && onSelect && onSelect(seat)}
      disabled={booked}
      style={{
        width:36,height:36,margin:4,borderRadius:6,
        background: booked ? '#999' : '#e6f7ff',
        border: '1px solid #ccc',
        cursor: booked ? 'not-allowed' : 'pointer'
      }}
    >{seat.id.split('C')[1]}</button>
  )
}
