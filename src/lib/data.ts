import studio from '../content/studio.json';
import { courses } from '../content/kurse.json';
import { questions } from '../content/fragen.json';
import legal from '../content/rechtliches.json';
import { bookwhenLinks, courseBalance } from './booking';

export { studio, courses, questions, legal };
// Studio content can still be illustrative while the public calendar is live.
const configured = bookwhenLinks(import.meta.env.BOOKWHEN_URL);
export const demo = !configured;
export const booking = import.meta.env.BOOKWHEN_TEST_MODE === '1'
  ? null
  : configured ?? bookwhenLinks('https://bookwhen.com/de/jokouno');

if (configured && (
  !studio.email?.trim() || studio.email.endsWith('.example') || !studio.address?.trim()
  || [legal.imprint, legal.privacy].some(value => !value?.trim() || value.toLowerCase().includes('vorschau'))
)) throw new Error('Ersetze vor der Live-Schaltung die Beispielkontaktdaten und beide Rechtstexte.');

if (!courses.length || new Set(courses.map(c => c.id)).size !== courses.length) {
  throw new Error('Bitte Kurse mit eindeutigen Kürzeln eintragen.');
}
for (const course of courses) {
  if (!/^[a-z0-9-]+$/.test(course.id)) throw new Error('Ungültiges Kurskürzel: ' + course.id);
  if (![course.meetings, course.duration].every(n => Number.isInteger(n) && n > 0)) {
    throw new Error('Anzahl und Dauer der Termine müssen positive ganze Zahlen sein.');
  }
  courseBalance(course.price, course.deposit);
}
