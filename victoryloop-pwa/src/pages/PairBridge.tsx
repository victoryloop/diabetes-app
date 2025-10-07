import React, { useEffect, useState } from 'react';
import { API } from '../api';
import QRCode from 'qrcode';
export default function PairBridge(){
  const [png,setPng]=useState('');
  useEffect(()=>{ (async()=>{
    const token = localStorage.getItem('t');
    if(!token) return;
    const data = JSON.stringify({ token });
    const pngData = await QRCode.toDataURL(data);
    setPng(pngData);
  })(); },[]);
  return <div><h2>Pair native Bridge</h2>{png && <img src={png} width={240}/>}<p>Scan with the native Bridge app to link this account.</p></div>
}

