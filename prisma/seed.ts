import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main(){
  await prisma.hospital.upsert({
    where:{ code:'YDE-CHU' }, update:{},
    create:{ code:'YDE-CHU', name:'Yaoundé Central Hospital', lat:3.861, lng:11.516 }
  });
  await prisma.hospital.upsert({
    where:{ code:'DLA-LGH' }, update:{},
    create:{ code:'DLA-LGH', name:'Douala Laquintinie', lat:4.061, lng:9.704 }
  });
}
main().finally(()=>prisma.$disconnect());

