import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({username:'',password:''});
  const submit = (e) => { e.preventDefault(); alert('Registered (mock)'); };
  return (
    <div style={{padding:24}}>
      <h2>Register</h2>
      <form onSubmit={submit} style={{maxWidth:360}}>
        <input placeholder="Username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} style={styles.input} />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} style={styles.input} />
        <button style={styles.button}>Create account</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}

const styles = { input:{display:'block',width:'100%',padding:8,marginBottom:10}, button:{padding:'8px 12px'} }
