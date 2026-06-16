import React from 'react';
import { shows } from '../../data/mockData';
import { Link, useParams } from 'react-router-dom';

export default function ShowtimeSelection(){
  const { showId, theatreId, screenName } = useParams();
  const options = shows.filter(s => s.theatreId === theatreId && s.screen === decodeURIComponent(screenName));
  return (
    <div style={{padding:20}}>
      <h2>Select Showtime</h2>
      {options.length===0 && <p>No shows found for this screen.</p>}
      <ul>
        {options.map(o=> (
          <li key={o.id}><Link to={`/select-seats/${o.id}`}>{o.time}</Link></li>
        ))}
      </ul>
    </div>
  )
}
