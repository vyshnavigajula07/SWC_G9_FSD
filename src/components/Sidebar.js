import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar({links=[]}){
  return (
    <aside style={styles.side}>
      {links.map(l=> (
        <div key={l.to} style={styles.item}><Link to={l.to}>{l.label}</Link></div>
      ))}
    </aside>
  );
}

const styles = {
  side: { width:200, padding:12, background:'#f5f5f5', minHeight:'80vh' },
  item: { padding:8 }
}
