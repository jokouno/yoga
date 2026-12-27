type Content = Record<string, string | undefined | null>;

export function legalIssues(provider: Content, privacy: Content) {
  const issues = new Set<string>();
  const check = (prefix: string, data: Content, fields: string[]) => {
    for (const key of fields) if (!data[key]?.trim()) issues.add(prefix + key);
    for (const [key, value] of Object.entries(data)) {
      if (value && /\[|\]|\.example\b|\bTODO\b/i.test(value)) issues.add(prefix + key);
    }
  };
  check('Impressum/', provider, ['operator','street','city','country','email','phone']);
  check('Datenschutz/', privacy, ['updated','hosting','calendar','cookies','booking','payment',
    'contact','transfers','retention','rights','objection','complaint']);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(provider.email ?? '')) issues.add('Impressum/email');
  if (!/^[+()\d\s./-]{5,}$/.test(provider.phone ?? '')) issues.add('Impressum/phone');
  return [...issues];
}
