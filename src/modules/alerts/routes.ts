import { Router } from 'express';
import { requireAuth } from '../../middleware/auth';
import { prisma } from '../../config/prisma';
export const alertsRouter = Router();

alertsRouter.get('/', requireAuth(['PATIENT','CLINICIAN']), async (req,res)=>{
  const pid = (req as any).user.patientId as string | undefined;
  const patientId = (req.query.patientId as string) || pid!;
  const items = await prisma.alert.findMany({ where:{ patientId }, orderBy:{ createdAt:'desc' }, take:100 });
  res.json(items);
});

