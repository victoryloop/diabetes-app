import { Router } from 'express';
import { z } from 'zod';
import axios from 'axios';
import { requireAuth } from '../../middleware/auth';
export const aiRouter = Router();

aiRouter.post('/educate', requireAuth(['PATIENT','CLINICIAN']), async (req,res)=>{
  const b = z.object({ question:z.string() }).parse(req.body);
  const prompt = `You are an educational assistant for type 2 diabetes. Provide supportive, non-diagnostic guidance with safety disclaimers. Question: ${b.question}`;
  if(!process.env.OPENAI_API_KEY){
    return res.json({ answer: "AI key not configured. Please contact support." });
  }
  const r = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: 'gpt-4o-mini',
    messages: [{ role:'user', content: prompt }],
    temperature: 0.2
  }, { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }});
  res.json({ answer: r.data.choices?.[0]?.message?.content || 'Sorry, try again.' });
});

