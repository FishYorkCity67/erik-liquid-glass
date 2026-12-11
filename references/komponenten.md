# Komponenten: Formen, Zustände, Grenzen

Nach Apples HIG-Seiten zu Werkzeugleisten, Seitenleisten, Tab-Leisten, Listen und Tabellen, Knöpfen, Segment-Schaltern, Popovern, Menüs, Suchfeldern und Sheets samt Abbildungen (Seitenleisten geändert am 8.6.2026).

## Werkzeugleiste

Enthält drei Dinge: den Titel der Ansicht, Navigation und Suche, Aktionen.

- Bewusst wenige Einträge, nicht überladen. Auf macOS und iPadOS baut das System selbst ein Überlauf-Menü; keins selbst bauen und kein Layout entwerfen, das standardmäßig überläuft.
- Weniger Leisten-Hintergründe und getönte Bedienelemente; die Inhalts-Ebene soll Farbe und Wirkung bestimmen.
- Beschriftungen in der Leiste nicht in ähnlicher Farbe wie der Inhalts-Hintergrund. Bei buntem Inhalt die einfarbige Standard-Leiste bevorzugen.
- Standard-Komponenten bevorzugen; deren Eckenradien sind konzentrisch zu den Ecken der Leiste.
- Die Leiste darf in einer ablenkungsfreien Ansicht ausgeblendet werden.

Apples macOS-Bild zeigt: eine durchgehende Leiste; jede Aktion ein eigener runder Glas-Chip; **zusammengehörige Aktionen teilen sich eine Kapsel** (die Formatierungsgruppe in einer Pille, getrennt durch Abstand statt Linien); der Titel zweizeilig, Name halbfett, Anzahl darunter in Grau; der Zurück-Knopf rund. Nichts in der Leiste ist farbig. Menüs aus der Leiste sind weiße Flächen mit voller Akzentfarbe auf der markierten Zeile, vom Rand etwa um den eigenen Innenabstand eingerückt.

Fürs Web: eine klebende Leiste über die ganze Breite mit Haarlinie unten, Marke und Navigation vorne, Suche und Symbol-Aktionen hinten, runde 32-px-Flächen (Touch: 44 px), darunter eine Scroll-Kante (`.leiste`, `.rund-knopf`, `.scroll-kante`).

## Seitenleiste

Wechselt zwischen Bereichen der App oder obersten Sammlungen.

- Reichen Inhalt unter die Seitenleiste verlängern statt einer harten Kante.
- Vertraute Symbole verwenden (SF Symbols oder eigene, wenn nichts passt).
- Ausblenden erlauben.
- Höchstens zwei Ebenen Hierarchie; braucht es mehr, eine Inhaltsliste zwischen Seitenleiste und Detail.
- Bei zwei Ebenen jede Gruppe kurz und klar benennen.
- Symbolfarben nur mit Zweck. Standard ist die Akzentfarbe der App; auf macOS überschreibt der System-Akzent des Nutzers sie, außer bei festen Farben mit Bedeutung.
- Bei wenig Platz kann eine Tab-Leiste die bessere Wahl sein.

Die Bilder zeigen: Abschnittstitel in normaler Schreibung (**nicht** Großbuchstaben mit Sperrung); die gewählte Zeile ist eine **volle, runde, akzentfarbige Fläche** mit weißem Symbol und Text; ungewählte Zeilen mit farbigem Symbol und fast schwarzem Text; großzügig hohe Zeilen; keine Pfeile; im iPad-Beispiel keine Linie zwischen Seitenleiste und Inhalt, der verlängerte, verschwommene Hintergrund trennt (`.seiten-zeile`, `.abschnitt-titel`, `.bg-verlaengern`).

## Tab-Leiste

Für Navigation, nicht für Aktionen. Aktionen auf Elemente der aktuellen Ansicht gehören in eine Werkzeugleiste.

- Kapselform, schwebt über dem Inhalt, Einträge liegen auf Liquid Glass.
- **Einfarbig bis auf den gewählten Eintrag**, dessen Symbol *und* Beschriftung die Akzentfarbe bekommen. Die Leiste selbst bleibt neutral.
- Beim Navigieren sichtbar lassen; nur unter einem Modal ausblenden.
- Einen Tab nie deaktivieren oder verstecken, auch wenn sein Bereich leer ist; stattdessen erklären.
- Kurze Beschriftungen, am besten ein Wort; Symbole bevorzugen, die zwischen normaler und kompakter Darstellung wechseln können.
- Zu viele Tabs werden auf iOS/iPadOS zu einem "Mehr"-Tab.
- Plaketten: rotes Oval, weiße Zahl oder Ausrufezeichen, nur für Wichtiges.
- Ein Such-Tab ist eine **eigene, kleinere Kapsel** neben der Hauptgruppe, nicht in sie verschmolzen.
- tvOS: Höhe 68 pt, Oberkante 46 pt vom oberen Bildrand.

Fürs Web: `.tab-leiste.glas` mit `.tab`-Einträgen, gewählter Eintrag mit `aria-current` oder `aria-selected`.

## Listen und Tabellen

- Text bevorzugt in Listen oder Tabellen zeigen. Bei Einträgen sehr unterschiedlicher Größe oder vielen Bildern eine Sammlungsansicht.
- Auswahl braucht Rückmeldung, je nach Zweck: Eine navigierende Liste hebt die gewählte Zeile dauerhaft hervor, um den Weg zu zeigen.
- Zeilentext knapp halten, damit nichts abgeschnitten wird und Zeilen nicht zu hoch werden.
- Der gruppierte iOS-Stil trennt Gruppen durch Kopf, Fuß und Abstand; das ist der eingerückte Karten-Look.
- Ein **Pfeil** (Disclosure) heißt "führt weiter". Ein **Info-Knopf** heißt "erklärt". Nicht vertauschen.
- macOS: sortierbare Spaltenköpfe, verstellbare Spalten, abwechselnde Zeilenfarben in breiten Tabellen, Gliederungsansichten für Hierarchie.

Fürs Web: runder Container mit kleinem Innenabstand, Zeilen mit eigenem kleineren Radius, Haarlinien, die erst hinter dem vorderen Bild beginnen, Pfeil nur bei weiterführenden Zeilen (`.liste`, `.zeile`, Einzug über `--einzug`).

## Knöpfe

Drei Eigenschaften: Stil (Größe, Farbe, Form), Inhalt (Symbol, Text oder beides), Rolle (normal, primär, abbrechen, zerstörend).

- Eigene Knöpfe brauchen immer einen Drück-Zustand.
- Genug Raum drumherum, damit sie unterscheidbar und treffbar sind.
- Die wahrscheinlichste Aktion bekommt den auffälligen Stil; das System legt die Akzentfarbe in den Hintergrund.
- Stil, nicht Größe, unterscheidet die bevorzugte Wahl.
- Beschriftungen nicht in ähnlicher Farbe wie der Inhalts-Hintergrund; über buntem Inhalt einfarbig.
- Primär nutzt den Akzent, zerstörend Systemrot; eine zerstörende Aktion ist nie die primäre.
- Beschriftung mit Verb beginnen, Auslassungspunkte, wenn die Aktion noch eine Eingabe braucht ("Umbenennen …").

Fürs Web: `.knopf`, `.knopf-primaer`, `.knopf-gefahr`.

## Segment-Schalter

- Für eine Wahl zwischen eng verwandten Optionen, die ein Objekt oder eine Ansicht betreffen. macOS erlaubt auch Mehrfachwahl. Kann auch kurz wirkend sein (ohne bleibende Auswahl) für Aktionsgruppen.
- Etwa fünf bis sieben Segmente in breiten Oberflächen, auf dem iPhone etwa fünf.
- Segmente meist gleich breit, Inhalte ähnlich groß.
- Entweder Text oder Symbole, nicht gemischt.
- Auswahl- und Aktions-Segmente nie in einem Schalter mischen.
- macOS: Für den Wechsel des Hauptinhalts lieber eine Tab-Ansicht; in Leiste oder Inspektor ist ein Segment-Schalter in Ordnung.

Fürs Web: gefüllte Spur (`rgba(120,120,128,0.12)`), 2 px Innenabstand, Innenradius 2 px kleiner als die Spur, gewähltes Segment als deckende, erhabene Fläche mit weichem Schatten, keine farbige Füllung (`.segmente`).

## Popover

- Für wenig Information oder Funktion. Nie für Warnungen, dafür gibt es Alerts.
- Die Spitze zeigt möglichst direkt auf das auslösende Element, ohne es zu verdecken.
- **Immer nur eins.** Kein Popover aus einem Popover; darüber höchstens ein Alert.
- Schließen durch Klick daneben oder durch Auswahl; einen Schließen-Knopf nur, wenn er Klarheit bringt. Ein nicht-modales Popover speichert beim Schließen durch Klick daneben automatisch.
- Nur so groß wie der Inhalt; Größenänderungen weich animieren, damit es nicht wie ein neues Popover wirkt.
- macOS-Popover können sich zu einem schwebenden Fenster lösen; dabei das Aussehen kaum ändern.
- Das Wort "Popover" nie in Texten für Nutzer.

Das Bild zeigt: eine äußere helle, runde Karte mit dreieckiger Spitze und **darin mehrere getrennte, weiße, runde Gruppen** mit sichtbaren Abständen: gruppierte Listenabschnitte in einem Glas-Container, keine flache Liste. Fürs Web: äußere Hülle `.glas.glas-text`, innen `.liste`-Gruppen.

## Menüs

- Verb oder Verbgruppe für Aktionen, ohne Artikel.
- Nicht verfügbare Einträge abblenden, nicht entfernen.
- Auslassungspunkte, wenn noch eine Eingabe nötig ist.
- **Symbole einheitlich je Gruppe: alle oder keins.**
- Für Standard-Aktionen die Standard-Symbole; Symbole sparsam.
- Wichtiges zuerst; Trennlinien zwischen logischen Gruppen.
- Untermenüs nur, wenn ein gemeinsamer Begriff in mehr als zwei Einträgen einer Gruppe steckt; nur eine Ebene tief; mehr als etwa fünf Einträge sollten ein eigenes Hauptmenü sein.
- Umschalter: lieber ein Eintrag mit wechselndem Text ("Karte zeigen" / "Karte ausblenden") als zwei; Haken für eine aktive Eigenschaft.
- iOS-Layouts: Klein (Reihe mit vier reinen Symbolen über der Liste), Mittel (Reihe mit drei Symbol-plus-Text-Einträgen), Groß (eine Liste, Standard).

## Suchfelder

- Der Platzhalter sagt, was durchsucht wird.
- Möglichst schon beim Tippen suchen; Vorschläge und letzte Suchen zeigen; Relevantestes zuerst; Filtern erlauben.
- Breit anfangen und eingrenzen lassen.
- iOS: als Tab, in einer Werkzeugleiste oder im Inhalt; wenn Platz ist, eher unten.
- iPadOS/macOS: hinten in der Werkzeugleiste für allgemeine Suche; oben in der Seitenleiste, wenn sie die Navigation filtert.
- In einem eigenen Suchbereich das Feld automatisch fokussieren.

## Sheets

- Für eine abgegrenzte Aufgabe oder eine bestimmte Information; für lange oder komplexe Abläufe ein Vollbild-Modal.
- Knöpfe: Abbrechen/Schließen beendet ohne Speichern, Fertig beendet nach dem Speichern, Zurück geht einen Schritt im Ablauf und schließt nie. Nicht alle drei zeigen; nie Fertig ohne Abbrechen oder Zurück.
- Immer nur ein Sheet; Schließen führt zum Eltern-Fenster, nicht zu einem anderen Sheet.
- iOS-Höhen (Detents): groß und mittel. Jedes größenveränderbare Sheet bekommt einen Greifer.
- Wischen zum Schließen unterstützen und vor dem Verwerfen ungesicherter Änderungen nachfragen.
- macOS: ein kartenartiges Fenster mit runden Ecken, das über dem Eltern-Fenster schwebt. Für wiederholtes Arbeiten mit sichtbarem Ergebnis lieber ein Panel.
