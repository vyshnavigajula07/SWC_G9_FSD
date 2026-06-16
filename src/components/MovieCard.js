import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieCard({movie}){
  return (
    <div style={styles.card}>
      <div style={styles.poster}></div>
      <div>
        <h3>{movie.title}</h3>
        <p>{movie.genre} • {movie.duration}m</p>
        <Link to={`/movies/${movie.id}`}>View details</Link>
      </div>
    </div>
  );
}

const styles = {
  card: { display:'flex', gap:12, padding:12, border:'1px solid #eee', borderRadius:8, alignItems:'center' },
  poster: { width:80, height:100, background:'#ddd', borderRadius:6 }
}
