export type Slot={date:string;time:string;guests:number};
export type Table={number:number;seats:number};
export type Occupancy=Slot & {table:Table;status:'requested'|'confirmed'|'cancelled'};
const tables:Table[]=[2,2,4,4,6,8].map((seats,i)=>({number:i+1,seats}));
const minutes=60_000;
export const visit=90*minutes;
export const times=Array.from({length:22},(_,i)=>String(11+Math.floor(i/2))+':'+(i%2?'30':'00'));

export function localDate(now:number){
  return new Date(now+5*60*minutes).toISOString().slice(0,10);
}
export function days(now:number){
  return Array.from({length:14},(_,i)=>localDate(now+i*86400000));
}
export function dateLabel(date:string){
  const day=new Date(date+'T12:00:00Z');
  return day.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).replace(',','');
}
export function arrival(slot:Slot){
  return Date.parse(slot.date+'T'+slot.time+':00+05:00');
}
export function canOrder(slot:Slot,now:number){return arrival(slot)-now>=120*minutes}
export function isFree(table:Table,slot:Slot,bookings:Occupancy[]){
  // One fully subscribed start time in the demo makes alternatives easy to try.
  return slot.time!=='20:30' && !bookings.some(b=>b.status!=='cancelled' && b.table.number===table.number && Math.abs(arrival(b)-arrival(slot))<visit)
}
export function findFreeTable(slot:Slot,bookings:Occupancy[],now:number){
  if(!days(now).includes(slot.date)||!times.includes(slot.time)||arrival(slot)<=now||!Number.isInteger(slot.guests)||slot.guests<1) return;
  return tables.find(t=>t.seats>=slot.guests&&isFree(t,slot,bookings));
}
export function alternatives(slot:Slot,bookings:Occupancy[],now:number){
  const distance=(time:string)=>Math.abs(arrival({...slot,time})-arrival(slot));
  return times.filter(time=>findFreeTable({...slot,time},bookings,now)).sort((a,b)=>distance(a)-distance(b)).slice(0,3);
}
