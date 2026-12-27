/** Only a public schedule URL belongs here, never a private admin or API URL. */
export function bookwhenLinks(raw = '') {
  const clean = raw.trim().replace(/\/+$/, '');
  if (!clean) return null;
  if (!/^https:\/\/bookwhen\.com\/(?:[a-z]{2}\/)?[a-z0-9][a-z0-9_-]*$/i.test(clean)) {
    throw new Error('BOOKWHEN_URL muss die öffentliche Planadresse sein, z. B. https://bookwhen.com/de/mein-studio');
  }
  return { schedule: clean, iframe: clean + '/iframe' };
}

export function money(value: number) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(value) ? 0 : 2
  }).format(value);
}

export function courseBalance(total: number, deposit: number) {
  const cents = Math.round(total * 100);
  const due = Math.round(deposit * 100);
  if (!Number.isFinite(cents - due) || due <= 0 || due >= cents) {
    throw new Error('Die Anzahlung muss positiv und kleiner als der Gesamtpreis sein.');
  }
  return (cents - due) / 100;
}
