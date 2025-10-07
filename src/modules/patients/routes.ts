import { Router } from 'express';
import { requireAuth } from '../../middleware/auth';
import { prisma } from '../../config/prisma';
import QRCode from 'qrcode';
export const patientsRouter = Router();

patientsRouter.get('/me', requireAuth(['PATIENT']), async (req,res)=>{
  const pid = (req as any).user.patientId as string;
  const p = await prisma.patient.findUnique({ where:{ id: pid }, include:{ hospital:true }});
  if(!p) return res.status(404).json({error:'Not found'});
  if(!p.qrPng){
    const png = await QRCode.toDataURL(p.patientCode);
    await prisma.patient.update({ where:{ id: p.id }, data:{ qrPng: png }});
    (p as any).qrPng = png;
  }
  res.json(p);
});

