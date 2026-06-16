import React from 'react';
import { theatres } from '../../data/mockData';
import { Link, useParams } from 'react-router-dom';

export default function ScreenSelection(){
  const { showId, theatreId } = useParams();
  const theatre = theatres.find(t=>t.id===theatreId);
  if(!theatre) return <div style={{padding:20}}>Theatre not found</div>
  return (
    <div style={{padding:20}}>
      <h2>Select Screen - {theatre.name}</h2>
      <div style={{display:'flex',gap:12}}>
        {theatre.screens.map(s=> (
          <div key={s} style={{border:'1px solid #ddd',padding:12}}>
            <h4>{s}</h4>
            <Link to={`/select-showtime/${showId}/${theatreId}/${encodeURIComponent(s)}`}>Choose</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
