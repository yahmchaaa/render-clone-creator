import { addDays, differenceInCalendarDays, format, parseISO } from 'date-fns';

export const DISCLAIMER = 'neoviv is a tracking and educational tool. It does not provide medical advice, diagnosis, or dosing recommendations. Always consult a licensed provider.';
export const UNITS = ['mcg', 'mg', 'IU', 'mL'] as const;
export const FREQUENCIES = ['daily', 'every other day', 'twice weekly', 'weekly', '5-on/2-off', 'custom days'] as const;
export const SITES = ['Abdomen L', 'Abdomen R', 'Thigh L', 'Thigh R', 'Arm L', 'Arm R', 'Glute L', 'Glute R'];
export type Protocol = { compound: string; amount: number; unit: string; frequency: string; start: string; times: string[]; days: number[]; notes: string; reminder: boolean; active: boolean };
export type Dose = { protocolId: string; compound: string; amount: number; unit: string; date: string; time: string; scheduledTime: string; site: string; status: 'completed' | 'skipped'; notes: string; vialId?: string };
export type Vial = { compound: string; size: number; unit: string; expiry: string; opened: string; notes: string };
export type Weight = { date: string; value: number; unit: string };
export type Symptom = { date: string; time: string; symptom: string; severity: number; notes: string };
export type Photo = { date: string; path: string; notes: string };
export type Settings = { accepted: boolean; reminders: boolean };
export type Entry<T> = { id: string; value: T };
export type Kind = 'protocol' | 'dose' | 'vial' | 'weight' | 'symptom' | 'photo' | 'settings';
export type TrackerValue = Protocol | Dose | Vial | Weight | Symptom | Photo | Settings;
export const dayKey = (date: Date) => format(date, 'yyyy-MM-dd');
export function scheduled(p: Protocol, date: string) {
  const offset = differenceInCalendarDays(parseISO(date), parseISO(p.start));
  if (!p.active || offset < 0) return false;
  if (p.frequency === 'daily') return true;
  if (p.frequency === 'every other day') return offset % 2 === 0;
  if (p.frequency === 'weekly') return offset % 7 === 0;
  if (p.frequency === '5-on/2-off') return offset % 7 < 5;
  return p.days.includes(parseISO(date).getDay());
}
export function occurrences(protocols: Entry<Protocol>[], date: string) {
  return protocols.flatMap(p => scheduled(p.value, date) ? p.value.times.map(time => ({ protocol: p, date, time, key: `${p.id}/${date}/${time}` })) : []).sort((a,b) => a.time.localeCompare(b.time));
}
export function matchingDose(doses: Entry<Dose>[], id: string, date: string, time: string) {
  return doses.find(d => d.value.protocolId === id && d.value.date === date && d.value.scheduledTime === time);
}
export function streak(protocols: Entry<Protocol>[], doses: Entry<Dose>[], today: string) {
  let count = 0;
  for (let i = 0; i < 366; i++) {
    const date = dayKey(addDays(parseISO(today), -i));
    const due = occurrences(protocols,date);
    if (!due.length) continue;
    const complete = due.every(o => matchingDose(doses,o.protocol.id,date,o.time)?.value.status === 'completed');
    if (!complete && i === 0) continue;
    if (!complete) break;
    count++;
  }
  return count;
}
export function inventory(vial: Entry<Vial>, protocols: Entry<Protocol>[], doses: Entry<Dose>[], today: string) {
  const used = doses.filter(d => d.value.status === 'completed' && d.value.vialId === vial.id && d.value.unit === vial.value.unit).reduce((n,d) => n+d.value.amount,0);
  const remaining = Math.max(0,vial.value.size-used);
  const matching = protocols.filter(p => p.value.compound.toLowerCase() === vial.value.compound.toLowerCase() && p.value.unit === vial.value.unit && p.value.active);
  if (!matching.length) return {remaining, days: null};
  let consumed = 0;
  for(let i=0;i<366;i++) {
    const date = dayKey(addDays(parseISO(today),i));
    for(const o of occurrences(matching,date)) {
      if (matchingDose(doses,o.protocol.id,date,o.time)) continue;
      consumed += o.protocol.value.amount;
      if(consumed > remaining) return {remaining,days:i};
    }
  }
  return {remaining, days:null};
}