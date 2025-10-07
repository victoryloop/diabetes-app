export function toDisplay(value:number, from:'mg/dL'|'mmol/L', want:'mg/dL'|'mmol/L'){
  if(from===want) return value;
  return want==='mg/dL' ? value*18.0182 : value/18.0182;
}

