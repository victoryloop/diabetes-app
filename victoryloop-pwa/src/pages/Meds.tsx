import React, { useEffect, useState } from 'react';
import { API } from '../api';
export default function Meds(){
  const [items,setItems]=useState<any[]>([]);
  const [form,setForm]=useState({ name:'Metformin', times:'06:30,18:30', days:'1,2,3,4,5,6,0', timezone:'Africa/Douala' });
  async function load(){ const r = await API.get('/meds/schedules'); setItems(r.data); }
  useEffect(()=>{ load(); },[]);
  async function add(e:any){ e.preventDefault();
    const times=form.times.split(',').map(s=>s.trim());
    const days=form.days.split(',').map(s=>parseInt(s.trim(),10));
    await API.post('/meds/schedules', { name:form.name, times, daysOfWeek:days, timezone:form.timezone });
    load();
  }
  return (
    <div>
      <h2>Medication schedules</h2>
      <form onSubmit={add}>
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder='Name'/>
        <input value={form.times} onChange={e=>setForm({...form,times:e.target.value})} placeholder='HH:mm,HH:mm'/>
        <input value={form.days} onChange={e=>setForm({...form,days:e.target.value})} placeholder='0-6 list'/>
        <input value={form.timezone} onChange={e=>setForm({...form,timezone:e.target.value})} placeholder='Timezone'/>
        <button>Add</button>
      </form>
      <ul>
        {items.map(i=> <li key={i.id}>{i.name} — {JSON.stringify(i.times)} — tz:{i.timezone}</li>)}
      </ul>
    </div>
  );
}

