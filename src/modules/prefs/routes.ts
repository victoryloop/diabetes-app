import { Router } from 'express';
import { requireAuth } from '../../middleware/auth';
import { prisma } from '../../config/prisma';
export const prefsRouter = Router();

prefsRouter.get('/', requireAuth(['PATIENT','CLINICIAN']), async (req,res)=>{
  const pid = (req as any).user.patientId as string | undefined;
  if(!pid) return res.json({ lang:'en', unit:'mg/dL' });
  const p = await prisma.preference.findUnique({ where:{ patientId: pid }});
  res.json(p || { lang:'en', unit:'mg/dL' });
});

prefsRouter.post('/', requireAuth(['PATIENT','CLINICIAN']), async (req,res)=>{
  const pid = (req as any).user.patientId as string | undefined;
  const { lang, unit } = req.body;
  if(!pid) return res.status(400).json({ error:'No patientId' });
  const p = await prisma.preference.upsert({ where:{ patientId: pid }, update:{ lang, unit }, create:{ patientId: pid, lang, unit }});
  res.json(p);
});

