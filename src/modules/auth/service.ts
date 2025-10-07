import bcrypt from 'bcryptjs';
import { prisma } from '../../config/prisma';
import { sign } from '../../utils/jwt';

export async function registerPatient(input:{email:string;password:string;name:string;hospitalCode:string;}){
  const hospital = await prisma.hospital.findUnique({ where: { code: input.hospitalCode }});
  if(!hospital) throw new Error('Hospital code not found');
  const hashed = await bcrypt.hash(input.password,10);
  const user = await prisma.user.create({ data: { email: input.email, password: hashed, role:'PATIENT' as any }});

  const today = new Date();
  const yyyymmdd = today.toISOString().slice(0,10).replace(/-/g,'');
  const start = new Date(yyyymmdd.slice(0,4)+'-'+yyyymmdd.slice(4,6)+'-'+yyyymmdd.slice(6,8));
  const count = await prisma.patient.count({ where: { hospitalId: hospital.id, createdAt: { gte: start }}});

  const { buildPatientCode } = await import('../../utils/idgen');
  const patientCode = buildPatientCode(hospital.code, yyyymmdd, count+1);

  const patient = await prisma.patient.create({ data: { userId: user.id, hospitalId: hospital.id, patientCode, name: input.name }});
  const token = sign({ sub:user.id, role:'PATIENT', patientId: patient.id });
  return { token, patient };
}

export async function login(email:string,password:string){
  const user = await prisma.user.findUnique({ where: { email }});
  if(!user) throw new Error('Invalid credentials');
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) throw new Error('Invalid credentials');
  const patient = await prisma.patient.findUnique({ where: { userId: user.id }});
  const token = sign({ sub:user.id, role:user.role, patientId: patient?.id });
  return { token, role: user.role };
}

