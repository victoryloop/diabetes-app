import { Router } from 'express';
import { z } from 'zod';
import * as svc from './service';

export const authRouter = Router();

authRouter.post('/register', async (req,res)=>{
  const body = z.object({ email:z.string().email(), password:z.string().min(6), name:z.string(), hospitalCode:z.string() }).parse(req.body);
  try{ const data = await svc.registerPatient(body); res.json(data); }
  catch(e:any){ res.status(400).json({ error: e.message }); }
});

authRouter.post('/login', async (req,res)=>{
  const body = z.object({ email:z.string().email(), password:z.string() }).parse(req.body);
  try{ const data = await svc.login(body.email, body.password); res.json(data); }
  catch(e:any){ res.status(400).json({ error: e.message }); }
});

