# Luma Yoga

Deutschsprachige, statische Studio-Website mit Astro, TypeScript und Tailwind CSS. Der Name, die Lehrerin, die Bilder, der Standort, die Termine und die Preise sind Beispiele. Die Demo speichert keine Buchungen oder personenbezogenen Angaben und versendet keine E-Mails.

![Beispiel für die Startseite](public/bilder/yoga.webp)

## Lokal starten

Node.js 24 und npm verwenden. Die Version steht auch in `.nvmrc`.

```sh
git clone https://github.com/jokouno/yoga.git
cd yoga
npm ci
npm run dev
```

Die im Terminal ausgegebene Adresse öffnen, normalerweise [localhost:4321](http://localhost:4321/). Ohne weitere Einrichtung läuft die Vorschau. Unter **Kurse → Kursdetails → Termine ansehen** einen Kursstart wählen und die beiden Zahlungsarten ausprobieren. Beim Schließen der Testbuchung bleibt keine Reservierung bestehen.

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
3. Unter **Kursangebot** die Beschreibungen, Dauer, Anzahl der Termine und Preise pflegen. Jedes Kürzel muss eindeutig sein. Beispiel für einen Kursblock mit acht Terminen und 120 € Gesamtpreis sind 30 € Anzahlung und 90 € vor Ort. Den Gesamtpreis und die Anzahlung im Buchungssystem und im CMS gleich halten.
4. **Häufige Fragen** und **Impressum und Datenschutz** bearbeiten. Die Texte der Vorschau sind keine fertigen Rechtstexte für ein echtes Studio.
5. Probeänderung speichern und in GitHub kontrollieren. Für die spätere Pflege kann die Inhaberin als [Mitarbeiterin eingeladen werden](https://pagescms.org/docs/guides/collaborators/). Nur Personen mit passendem Zugriff einladen. Bei angebundenem Cloudflare-Projekt stößt ein Commit auf `main` eine neue Veröffentlichung an.

**In dieses Repository gehören nur Inhalte, die öffentlich sichtbar sein dürfen.** Keine Zugangsdaten, Zahlungsinformationen, Teilnehmerlisten oder privaten Kontaktdaten hochladen. Auch ältere Dateistände bleiben in der Git-Historie.

## Bookwhen ausprobieren

Unter [ /bookwhen/ ](https://yoga.johanneskoller.de/bookwhen/) gibt es eine gesonderte, öffentlich erreichbare Testansicht des echten Kalenders. Die Startseite bleibt im Demomodus, solange `BOOKWHEN_URL` leer ist. Auf der Testseite lädt Bookwhen erst nach einem Klick. Ein Abschluss dort kann eine echte Buchung auslösen. Zum Prüfen des Layouts nur den Termin öffnen. Die Beispielpreise der Startseite gelten hier nicht.

Die Testadresse steht in `src/pages/bookwhen.astro`. Sobald die Produktionsadresse eingerichtet ist, hat sie auch auf dieser Unterseite Vorrang.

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
7. Entwicklungsserver neu starten oder neu bauen. Der echte Kursplan ersetzt alle Beispieltermine. Bookwhen lädt erst nach Klick auf **Kursplan laden**. Den Direktlink als Alternative prüfen. Alle Kurse führen im Livebetrieb zum gemeinsamen Plan.
8. Vor dem Umzug einen vollständigen Buchungstest mit dem Studio durchführen. Dabei beide Zahlungsarten, Platzlimit, Bestätigungen, offene Überweisungen, Storno und Rückgabe eines Platzes kontrollieren. Bei einer Testumgebung auch die Zahlungsart auf Testbetrieb stellen. Echte Buchungen außerhalb der Demo können Kosten auslösen.

## Cloudflare Pages und Domain

1. Im Konto der Betreiberin ein [Pages-Projekt mit Git-Integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) einrichten. Der GitHub-App Zugriff auf `jokouno/yoga` geben. Produktionsbranch `main`, Projektverzeichnis Repository-Wurzel, Build-Befehl `npm run build`, Ausgabeverzeichnis `dist`, Node.js 24.
2. Erst die Vorschau ohne Buchungsadresse prüfen. Eine Pages-Adresse kann öffentlich zugänglich sein. `noindex` in der Demo verhindert keinen Zugriff. Vor Veröffentlichung bei Bedarf den Zugriff beschränken.
3. Nach Freigabe des echten Buchungsablaufs die Variable `BOOKWHEN_URL` für die Produktionsumgebung setzen, neu bauen und auf Smartphone und Desktop testen. Die Variable für unverbindliche Testversionen leer lassen.
4. Bestehende Domain der Betreiberin als [Custom Domain](https://developers.cloudflare.com/pages/configuration/custom-domains/) hinzufügen. Vor DNS-Änderungen die bisherige Konfiguration sichern und Einträge für E-Mail beibehalten. Alte Kurslinks und laufende Wix-Buchungen gesondert prüfen. Die bestehende Seite erst nach dem erfolgreichen Test umstellen.

**Rückweg** · Zum Deaktivieren des eingebetteten Kalenders `BOOKWHEN_URL` entfernen und neu bauen. Dadurch wird wieder die als solche markierte Demo mit fiktiven Terminen angezeigt. Eine öffentliche Buchungsseite bei Bookwhen bleibt unabhängig davon erreichbar. Für eine Produktionspause den Plan dort deaktivieren und die Besucher auf der Website informieren.

## Bilder und Schriften

Die WebP-Dateien sind KI-generierte Platzhalter. Vor dem öffentlichen Start mit passenden Studiofotos und einem freigegebenen Porträt ersetzen. DM Sans und Lora werden lokal eingebunden. Die Lizenztexte liegen in [public/lizenzen](public/lizenzen).
