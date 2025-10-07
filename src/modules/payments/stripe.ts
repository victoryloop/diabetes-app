import Stripe from 'stripe';
import { Router } from 'express';
import { prisma } from '../../config/prisma';
export const stripeRouter = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY||'', { apiVersion: '2024-06-20' as any });

stripeRouter.post('/checkout', async (req,res)=>{
  if(!process.env.STRIPE_SECRET_KEY) return res.status(400).json({ error:'Stripe not configured' });
  const { amount, currency='XAF', patientId } = req.body;
  const txRef = 'st_'+Date.now();
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price_data: { currency, product_data: { name: 'Victory Loop Payment' }, unit_amount: amount }, quantity: 1 }],
    success_url: `${process.env.FRONTEND_URL}/payments/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/payments/cancel`,
    metadata: { txRef, patientId: patientId||'' }
  });
  await prisma.payment.create({ data: { provider:'STRIPE', status:'PENDING', amount, currency, txRef, patientId }});
  res.json({ url: session.url });
});

