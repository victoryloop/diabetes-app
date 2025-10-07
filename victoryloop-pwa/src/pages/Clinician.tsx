import React, { useEffect, useState } from 'react';
import { API } from '../api';

export default function Clinician(){
  const [hospitalCode,setHospitalCode]=useState('YDE-CHU');
  const [rows,setRows]=useState<any[]>([]);
  const [esc,setEsc]=useState<any[]>([]);
  async function load(){
    const tri = await API.get('/clinician/triage', { params:{ hospitalCode } });
    setRows(tri.data);
    const e = await API.get('/clinician/escalations');
    setEsc(e.data);
  }
  useEffect(()=>{ load(); },[hospitalCode]);
  async function escalate(p:any){
    await API.post('/clinician/escalations', { patientId:p.id, readingId:p.latest?.id, reason:p.risk?.note, assignedTo:'' });
    load();
  }
  async function setStatus(id:string, status:string){ await API.post(`/clinician/escalations/${id}/status`, { status }); load(); }
  return (
    <div>
      <h2>Clinician Triage</h2>
      <input value={hospitalCode} onChange={e=>setHospitalCode(e.target.value)} placeholder='Hospital code'/>
      <table>
        <thead><tr><th>Patient</th><th>Code</th><th>Latest</th><th>Risk</th><th></th></tr></thead>
        <tbody>
          {rows.map((r:any)=> (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.patientCode}</td>
              <td>{r.latest? `${r.latest.value} ${r.latest.unit}` : '-'}</td>
              <td>{r.risk? r.risk.level : '-'}</td>
              <td>{r.risk?.level==='HIGH' && <button onClick={()=>escalate(r)}>Escalate</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Open Escalations</h3>
      <ul>
        {esc.map((e:any)=> (
          <li key={e.id}>{e.patient?.name}: {e.reason} — {e.status}
            <button onClick={()=>setStatus(e.id,'ACKED')}>Ack</button>
            <button onClick={()=>setStatus(e.id,'RESOLVED')}>Resolve</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

