import { Request, Response, NextFunction } from 'express';
import { verify } from '../utils/jwt';

export function requireAuth(roles: string[] = []){
  return (req: Request, res: Response, next: NextFunction)=>{
    const h = req.headers.authorization;
    if(!h) return res.status(401).json({error:'Missing token'});
    try{
      const token = h.replace('Bearer ','');
      const payload = verify(token) as any;
      (req as any).user = payload;
      if(roles.length && !roles.includes(payload.role)) return res.status(403).json({error:'Forbidden'});
      next();
    }catch(e){ return res.status(401).json({error:'Invalid token'}); }
  }
}

