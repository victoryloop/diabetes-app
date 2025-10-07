import { Router } from 'express';
import axios from 'axios';
import { prisma } from '../../config/prisma';
export const flwRouter = Router();

const FLW_BASE = 'https://api.flutterwave.com/v3';
const auth = () => ({ headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY}` }});

flwRouter.post('/checkout', async (req,res)=>{
  if(!process.env.FLW_SECRET_KEY) return res.status(400).json({ error:'Flutterwave not configured' });
  const { amount, currency='XAF', email, phone_number, name, patientId } = req.body;
  const txRef = 'flw_'+Date.now();
  const payload = {
    tx_ref: txRef,
    amount,
    currency,
    redirect_url: `${process.env.FRONTEND_URL}/payments/flw-return?tx_ref=${txRef}`,
    customer: { email, phonenumber: phone_number, name },
    meta: { patientId }
  };
  const r = await axios.post(`${FLW_BASE}/payments`, payload, auth());
  await prisma.payment.create({ data:{ provider:'FLW', status:'PENDING', amount, currency, txRef, patientId }});
  res.json({ link: r.data?.data?.link });
});

flwRouter.post('/webhook', async (req,res)=>{
  await prisma.webhookEvent.create({ data:{ source:'flutterwave', payload: req.body as any }});
  const status = (req.body?.data?.status || req.body?.status || '').toString().toUpperCase();
  const txRef = req.body?.data?.tx_ref || req.body?.txRef;
  if(status==='SUCCESSFUL' && txRef){
    await prisma.payment.update({ where:{ txRef }, data:{ status:'SUCCESS' }}).catch(()=>{});
  }
  res.sendStatus(200);
});

