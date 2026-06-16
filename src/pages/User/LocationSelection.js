import React from 'react';
import { locations } from '../../data/mockData';
import { Link, useParams } from 'react-router-dom';

export default function LocationSelection(){
  const { showId } = useParams();
  return (
    <div style={{padding:20}}>
      <h2>Select Location</h2>
      <div style={{display:'flex',gap:12}}>
        {locations.map(l=> (
          <div key={l.id} style={{border:'1px solid #ddd',padding:12}}>
            <h4>{l.name}</h4>
            <Link to={`/select-theatre/${showId}/${l.id}`}>Choose</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
