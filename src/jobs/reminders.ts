import cron from 'node-cron';
import { prisma } from '../config/prisma';
import { utcToZonedTime, format } from 'date-fns-tz';
import webpush from 'web-push';

if(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY){
  webpush.setVapidDetails('mailto:admin@victoryloop.app', process.env.VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!);
}

async function notifyPatient(patientId:string, title:string, body:string){
  const subs = await prisma.pushSubscription.findMany({ where:{ patientId }});
  await Promise.all(subs.map(s => webpush.sendNotification({ endpoint:s.endpoint, keys:{ p256dh:s.p256dh, auth:s.auth } } as any, JSON.stringify({ title, body })).catch(()=>{})));
}

async function tick(){
  const nowUtc = new Date();
  const schedules = await prisma.medicationSchedule.findMany({ where:{ active:true }});
  for(const s of schedules){
    try{
      const tz = s.timezone || 'Africa/Douala';
      const nowLocal = utcToZonedTime(nowUtc, tz);
      const hhmm = format(nowLocal, 'HH:mm', { timeZone: tz });
      const dow = nowLocal.getDay();
      const times:string[] = (s.times as any) || [];
      const days:number[] = (s.daysOfWeek as any) || [0,1,2,3,4,5,6];
      if(!days.includes(dow)) continue;
      if(times.includes(hhmm)){
        const last = s.lastNotified ? new Date(s.lastNotified) : new Date(0);
        if(nowUtc.getTime() - last.getTime() > 50*60*1000){
          await notifyPatient(s.patientId, 'Medication reminder', `Time to take: ${s.name} (${hhmm})`);
          await prisma.medicationSchedule.update({ where:{ id:s.id }, data:{ lastNotified: nowUtc }});
        }
      }
    }catch{ /* ignore */ }
  }
}

export function startReminderCron(){
  cron.schedule('* * * * *', tick);
}

