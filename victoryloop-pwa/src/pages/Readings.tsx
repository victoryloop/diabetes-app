import React, { useEffect, useState } from 'react';
import { API } from '../api';
export default function Readings(){
  const [items,setItems]=useState<any[]>([]);
  const [form,setForm]=useState({ type:'FBS', value:100, unit:'mg/dL', note:'' });
  async function load(){ const r = await API.get('/readings'); setItems(r.data); }
  useEffect(()=>{ load(); },[]);
  async function add(e:React.FormEvent){ e.preventDefault(); await API.post('/readings',form); setForm({...form, note:''}); load(); }
  return (
    <div>
      <h2>Log reading</h2>
      <form onSubmit={add}>
        <select value={form.type} onChange={e=>setForm({...form, type:e.target.value})}>
          <option>FBS</option><option>RBS</option><option>Random</option>
        </select>
        <input type='number' value={form.value} onChange={e=>setForm({...form, value:+e.target.value})} />
        <select value={form.unit} onChange={e=>setForm({...form, unit:e.target.value})}>
          <option>mg/dL</option><option>mmol/L</option>
        </select>
        <input placeholder='note (optional)' value={form.note} onChange={e=>setForm({...form, note:e.target.value})} />
        <button>Add</button>
      </form>
      <ul>
        {items.map(r=> <li key={r.id}>{new Date(r.createdAt).toLocaleString()} — {r.type}: {r.value} {r.unit}</li>)}
      </ul>
    </div>
  );
}

