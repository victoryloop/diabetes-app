export function luhnCheckDigit(num: string){
  let sum=0, dbl=false;
  for(let i=num.length-1;i>=0;i--){
    let d=+num[i];
    if(dbl){ d*=2; if(d>9) d-=9; }
    sum+=d; dbl=!dbl;
  }
  return (10-(sum%10))%10;
}
export function buildPatientCode(hospitalCode: string, yyyymmdd: string, seq: number){
  const seqStr = String(seq).padStart(5,'0');
  const base = `${yyyymmdd}${seqStr}`;
  const check = luhnCheckDigit(base);
  return `${hospitalCode}-${yyyymmdd}-${seqStr}-${check}`;
}

