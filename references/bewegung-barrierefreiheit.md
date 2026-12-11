# Bewegung, Rückmeldung und Barrierefreiheit

Nach Apples HIG-Seiten "Motion", "Feedback" und "Accessibility". Die Hinweise zu "Bewegung reduzieren" stehen auf der Accessibility-Seite, nicht auf der Motion-Seite.

## Bewegung

Apples Regeln, sinngemäß:

- Bewegung mit Zweck, die das Erlebnis stützt und nicht überdeckt. Keine Bewegung um ihrer selbst willen; zu viel Animation lenkt ab und kann körperliches Unwohlsein auslösen.
- Bewegung optional machen. Nie die einzige Trägerin wichtiger Information sein lassen; Text, Haptik oder Ton dazu.
- Rückmeldung soll realistisch der Geste und der Erwartung folgen. Bewegung, die der Geste nicht folgt, verwirrt.
- Rückmelde-Animationen kurz und genau halten; das wirkt leicht und kommuniziert meist besser als etwas Auffälliges.
- In Apps keine zusätzliche Bewegung bei sehr häufigen Bedienschritten. Das System animiert Standard-Elemente schon; mehr wird zur Last.
- Bewegung abbrechbar machen. Niemand soll auf eine Animation warten müssen, schon gar nicht auf eine wiederkehrende.
- System-Komponenten inklusive Liquid Glass animieren sich selbst und passen ihre Bewegung an Bedienungshilfen und Eingabeart an.

**In den Richtlinien steht keine benannte Easing-Kurve und keine Dauer.** Apples Frameworks bieten Feder-Voreinstellungen (`.smooth`, `.snappy`, `.bouncy`), aber die Richtlinien schreiben keine davon vor. Wer eine Kurve angibt, gibt sie als eigene Wahl an.

Eigene Web-Werte, die stimmig wirken: `cubic-bezier(0.22, 1, 0.36, 1)` mit 200–320 ms für die meisten Bewegungen; `cubic-bezier(0.32, 0.72, 0, 1)` für den Daumen eines Segment-Schalters; 120 ms für ein Drück-Schrumpfen auf etwa 0,96.

Zwei feste Zahlen gibt Apple, beide speziell: Spiele sollen 30–60 fps halten, und in visionOS Schwingungen um **0,2 Hz** vermeiden, weil Menschen darauf besonders empfindlich reagieren. watchOS nutzt eingebautes Easing, das sich nicht ändern lässt.

## Bewegung reduzieren

Wenn die Einstellung an ist, nennt Apple:

- **Federn straffen, weniger Nachschwingen.**
- **Animationen direkt an die Geste koppeln.**
- **Keine Tiefen-Animation von Ebenen (z-Achse).**
- **Bewegungen auf x-, y- und z-Achse durch Überblendungen ersetzen.**
- **Nicht in Unschärfe hinein oder aus ihr heraus animieren.**

Die letzten beiden treffen Liquid Glass am stärksten, denn das Material besteht aus Unschärfe und schwebt in der Tiefe über dem Inhalt. Apple nennt Liquid Glass in dieser Liste nicht; die Verbindung ist naheliegend, aber abgeleitet. Als gute Praxis umsetzen, nicht als Apple-Zitat ausgeben.

Im Web: `@media (prefers-reduced-motion: reduce)` setzt Dauern fast auf null und nimmt Unschärfe- und Transform-Übergänge von Glasflächen weg (steht in `glas.css`).

## Transparenz reduzieren

Apples aktuelle Richtlinien nennen keine ausdrückliche Regel für Liquid Glass bei reduzierter Transparenz; die Dunkelmodus-Seite erwähnt nur, damit zu testen.

Darum: den naheliegenden Rückfall bauen (deckende Fläche, kein `backdrop-filter`, keine Biegung), weil das Betriebssystem es so macht und die Seite sonst unlesbar wäre, aber nicht als Apple-Zitat ausgeben. Zum Testen ohne Systemeinstellung: `<html data-weniger-transparenz>` setzen und `ErikGlas.aktualisieren()` aufrufen.

## Kontrast erhöhen

- Wer den Mindestkontrast nicht standardmäßig bietet, soll mindestens bei eingeschaltetem "Kontrast erhöhen" ein kontrastreicheres Schema liefern, in hell und dunkel geprüft.
- Systemfarben bevorzugen; sie haben eigene, barrierefreie Varianten, die sich automatisch anpassen.

Apples Hochkontrast-Varianten sind eigene Farben, und die Schriftfarbe darauf kann wechseln (Weiß auf Schwarz bei Gelb). Kein Filter. Im Web: `@media (prefers-contrast: more)`, in `glas.css` schon belegt.

## Nicht nur über Farbe

Die Regel: Information mit mehr als nur Farbe vermitteln. Menschen mit Farbsehschwäche tun sich mit Paaren wie Rot-Grün und Blau-Orange schwer; deshalb zusätzlich Formen oder Symbole.

Apples Bild: zwei schlichte Kreise, grün und rot, falsch. Richtig: der grüne mit Haken, der rote als **Achteck** mit X.

Im Web heißt das meist: Kategorie-Chips mit Text zur Farbe, Status mit Symbol, Diagramme mit direkten Beschriftungen oder Mustern.

## Kontrast-Untergrenzen

| Text | Mindestverhältnis |
|---|---|
| bis 17 pt, jedes Gewicht | 4,5:1 |
| ab 18 pt | 3:1 |
| fett, jede Größe | 3:1 |

## Textdarstellung

- Vergrößerung auf mindestens **200 %** erlauben (watchOS 140 %).
- Mindestgrößen je Plattform beachten (iOS 11 pt, macOS 10 pt).
- Auch das Schriftgewicht beeinflusst die Lesbarkeit; bei dünnen eigenen Schriften größer als empfohlen setzen.
- Dynamic Type: Layouts müssen sich jeder Größe anpassen; wichtige Symbole wachsen mit; bei großen Größen wenig abschneiden; eventuell gestapeltes Layout; Informationshierarchie über alle Größen gleich halten.

Zu Zeilenlänge oder Abschneide-Grenzen nennt Apple auf diesen Seiten keine Regel; keine erfinden.

## Rückmeldung

Rückmeldung vermittelt vier Dinge: den aktuellen Zustand, Erfolg oder Fehlschlag, eine Warnung vor negativen Folgen und die Chance, einen Fehler zu korrigieren.

- Die Art der Rückmeldung soll zur Bedeutung passen: ruhige Anzeige für Status, Unterbrechung nur bei viel auf dem Spiel.
- Über mehr als einen Kanal (Farbe, Text, Ton, Haptik), damit sie auch ankommt, wenn einer fehlt.
- Status möglichst direkt neben dem, worum es geht, damit der Zusammenhang bleibt.
- Alerts unterbrechen absichtlich; die Wichtigkeit muss die Unterbrechung rechtfertigen. Zu viele Alerts werden nicht mehr gelesen.
- Nur vor **unerwartetem und unumkehrbarem** Verlust warnen, nicht wenn der Verlust das erwartete Ergebnis der Aktion ist.
- Erfolg nur bestätigen, wenn die Tätigkeit wichtig genug ist; Menschen gehen von Erfolg aus.
- Wenn etwas nicht geht: zeigen und erklären, warum.

Für Drück-Zustände nennt Apple nirgends Pixel- oder Zeitwerte.

## Für diesen Skill zusätzlich

- Keine blinkenden oder schnell flackernden Effekte (mehr als drei Blitze pro Sekunde können Anfälle auslösen). Glanz und Biegung nie pulsieren lassen.
- Die Biegung nie animieren, wenn "Bewegung reduzieren" an ist, und nie die einzige Rückmeldung sein lassen.
