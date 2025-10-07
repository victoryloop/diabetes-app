import React, { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
export default function Scan(){
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const s = new Html5QrcodeScanner('qr', { fps:10, qrbox:250 });
    s.render((txt)=>{ alert('Scanned: '+txt); }, (_err)=>{});
    return ()=> s.clear();
  },[]);
  return <div id='qr' ref={ref} />;
}

