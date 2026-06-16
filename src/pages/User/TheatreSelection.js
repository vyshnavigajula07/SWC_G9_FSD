import React from 'react';
import { theatres } from '../../data/mockData';
import { Link, useParams } from 'react-router-dom';

export default function TheatreSelection(){
  const { showId, locationId } = useParams();
  const options = theatres.filter(t=>t.locationId===locationId);
  return (
    <div style={{padding:20}}>
      <h2>Select Theatre</h2>
      <div style={{display:'flex',gap:12}}>
        {options.map(t=> (
          <div key={t.id} style={{border:'1px solid #ddd',padding:12}}>
            <h4>{t.name}</h4>
            <Link to={`/select-screen/${showId}/${t.id}`}>Choose</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
