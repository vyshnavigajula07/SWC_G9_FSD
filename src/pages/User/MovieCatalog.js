import React from 'react';
import MovieCard from '../../components/MovieCard';
import { movies } from '../../data/mockData';

export default function MovieCatalog(){
  return (
    <div style={{padding:20}}>
      <h2>Movie Catalog</h2>
      <div style={{display:'grid',gap:12}}>
        {movies.map(m=> <MovieCard key={m.id} movie={m} />)}
      </div>
    </div>
  )
}
