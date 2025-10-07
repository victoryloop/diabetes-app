import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import Prefs from './components/Prefs';

export default function App(){
  return (
    <div className="min-h-screen font-sans">
      <header style={{background:'#523591',color:'#fff',padding:'12px 16px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>Victory Loop</div>
        <Prefs/>
      </header>
      <nav style={{display:'flex',gap:12,padding:8,borderBottom:'1px solid #eee',flexWrap:'wrap'}}>
        <Link to="/">Dashboard</Link>
        <Link to="/readings">Readings</Link>
        <Link to="/devices">Devices</Link>
        <Link to="/payments">Payments</Link>
        <Link to="/clinician">Clinician</Link>
        <Link to="/meds">Meds</Link>
        <Link to="/pair-bridge">Pair</Link>
        <Link to="/scan">Scan</Link>
        <Link to="/login" style={{marginLeft:'auto'}}>Login</Link>
      </nav>
      <main style={{padding:16}}><Outlet/></main>
    </div>
  );
}

