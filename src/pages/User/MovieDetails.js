import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { movies, shows } from '../../data/mockData';

export default function MovieDetails(){
  const { id } = useParams();
  const movie = movies.find(m=>m.id===id);
  const relatedShows = shows.filter(s=>s.movieId===id);
  if(!movie) return <div style={{padding:20}}>Movie not found</div>
  return (
    <div style={{padding:20}}>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p>Rating: {movie.rating}</p>
      <h4>Available Shows</h4>
      <ul>
        {relatedShows.map(s=> (
          <li key={s.id}><Link to={`/select-location/${s.id}`}>{s.time} @ {s.screen} ({s.theatreId})</Link></li>
        ))}
      </ul>
    </div>
  )
}
