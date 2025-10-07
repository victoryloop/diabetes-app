import React, { useState } from 'react';
import { API } from '../api';
export default function Payments(){
  const [amount,setAmount]=useState(1000);
  async function payStripe(){
    const { data } = await API.post('/payments/stripe/checkout', { amount, currency:'XAF' });
    window.location.href = data.url;
  }
  async function payFlutterwave(){
    const { data } = await API.post('/payments/flutterwave/checkout', { amount, currency:'XAF', email:'user@example.com', name:'Victory User' });
    window.location.href = data.link;
  }
  return (
    <div>
      <h2>Make a payment</h2>
      <input type='number' value={amount} onChange={e=>setAmount(parseInt(e.target.value||'0'))} /> XAF
      <div style={{display:'flex', gap:12, marginTop:12}}>
        <button onClick={payStripe}>Pay with Card (Stripe)</button>
        <button onClick={payFlutterwave}>Mobile Money (Flutterwave)</button>
      </div>
    </div>
  );
}

