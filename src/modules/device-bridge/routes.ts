import { Router } from 'express';
import { prisma } from '../../config/prisma';
import { verify } from '../../utils/jwt';
export const bridgeRouter = Router();

bridgeRouter.post('/ingest', async (req,res)=>{
  const { token, readings } = req.body; // readings: [{ value, unit, type, timestamp }]
  try{
    const payload:any = verify(token);
    const patientId = payload.patientId as string;
    if(!Array.isArray(readings)) return res.status(400).json({ error:'readings must be array' });
    for(const r of readings){
      await prisma.reading.create({ data:{ patientId, type: r.type||'Sensor', value: r.value, unit: r.unit||'mg/dL', createdAt: new Date(r.timestamp||Date.now()) }});
    }
    res.json({ ok:true });
  }catch{ res.status(401).json({ error:'invalid token' }); }
});

