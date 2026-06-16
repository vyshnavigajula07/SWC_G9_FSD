import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export default function Login(){
  const [form, setForm] = useState({username:'',password:''});
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    login(form);
    nav('/dashboard');
  }

  return (
    <div style={{padding:24}}>
      <h2>Login</h2>
      <form onSubmit={submit} style={{maxWidth:360}}>
        <input placeholder="Username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} style={styles.input} />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} style={styles.input} />
        <button style={styles.button}>Login</button>
      </form>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  )
}

const styles = { input:{display:'block',width:'100%',padding:8,marginBottom:10}, button:{padding:'8px 12px'} }
