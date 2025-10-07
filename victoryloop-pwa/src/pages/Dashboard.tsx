import React, { useEffect, useState } from 'react';
import { API, setToken } from '../api';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toDisplay } from '../util/units';

export default function Dashboard(){
  const [me,setMe]=useState<any>();
  const [readings,setReadings]=useState<any[]>([]);
  const [prefs,setPrefs]=useState<any>({ unit:'mg/dL' });

  useEffect(()=>{
    const t = localStorage.getItem('t'); if(t) setToken(t);
    API.get('/patients/me').then(r=>setMe(r.data)).catch(()=>{});
    API.get('/readings').then(r=>setReadings(r.data)).catch(()=>{});
    API.get('/prefs').then(r=>setPrefs(r.data)).catch(()=>{});
  },[]);

  const data = readings.slice().reverse().map(r=>({
    ...r,
    valueDisp: toDisplay(r.value, r.unit, prefs.unit)
  }));

  return (
    <div>
      <h2>Welcome {me?.name}</h2>
      {me?.qrPng && <img src={me.qrPng} alt='Patient QR' style={{width:160}}/>}
      <h3>Glucose trend</h3>
      <div style={{height:300}}>
        <ResponsiveContainer width='100%' height='100%'>
          <LineChart data={data}>
            <XAxis dataKey='createdAt' tickFormatter={(v)=>new Date(v).toLocaleDateString()} />
            <YAxis />
            <Tooltip formatter={(v:any, _n:any, p:any)=>[p.payload.valueDisp.toFixed(1)+' '+prefs.unit, 'value']} />
            <Line type='monotone' dataKey='valueDisp' dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

