# UBIS Klausurtrainer

Lernseite für die UBIS-Klausur (betriebliche Anwendungssysteme): 137 Fragen zum Üben, ein Schnelltest, Rechenaufgaben mit neuen Zahlen und ein Katalog zum Nachschlagen.

**Seite öffnen:** https://shabrayan.github.io/ubis-klausurtrainer/

Die Lösungen sind mit KI nach den Vorlesungsfolien erstellt und nennen jeweils die Foliennummer. Sie sind keine offiziellen Musterlösungen. Foliensatz 7 (CRM) ist noch nicht abgeglichen und steht auf der Seite als „vorläufig“.

Lernfortschritt und eigene Antworten bleiben im jeweiligen Browser.

Die Schriften in `schriften/` (Gabarito, Figtree, Caveat) stehen unter der SIL Open Font License.

## Inhalte ändern

- Lösungen: `quelle/loesungen-*.txt`
- Schnelltest: `quelle/quiz.txt`
- Sätze nach einem Test: `saetze.js` (wirkt sofort, ohne Bauen)

Nach Änderungen in `quelle/` `python3 quelle/build.py <Fragenkatalog.pdf>` ausführen (braucht `pdftotext`). Das erzeugt `fragen.json` und `quiz.json` neu.
