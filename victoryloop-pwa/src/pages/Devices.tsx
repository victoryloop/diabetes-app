import React from 'react';

async function connectBLE(){
  const anyNav:any = navigator as any;
  if(!anyNav.bluetooth){ alert('Web Bluetooth not supported'); return; }
  const device = await anyNav.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: [] });
  const server = await device.gatt.connect();
  alert('Connected: '+device.name);
  server.disconnect();
}

async function readNFC(){
  const anyWin:any = window as any;
  if(!('NDEFReader' in anyWin)){ alert('Web NFC not supported'); return; }
  const reader = new anyWin.NDEFReader();
  await reader.scan();
  reader.onreading = (e:any)=>{
    const rec = e.message.records[0];
    alert('NFC read: '+(rec?.data || 'record'));
  }
}

export default function Devices(){
  return (
    <div>
      <h2>Device connectivity (prototype)</h2>
      <p>Use on Android/Chrome for Web Bluetooth/Web NFC tests.</p>
      <button onClick={connectBLE}>Test Bluetooth</button>
      <button onClick={readNFC}>Test NFC</button>
    </div>
  );
}

