import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar(){
  const { user, logout } = useContext(AuthContext);
  return (
    <nav style={styles.nav}>
      <div style={styles.brand}><Link to="/">CineVerse</Link></div>
      <div style={styles.links}>
        <Link to="/movies">Movies</Link>
        {user ? (
          <>
            <Link to="/profile">{user.name}</Link>
            <button onClick={logout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display:'flex',justifyContent:'space-between',padding:'10px 20px',background:'#222',color:'#fff',alignItems:'center' },
  brand: { fontWeight:700 },
  links: { display:'flex',gap:12,alignItems:'center' },
  btn: { background:'#ff6b6b',color:'#fff',border:'none',padding:'6px 10px',borderRadius:6 }
}
