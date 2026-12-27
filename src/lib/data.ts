import studio from '../content/studio.json';
import { courses } from '../content/kurse.json';
import { questions as allQuestions } from '../content/fragen.json';
import privacy from '../content/datenschutz.json';
import { legalIssues } from './legal';
import legal from '../content/rechtliches.json';
import { bookwhenLinks, courseBalance } from './booking';

export { studio, courses, legal, privacy };
export const questions = allQuestions.filter((item: {question: string; draft?: boolean}) => !item.draft);
export const issues = legalIssues(legal, privacy);
// Studio content can still be illustrative while the public calendar is live.
const configured = bookwhenLinks(import.meta.env.BOOKWHEN_URL);
export const demo = !configured;
export const booking = import.meta.env.BOOKWHEN_TEST_MODE === '1'
  ? null
  : configured ?? bookwhenLinks('https://bookwhen.com/de/jokouno');

if (configured && (issues.length || !studio.email?.trim() || studio.email.endsWith('.example') || !studio.address?.trim())) {
  throw new Error('Vor der Freigabe Kontaktdaten und offene Rechtsangaben prüfen. ' + issues.join(', '));
}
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

// Search visibility is independent of payment and draft legal content.
export const searchEnabled = import.meta.env.PROD && !!booking && studio.searchVisible === true;
