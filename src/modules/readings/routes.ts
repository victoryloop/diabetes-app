import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../../middleware/auth';
import { prisma } from '../../config/prisma';
export const readingsRouter = Router();

const GLU = z.object({ type:z.enum(['FBS','RBS','Random']), value:z.number(), unit:z.enum(['mg/dL','mmol/L']), note:z.string().optional() });

async function maybeAlert(patientId:string, value:number, unit:'mg/dL'|'mmol/L'){
  const mgdl = unit==='mg/dL' ? value : value*18.0182;
  if(mgdl < 70){
    await prisma.alert.create({ data:{ patientId, summary:`Hypoglycemia risk: ${mgdl.toFixed(0)} mg/dL`, severity:'HIGH' }});
  } else if(mgdl > 250){
    await prisma.alert.create({ data:{ patientId, summary:`Hyperglycemia risk: ${mgdl.toFixed(0)} mg/dL`, severity:'HIGH' }});
  }
}

readingsRouter.post('/', requireAuth(['PATIENT']), async (req,res)=>{
  const pid = (req as any).user.patientId as string;
  const body = GLU.parse(req.body);
  const r = await prisma.reading.create({ data:{ patientId: pid, ...body }});
  await maybeAlert(pid, body.value, body.unit);
  res.json(r);
});

readingsRouter.get('/', requireAuth(['PATIENT','CLINICIAN']), async (req,res)=>{
  const pid = (req as any).user.patientId as string | undefined;
  const patientId = (req.query.patientId as string) || pid!;
  const items = await prisma.reading.findMany({ where:{ patientId }, orderBy:{ createdAt:'desc' }, take:200 });
  res.json(items);
});

