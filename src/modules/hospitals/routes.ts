import { Router } from 'express';
import { prisma } from '../../config/prisma';
import { z } from 'zod';
export const hospitalsRouter = Router();

hospitalsRouter.get('/', async (_req,res)=>{
  const list = await prisma.hospital.findMany({ include:{ contacts:true }});
  res.json(list);
});

hospitalsRouter.post('/', async (req,res)=>{
  const b = z.object({ code:z.string(), name:z.string(), lat:z.number().optional(), lng:z.number().optional()}).parse(req.body);
  const h = await prisma.hospital.create({ data: b });
  res.json(h);
});

