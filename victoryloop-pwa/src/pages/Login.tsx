import React, { useState } from 'react';
import { API, setToken } from '../api';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const nav = useNavigate();
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [err,setErr]=useState('');
  async function onSubmit(e:React.FormEvent){ e.preventDefault(); setErr('');
    try{ const {data} = await API.post('/auth/login',{email,password}); localStorage.setItem('t',data.token); setToken(data.token); nav('/'); }
    catch(e:any){ setErr(e?.response?.data?.error||'Failed'); }
  }
  return (<form onSubmit={onSubmit}>
    <h2>Login</h2>
    {err && <div style={{color:'crimson'}}>{err}</div>}
    <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} />
    <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
    <button>Login</button>
  </form>);
}

