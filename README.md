# Buddha Bei Die Fisch

Deutschsprachige Astro-Website mit TypeScript und Tailwind CSS. Yogakurse mit Elo in Aurich. Bilder und Teile der Studiotexte sind Beispiele. Der eingebettete Bookwhen-Kalender ist echt. Über ihn können kostenpflichtige Buchungen entstehen.

![Beispiel für die Startseite](public/bilder/yoga.webp)

## ZENDO aktivieren

Unter Mein Studio → Booking Widget den ganzen Stundenplan auswählen. Den [offiziellen Embed-Code](https://zendoapp.de/hilfeartikel/stundenplan-auf-webseite-implementieren/) prüfen und vollständig in die Build-Variable ZENDO_EMBED_HTML einfügen. Dieser Code läuft auf der eigenen Website. Nur vertrauenswürdigen Originalcode verwenden, keine Schlüssel oder Anmeldedaten. Lokal in .env mehrzeiligen HTML-Code in einfache Anführungszeichen setzen.

ZENDO hat Vorrang vor Bookwhen. BOOKWHEN_TEST_MODE=1 schaltet beide externen Kalender ab. Ohne ZENDO-Code gilt die bisherige Bookwhen-Konfiguration. Der Pfad /bookwhen/ bleibt für bestehende Links erhalten.

Lokal mit npm run dev auf /#kursplan und /bookwhen/ prüfen. Auch in der Vorschau sind echte Buchungen möglich. Vor dem Produktionsbuild die Bookwhen-Angaben im Datenschutz ersetzen, ZENDO und Stripe prüfen, offene Rechts- und Kontaktangaben ausfüllen und die Zahlungsinformationen abgleichen. Danach neu bauen. Die folgenden Bookwhen-Hinweise gelten nur für den bisherigen Kalender.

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

Unter [Website bearbeiten](https://yoga.johanneskoller.de/admin/) gibt es einen Einstieg für die Redaktion. Der öffentliche Einstieg hat keine Schreibrechte. Nur angemeldete und berechtigte Nutzer können bei Pages CMS speichern. Die Datei [`.pages.yml`](.pages.yml) definiert die Bearbeitungsmaske für [Pages CMS](https://app.pagescms.org/). Die Website funktioniert auch ohne CMS. Alle Texte stehen in den JSON-Dateien unter [src/content](src/content).

1. Mit GitHub bei Pages CMS anmelden, die GitHub-App für das gewünschte Repository freigeben und `jokouno/yoga` auf `main` öffnen.
2. Unter **Studio und Startseite** die Texte, Kontaktdaten und Bilder austauschen. Für das Titelbild ein breites Querformat mit dem Hauptmotiv rechts verwenden. Im Feld **Aktueller Hinweis** kann z. B. eine Sommerpause angekündigt werden. Ein leeres Feld blendet den Hinweis aus.
3. Unter **Kursangebot** die Beschreibungen, Stile und Dauer pflegen. Die Felder für Gesamtpreis, Anzahlung und Anzahl der Termine gelten nur für die lokale Simulation. Alle buchbaren Termine, Platzlimits und Ticketpreise werden bei Bookwhen verwaltet.
4. **Häufige Fragen**, **Impressum und Anbieterangaben** und **Datenschutz** bearbeiten. Die Anbieterangaben werden auf beiden Rechtsseiten verwendet. Die Anschrift des Studios im Abschnitt „Studio und Startseite“ darf vom Geschäftssitz abweichen.
5. Probeänderung speichern und in GitHub kontrollieren. Für die spätere Pflege kann die Inhaberin als [Mitarbeiterin eingeladen werden](https://pagescms.org/docs/guides/collaborators/). Nur Personen mit passendem Zugriff einladen. Bei angebundenem Cloudflare-Projekt stößt ein Commit auf `main` eine neue Veröffentlichung an.

**In dieses Repository gehören nur Inhalte, die öffentlich sichtbar sein dürfen.** Keine Zugangsdaten, Zahlungsinformationen, Teilnehmerlisten oder privaten Kontaktdaten hochladen. Auch ältere Dateistände bleiben in der Git-Historie.

Unter **Collaborators → Invite collaborator** nur die von Elo bestätigte E-Mail-Adresse einladen. Sie kann sich anschließend mit dieser Adresse anmelden. Der Zugriff umfasst die freigegebenen Inhalte einschließlich der Rechtstexte und Medien. Bilder als JPG, PNG, WebP oder AVIF mit maximal 5 MB hochladen. Freigabe und Metadaten vor dem Upload prüfen.

## Rechtstexte fertigstellen

Die [Anbieterangaben](https://yoga.johanneskoller.de/impressum/) und der [Datenschutz](https://yoga.johanneskoller.de/datenschutz/) sind öffentlich erreichbare Entwürfe. Die Vorschau enthält eine echte Buchungsmöglichkeit. Das Attribut `noindex` schützt weder vor Zugriff noch vor rechtlichen Pflichten.

1. Vollständigen Anbieter, ladungsfähige Anschrift, Geschäftskontakt und die Rolle der Verantwortlichen klären. Bei abweichendem Verantwortlichen die gemeinsame Darstellung vor Freigabe anpassen. Im Impressum die optionalen Angaben einzeln prüfen. Nur unzutreffende Felder leeren. Keine persönliche Steuer-ID oder Steuernummer veröffentlichen.
2. Verträge und Auftragsverarbeitung für technische Betreuung, Hosting und Bookwhen, tatsächliche Empfänger, Übermittlungen, Maildienst, Zahlungsarten sowie Löschfristen prüfen. Die Rechtstexte auch bei Bookwhen vor der Datenerhebung erreichbar machen. Keine Gesundheitsdaten ohne gesonderte Prüfung abfragen.
3. Der Kalender übermittelt ab dem ersten Besuch Verbindungsdaten. Erforderlichkeit, Interessenabwägung, Cookies und Speicherzugriffe auch ohne Buchungsabsicht prüfen. Falls eine Einwilligung nötig ist, muss der Zugriff bis zur Zustimmung technisch unterbleiben. Ein Hinweis allein genügt dafür nicht. In einer separaten Testumgebung kann man das externe Fenster mit `BOOKWHEN_TEST_MODE=1` abschalten.
4. Texte, Buchungsablauf, Preisangaben und Stornoregeln vor dem regulären Betrieb fachlich prüfen lassen. Stand der Erklärung ändern. Bei explizit gesetzter `BOOKWHEN_URL` bricht der Build bei offenen Platzhaltern oder fehlenden Pflichtangaben ab. Diese Kontrolle prüft weder Richtigkeit noch Vollständigkeit. In der Vorschau werden gespeicherte Änderungen weiterhin öffentlich angezeigt.

Grundlagen zur Prüfung sind insbesondere [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [§ 36 VSBG](https://www.gesetze-im-internet.de/vsbg/__36.html), [Art. 13 und 21 DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), die [Cookie-Angaben von Bookwhen](https://bookwhen.com/privacy) und die [Cloudflare-Vereinbarung](https://www.cloudflare.com/cloudflare-customer-dpa/).

## Eingebetteter Kalender

[Startseite](https://yoga.johanneskoller.de/#kursplan) und [Kalenderseite](https://yoga.johanneskoller.de/bookwhen/) verwenden dieselbe Komponente. Der Browser lädt den öffentlichen Kalender beim Seitenaufruf automatisch und verbindet sich dabei direkt mit Bookwhen. Falls der Browser eingebettete Inhalte blockiert, steht der Direktlink bereit. Unveröffentlichte Einträge bleiben verborgen.

Standard ist `https://bookwhen.com/de/jokouno`. Die Suchfreigabe wird unabhängig davon über Pages CMS gesteuert.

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

## Auffindbarkeit und Ortsangaben

In Pages CMS unter **Studio und Startseite** steuert der Schalter „Startseite und Yogastile in Suchmaschinen anzeigen“ die Indexierung beim nächsten Build. Suchmaschinen übernehmen Änderungen erst nach dem erneuten Abruf. Auch bei ausgeschaltetem Schalter bleiben die Seiten für alle erreichbar. Lokale Entwicklung und Testbuchungsmodus setzen immer `noindex`.

- Für die Suche sind die Startseite und eine Seite pro Yogastil unter `/kurse/<kürzel>/` vorgesehen. Verwaltungsseite, separater Kalender und Rechtstexte erhalten `noindex`. [robots.txt](https://yoga.johanneskoller.de/robots.txt) und [Sitemap](https://yoga.johanneskoller.de/sitemap.xml) werden bei jedem Build erzeugt.
- Der Ortsname erscheint im Seitentitel und in Überschriften. Trage Straße und Postleitzahl nur für einen festen, öffentlich besuchbaren Kursort ein. Nach Freigabe mit `BOOKWHEN_URL` und vollständiger Kursadresse verwendet die Startseite strukturierte Standortdaten. Vorher werden nur Name, Website und Ort der Organisation ausgezeichnet. Für den Vorschauzeitraum ist die Bildindexierung auf den Suchseiten deaktiviert.
- Ein leeres Feld „Kurzbeschreibung für Suchmaschinen“ erzeugt die Beschreibung aus Ort, Vorname und Yogastilen. Pflege bei jedem Stil die Kurzbeschreibung, die Bildbeschreibung und individuelle Fragen. Bei Änderungen eines bereits verwendeten Kürzels eine permanente Weiterleitung für die bisherige URL einrichten.
- Die Produktionsadresse steht in [astro.config.mjs](astro.config.mjs). Bei einem Domainwechsel diese Adresse anpassen, alte URLs auf die jeweiligen neuen Seiten umleiten und die neue Sitemap in [Google Search Console](https://search.google.com/search-console/) und [Bing Webmaster Tools](https://www.bing.com/webmasters/) einreichen.

## Bilder und Schriften

Die WebP-Dateien sind KI-generierte Platzhalter. Vor dem öffentlichen Start mit passenden Studiofotos und einem freigegebenen Porträt ersetzen. DM Sans und Lora werden lokal eingebunden. Die Lizenztexte liegen in [public/lizenzen](public/lizenzen).
