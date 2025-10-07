import { Router } from 'express';
import webpush from 'web-push';
import { prisma } from '../../config/prisma';
export const pushRouter = Router();

if(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY){
  webpush.setVapidDetails('mailto:admin@victoryloop.app', process.env.VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!);
}

pushRouter.post('/subscribe', async (req,res)=>{
  const { endpoint, keys, patientId } = req.body; // keys:{p256dh,auth}
  await prisma.pushSubscription.upsert({ where:{ endpoint }, update:{ p256dh:keys.p256dh, auth:keys.auth, patientId }, create:{ endpoint, p256dh:keys.p256dh, auth:keys.auth, patientId }});
  res.json({ ok:true });
});

