import React, { useState, useEffect } from 'react';
import { API, setToken } from '../api';
import { useNavigate } from 'react-router-dom';
export default function Register(){
  const nav = useNavigate();
  const [form,setForm]=useState({email:'',password:'',name:'',hospitalCode:''});
  const [hospitals,setHospitals]=useState<any[]>([]);
  const [err,setErr]=useState('');
  useEffect(()=>{ API.get('/hospitals').then(r=>setHospitals(r.data)); },[]);
  async function onSubmit(e:React.FormEvent){ e.preventDefault(); setErr('');
    try{ const {data} = await API.post('/auth/register',form); localStorage.setItem('t',data.token); setToken(data.token); nav('/'); }
    catch(e:any){ setErr(e?.response?.data?.error||'Failed'); }
  }
  return (<form onSubmit={onSubmit}>
    <h2>Create account</h2>
    {err && <div style={{color:'crimson'}}>{err}</div>}
    <input placeholder='name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
    <input placeholder='email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
    <input placeholder='password' type='password' value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
    <select value={form.hospitalCode} onChange={e=>setForm({...form,hospitalCode:e.target.value})}>
      <option value=''>Select hospital</option>
      {hospitals.map(h=> <option key={h.id} value={h.code}>{h.name} ({h.code})</option>)}
    </select>
    <button>Register</button>
  </form>);
}

