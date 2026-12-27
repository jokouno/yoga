import type studioContent from '../content/studio.json';
import type courseContent from '../content/kurse.json';

export type Studio = typeof studioContent;
export type Course = typeof courseContent.courses[number];

export function coursePath(course: Pick<Course, 'id'>) {
  return `/kurse/${course.id}/`;
}

// Only public editorial pages belong here. Calendar, admin and legal pages stay out.
export function publicPaths(courses: Pick<Course, 'id'>[], enabled: boolean) {
  return enabled ? ['/', ...courses.map(coursePath)] : [];
}

export function asJsonLd(value: unknown) {
  // CMS text must never close the surrounding script element.
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function studioSchema(studio: Studio, site: URL, preview: boolean) {
  const hasLocation = !preview && studio.street?.trim() && /^\d{5}$/.test(studio.postalCode);
  return {
    '@type': hasLocation ? 'SportsActivityLocation' : 'Organization',
    '@id': new URL('#studio', site).href,
    name: studio.name,
    url: site.href,
    areaServed: { '@type': 'City', name: studio.address },
    ...(hasLocation ? {
      address: {
        '@type': 'PostalAddress', streetAddress: studio.street,
        addressLocality: studio.address, postalCode: studio.postalCode, addressCountry: 'DE'
      },
      email: studio.email,
      image: new URL(studio.room, site).href
    } : {})
  };
}

export function homeDescription(studio: Studio, courses: Course[]) {
  const styles = new Intl.ListFormat('de').format(courses.slice(0, 3).map(c => c.title));
  return studio.description?.trim() ||
    `Yoga in ${studio.address} mit ${studio.teacher}. Lerne ${styles} kennen und finde im Kursplan aktuelle Termine, Preise und freie Plätze.`;
}
