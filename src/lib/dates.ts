/** Future example dates only. Berlin's calendar date is independent of the visitor's time zone. */
export function sampleStart(index: number, now = new Date()) {
  const local = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(now);
  const day = new Date(local + 'T12:00:00Z');
  day.setUTCDate(day.getUTCDate() + 8 - (day.getUTCDay() || 7) + index);
  const label = new Intl.DateTimeFormat('de-DE', {
    timeZone: 'UTC', weekday: 'short', day: '2-digit', month: 'long', year: 'numeric'
  }).format(day);
  return { label, iso: day.toISOString().slice(0, 10) };
}
