# Buddha Bei Die Fisch

Deutschsprachige Astro-Website mit TypeScript und Tailwind CSS. Yogakurse mit Elo in Aurich. Bilder und Teile der Studiotexte sind Beispiele. Der eingebettete Bookwhen-Kalender ist echt. Über ihn können kostenpflichtige Buchungen entstehen.

![Beispiel für die Startseite](public/bilder/yoga.webp)

## Lokal starten

Node.js 24 und npm verwenden. Die Version steht auch in `.nvmrc`.

```sh
git clone https://github.com/jokouno/yoga.git
cd yoga
npm ci
npm run dev
```

Die angezeigte Adresse öffnen, normalerweise [localhost:4321](http://localhost:4321/). Für rein lokale Testbuchungen vor dem Start in der Datei `.env` die Variable `BOOKWHEN_TEST_MODE=1` setzen.

| Befehl | Zweck |
| --- | --- |
| `npm test` | Tests für Preise, Datum, Bilddateien, CMS und Buchungsadresse |
| `npm run check` | Astro und TypeScript prüfen |
| `npm run build` | Statische Website in `dist/` erzeugen |
| `npm run preview` | Letzten Build lokal ansehen |

## Inhalte für das Studio

Die Datei [`.pages.yml`](.pages.yml) definiert die Bearbeitungsmaske für [Pages CMS](https://app.pagescms.org/). Die Website funktioniert auch ohne CMS. Alle Texte stehen in den JSON-Dateien unter [src/content](src/content).

1. Mit GitHub bei Pages CMS anmelden, die GitHub-App für das gewünschte Repository freigeben und `jokouno/yoga` auf `main` öffnen.
2. Unter **Studio und Startseite** die Texte, Kontaktdaten und Bilder austauschen. Für das Titelbild ein breites Querformat mit dem Hauptmotiv rechts verwenden. Im Feld **Aktueller Hinweis** kann z. B. eine Sommerpause angekündigt werden. Ein leeres Feld blendet den Hinweis aus.
3. Unter **Kursangebot** die Beschreibungen, Stile und Dauer pflegen. Die Felder für Gesamtpreis, Anzahlung und Anzahl der Termine gelten nur für die lokale Simulation. Alle buchbaren Termine, Platzlimits und Ticketpreise werden bei Bookwhen verwaltet.
4. **Häufige Fragen** und **Impressum und Datenschutz** bearbeiten. Die Texte der Vorschau sind keine fertigen Rechtstexte für ein echtes Studio.
5. Probeänderung speichern und in GitHub kontrollieren. Für die spätere Pflege kann die Inhaberin als [Mitarbeiterin eingeladen werden](https://pagescms.org/docs/guides/collaborators/). Nur Personen mit passendem Zugriff einladen. Bei angebundenem Cloudflare-Projekt stößt ein Commit auf `main` eine neue Veröffentlichung an.

**In dieses Repository gehören nur Inhalte, die öffentlich sichtbar sein dürfen.** Keine Zugangsdaten, Zahlungsinformationen, Teilnehmerlisten oder privaten Kontaktdaten hochladen. Auch ältere Dateistände bleiben in der Git-Historie.

## Eingebetteter Kalender

[Startseite](https://yoga.johanneskoller.de/#kursplan) und [Kalenderseite](https://yoga.johanneskoller.de/bookwhen/) verwenden dieselbe Komponente. Der Browser lädt den öffentlichen Kalender beim Seitenaufruf automatisch und verbindet sich dabei direkt mit Bookwhen. Falls der Browser eingebettete Inhalte blockiert, steht der Direktlink bereit. Unveröffentlichte Einträge bleiben verborgen.

Standard ist `https://bookwhen.com/de/jokouno`. Ohne eigene Umgebungsvariable bleibt die Seite mit den beispielhaften Studioinhalten auf `noindex`. Das ist kein Zugriffsschutz.

## Buchung und Anzahlung einrichten

Die Website hat keinen Buchungsserver. Bookwhen übernimmt im Livebetrieb die Termin- und Platzverwaltung sowie die Eingabe der Kundendaten. Die Karten auf der Website beschreiben lediglich das Kursangebot.

1. Im Bookwhen-Konto des Studios eine öffentliche Buchungsseite und die Kurstermine mit Kapazität anlegen. Bei mehrteiligen Kursen ein Ticket für den vollständigen Kursblock einrichten. Prüfen, dass ein einzelner Kauf die vorgesehenen Termine abdeckt.
2. Ein [Anzahlungsticket](https://support.bookwhen.com/en/articles/3448520-taking-a-deposit-for-your-event) einrichten. Für den Beispielkurs kostet das Ticket **30 €**. Im Namen und Beschreibungstext deutlich machen, dass der Gesamtpreis **120 €** beträgt und wann die verbleibenden **90 €** fällig werden. Das Studio kassiert und verwaltet den Restbetrag separat.
3. Unter [Zahlungsarten](https://support.bookwhen.com/en/articles/2070792-how-payments-and-payment-providers-work-on-bookwhen) die gewünschte Onlinezahlung und die Offlinezahlung per Überweisung einrichten. Bankverbindung, eindeutigen Verwendungszweck und Frist direkt in den Zahlungsanweisungen von Bookwhen hinterlegen.
4. **Offene Überweisungen kontrollieren.** Eine Offlinebuchung kann vor Zahlungseingang einen Platz belegen. Die Website prüft kein Bankkonto. Den Eingang manuell abgleichen und offene Buchungen nach dem vereinbarten Verfahren bearbeiten. Wenn die Bestätigung zwingend erst nach Zahlung erfolgen darf, diesen Ablauf vorab einschließlich E-Mail-Texten und Platzfreigabe im Anbieter-Konto testen. Bei ungeeignetem Ablauf keine automatische Bestätigung nach Geldeingang versprechen.
5. Die öffentliche [Planadresse](https://support.bookwhen.com/en/articles/797072-embedding-bookwhen-within-your-website) ohne `/iframe` kopieren. Für lokale Tests `.env.example` nach `.env` kopieren und diese Variable eintragen. Das folgende Beispiel ist kein echtes Studio.

```dotenv
BOOKWHEN_URL=https://bookwhen.com/de/mein-studio
```

6. Name, Bilder, Kontaktdaten, Kursangebote, FAQ und Rechtstexte ersetzen. Der Build weist die mitgelieferte Musteradresse und die Musterrechtstexte bei konfiguriertem Bookwhen-Link zurück. Diese technische Prüfung ersetzt keine inhaltliche Prüfung.
7. Nach einer Änderung der Umgebungsvariablen neu bauen. Beide Kalenderansichten testen. Der Zeitplan wird in Bookwhen gepflegt, spätere Terminänderungen erfordern keinen Build.
8. Vor dem regulären Kursbetrieb Buchungen, Platzlimit, Bestätigungen, offene Überweisungen und Stornos mit dem Studio prüfen.

## Cloudflare Workers und Domain

Cloudflare baut bei einem Push auf `main` mit Node 24 und `npm run build`. Der Befehl `npx wrangler deploy` veröffentlicht über `wrangler.jsonc` die statischen Dateien aus `dist`. Die Subdomain ist dem Worker zugeordnet.

Vor dem regulären Start die Beispieldaten und Rechtstexte ersetzen und `BOOKWHEN_URL` im Build setzen. Für eine Testumgebung ohne Buchung den Schalter `BOOKWHEN_TEST_MODE=1` setzen und neu bauen. Das Entfernen von `BOOKWHEN_URL` allein reaktiviert den Standardkalender. Die externe Buchungsseite bleibt unabhängig von der Website erreichbar.

## Bilder und Schriften

Die WebP-Dateien sind KI-generierte Platzhalter. Vor dem öffentlichen Start mit passenden Studiofotos und einem freigegebenen Porträt ersetzen. DM Sans und Lora werden lokal eingebunden. Die Lizenztexte liegen in [public/lizenzen](public/lizenzen).
