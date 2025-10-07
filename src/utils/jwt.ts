import jwt from 'jsonwebtoken';
const secret = process.env.JWT_PRIVATE!;
export const sign = (payload: object, exp=process.env.JWT_EXPIRES||'7d') => jwt.sign(payload, secret, { expiresIn: exp });
export const verify = (token: string) => jwt.verify(token, secret);

