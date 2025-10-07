import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { API } from '../api';

export default function Prefs(){
  const { i18n } = useTranslation();
  const [lang,setLang]=useState(localStorage.getItem('lang')||'en');
  const [unit,setUnit]=useState(localStorage.getItem('unit')||'mg/dL');
  useEffect(()=>{ API.get('/prefs').then(r=>{ if(r.data?.lang) setLang(r.data.lang); if(r.data?.unit) setUnit(r.data.unit); }).catch(()=>{}); },[]);
  async function save(){
    localStorage.setItem('lang',lang); localStorage.setItem('unit',unit);
    i18n.changeLanguage(lang);
    await API.post('/prefs',{ lang, unit }).catch(()=>{});
  }
  return (
    <div style={{display:'flex', gap:8, alignItems:'center'}}>
      <select value={lang} onChange={e=>setLang(e.target.value)}>
        <option value='en'>EN</option>
        <option value='fr'>FR</option>
      </select>
      <select value={unit} onChange={e=>setUnit(e.target.value)}>
        <option value='mg/dL'>mg/dL</option>
        <option value='mmol/L'>mmol/L</option>
      </select>
      <button onClick={save}>Save</button>
    </div>
  );
}

