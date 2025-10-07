import { Router } from 'express';
import { prisma } from '../../config/prisma';
import { requireAuth } from '../../middleware/auth';
export const medsRouter = Router();

medsRouter.get('/schedules', requireAuth(['PATIENT','CLINICIAN']), async (req,res)=>{
  const pid = (req as any).user.patientId as string | undefined;
  const patientId = (req.query.patientId as string) || pid!;
  const items = await prisma.medicationSchedule.findMany({ where:{ patientId }, orderBy:{ createdAt:'desc' }});
  res.json(items);
});

medsRouter.post('/schedules', requireAuth(['PATIENT','CLINICIAN']), async (req,res)=>{
  const pid = (req as any).user.patientId as string | undefined;
  const patientId = (req.body.patientId as string) || pid!;
  const { name, times, daysOfWeek, timezone } = req.body;
  const s = await prisma.medicationSchedule.create({ data:{ patientId, name, times, daysOfWeek, timezone }});
  res.json(s);
});

medsRouter.post('/schedules/:id/toggle', requireAuth(['PATIENT','CLINICIAN']), async (req,res)=>{
  const s = await prisma.medicationSchedule.update({ where:{ id: req.params.id }, data:{ active: req.body.active }});
  res.json(s);
});

