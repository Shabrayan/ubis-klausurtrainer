# UBIS Klausurtrainer

Lernseite für die UBIS-Klausur (betriebliche Anwendungssysteme): 137 Fragen zum Üben, ein Schnelltest, Rechenaufgaben mit neuen Zahlen und ein Katalog zum Nachschlagen.

**Seite öffnen:** https://shabrayan.github.io/ubis-klausurtrainer/

Die Lösungen sind mit KI erstellt und keine offiziellen Musterlösungen. Solange sie nicht mit den Vorlesungsunterlagen abgeglichen sind, stehen sie auf der Seite als „vorläufig“.

Lernfortschritt und eigene Antworten bleiben im jeweiligen Browser.

## Inhalte ändern

- Lösungen: `quelle/loesungen-*.txt`
- Schnelltest: `quelle/quiz.txt`

Danach `python3 quelle/build.py <Fragenkatalog.pdf>` ausführen (braucht `pdftotext`). Das erzeugt `fragen.json` und `quiz.json` neu.
