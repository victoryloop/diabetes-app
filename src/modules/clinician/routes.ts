import { Router } from 'express';
import { prisma } from '../../config/prisma';
import { requireAuth } from '../../middleware/auth';

export const clinicianRouter = Router();

function riskFromMgdl(v:number){
  if(v < 70) return { level:'HIGH', note:'Hypoglycemia risk' };
  if(v > 250) return { level:'HIGH', note:'Hyperglycemia risk' };
  if(v >= 180 && v <= 250) return { level:'MED', note:'Above target' };
  return { level:'LOW', note:'Within range' };
}

clinicianRouter.get('/triage', requireAuth(['CLINICIAN','ADMIN']), async (req,res)=>{
  const hospitalCode = (req.query.hospitalCode as string)||'';
  const hospital = await prisma.hospital.findUnique({ where:{ code: hospitalCode }});
  if(!hospital) return res.status(404).json({ error:'Hospital not found' });
  const patients = await prisma.patient.findMany({ where:{ hospitalId: hospital.id }, select:{ id:true, name:true, patientCode:true }});
  const latest = await Promise.all(patients.map(async p => {
    const r = await prisma.reading.findFirst({ where:{ patientId: p.id }, orderBy:{ createdAt:'desc' }});
    if(!r) return { ...p, latest:null, risk:null };
    const mgdl = r.unit==='mg/dL' ? r.value : r.value*18.0182;
    const risk = riskFromMgdl(mgdl);
    return { ...p, latest:{ id:r.id, value:r.value, unit:r.unit, createdAt:r.createdAt }, risk };
  }));
  latest.sort((a:any,b:any)=>{
    const ra = a.risk?.level==='HIGH'?2:a.risk?.level==='MED'?1:0;
    const rb = b.risk?.level==='HIGH'?2:b.risk?.level==='MED'?1:0;
    return rb-ra;
  });
  res.json(latest);
});

clinicianRouter.get('/escalations', requireAuth(['CLINICIAN','ADMIN']), async (_req,res)=>{
  const items = await prisma.escalation.findMany({ where:{ status:{ in:['OPEN','ACKED'] }}, orderBy:{ createdAt:'desc' }, take:200, include:{ patient:true }});
  res.json(items);
});

clinicianRouter.post('/escalations', requireAuth(['CLINICIAN','ADMIN']), async (req,res)=>{
  const { patientId, readingId, reason, assignedTo } = req.body;
  const esc = await prisma.escalation.create({ data:{ patientId, readingId, reason, assignedTo }});
  res.json(esc);
});

clinicianRouter.post('/escalations/:id/status', requireAuth(['CLINICIAN','ADMIN']), async (req,res)=>{
  const { status } = req.body;
  const esc = await prisma.escalation.update({ where:{ id: req.params.id }, data:{ status }});
  res.json(esc);
});

