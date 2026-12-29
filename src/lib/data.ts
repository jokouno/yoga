import studio from '../content/studio.json';
import { courses } from '../content/kurse.json';
import { questions as allQuestions } from '../content/fragen.json';
import privacyContent from '../content/datenschutz.json';
import { legalIssues } from './legal';
import legal from '../content/rechtliches.json';
import { bookwhenLinks, courseBalance } from './booking';

// Trusted build configuration only. Never accept executable markup from CMS fields.
const widget = import.meta.env.ZENDO_EMBED_HTML?.trim();
const testing = import.meta.env.BOOKWHEN_TEST_MODE === '1';
export const zendo = !testing && widget ? widget : '';
const outdated = zendo && /bookwhen/i.test(JSON.stringify(privacyContent));
export const privacy = outdated ? {
  ...privacyContent,
  calendar: 'Beim Laden des Kursplans verbindet sich dein Browser mit ZENDO. Dabei wird unter anderem deine IP-Adresse übermittelt. [Angaben zum Anbieter und zur Rechtsgrundlage ergänzen.]',
  cookies: '[Cookies und Gerätespeicher des ZENDO-Widgets prüfen.]',
  booking: 'Buchungen werden über ZENDO abgewickelt. [Verarbeitete Daten, Empfänger und Rechtsgrundlagen ergänzen.]',
  payment: '[Zahlungsarten und Datenverarbeitung über Stripe prüfen.]',
  transfers: '[Datenübermittlungen durch Hosting, ZENDO und Zahlungsanbieter prüfen.]'
} : privacyContent;
export { studio, courses, legal };
export const questions = allQuestions.filter((item: {question: string; draft?: boolean}) => !item.draft);
export const issues = legalIssues(legal, privacy);
// Studio content can still be illustrative while the public calendar is live.
const links = zendo ? null : bookwhenLinks(import.meta.env.BOOKWHEN_URL);
const configured = zendo || links;
export const demo = !configured || Boolean(zendo && issues.length);
export const booking = testing ? null : zendo
  ? { provider: 'ZENDO' as const, html: zendo }
  : { provider: 'Bookwhen' as const, ...(links ?? bookwhenLinks('https://bookwhen.com/de/jokouno')!) };

if (configured && !(zendo && import.meta.env.DEV) && (issues.length || !studio.email?.trim() || studio.email.endsWith('.example') || !studio.address?.trim())) {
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
