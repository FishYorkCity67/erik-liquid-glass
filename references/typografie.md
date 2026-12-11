# Typografie: genaue Werte

Nach Apples HIG-Seiten "Typography" und "SF Symbols" (Typography geändert am 16.12.2025: betonte Gewichte für jede Plattform ergänzt).

## 1. iOS-Textstile (Dynamic Type "Large", Standard)

Als Standard erkennbar daran, dass Body 17 pt ist (Apple veröffentlicht eine Tabelle pro Dynamic-Type-Größe).

| Stil | Gewicht | Größe (pt) | Zeilenhöhe (pt) | Betont |
|---|---|---|---|---|
| Large Title | Regular | 34 | 41 | Bold |
| Title 1 | Regular | 28 | 34 | Bold |
| Title 2 | Regular | 22 | 28 | Bold |
| Title 3 | Regular | 20 | 25 | Semibold |
| Headline | Semibold | 17 | 22 | Semibold |
| Body | Regular | 17 | 22 | Semibold |
| Callout | Regular | 16 | 21 | Semibold |
| Subhead | Regular | 15 | 20 | Semibold |
| Footnote | Regular | 13 | 18 | Semibold |
| Caption 1 | Regular | 12 | 16 | Semibold |
| Caption 2 | Regular | 11 | 13 | Semibold |

## 2. macOS-Textstile

macOS hat **kein** Dynamic Type, die Leiter ist fest.

| Stil | Gewicht | Größe (pt) | Zeilenhöhe (pt) | Betont |
|---|---|---|---|---|
| Large Title | Regular | 26 | 32 | Bold |
| Title 1 | Regular | 22 | 26 | Bold |
| Title 2 | Regular | 17 | 22 | Bold |
| Title 3 | Regular | 15 | 20 | Semibold |
| Headline | **Bold** | 13 | 16 | **Heavy** |
| Body | Regular | 13 | 16 | Semibold |
| Callout | Regular | 12 | 15 | Semibold |
| Subheadline | Regular | 11 | 14 | Semibold |
| Footnote | Regular | 10 | 13 | Semibold |
| Caption 1 | Regular | 10 | 13 | Medium |
| Caption 2 | Medium | 10 | 13 | Semibold |

Unterschiede zu iOS: Headline ist Bold (betont Heavy), Caption 2 ist schon im Grundgewicht Medium. Auf dem Desktop trägt das Gewicht mehr Hierarchie, weil die Größen so nah beieinander liegen.

## 3. Standard- und Mindestgrößen

| Plattform | Standard | Minimum |
|---|---|---|
| iOS, iPadOS | 17 pt | 11 pt |
| macOS | 13 pt | 10 pt |
| tvOS | 29 pt | 23 pt |
| visionOS | 17 pt | 12 pt |
| watchOS | 16 pt | 12 pt |

## 4. Regeln für Hierarchie

- Gewicht, Größe und Farbe einsetzen, um Wichtiges zu betonen. Wenn sich Textgrößen ändern, die *relative* Hierarchie halten.
- So wenige Schriftfamilien wie möglich, auch in sehr eigenen Oberflächen. Gemischte Familien verwischen die Hierarchie und wirken schlecht gemacht.
- Bei Größenänderungen das Wichtige bevorzugen; nicht alles muss gleich mitwachsen.
- Keine dünnen Schnitte: Regular, Medium, Semibold oder Bold; nicht Ultralight, Thin, Light.

Das Mail-Bild auf der Seite zeigt es am klarsten: "Eingang" als Large Title, Absender als Titel, Betreff als Untertitel, Vorschau als Body in Grau. Vier Stufen, eine Familie, keine Linien oder Kästen, nur Größe, Gewicht und Farbe.

## 5. Die Familien

- **San Francisco (SF)**: serifenlos. Varianten SF Pro, SF Compact, SF Mono, SF Arabic / Armenian / Georgian / Hebrew, dazu **gerundete** Schnitte der meisten, passend zu weichen, runden Elementen oder als andere Tonlage.
- **New York (NY)**: Serifenschrift, allein oder neben SF. Beide haben passende vertikale Maße und lassen sich bei gleicher Punktgröße ohne Anpassung mischen.

Systemschrift: SF Pro auf iOS, iPadOS, macOS, tvOS, visionOS; SF Compact auf watchOS. NY ist überall als Option da.

Beides sind variable Schriften mit neun Gewichten (Ultralight bis Black), jeweils aufrecht und echt kursiv. SF hat zusätzlich Condensed und Expanded. Die optische Größe ist stufenlos; die alte harte Grenze Text/Display bei etwa 20 pt gibt es nicht mehr als Schalter, auch wenn die Laufweiten-Kurve unten noch zeigt, wo sie lag.

**Die Systemschriften nicht einbetten, nicht selbst hosten, nicht von einem CDN laden.** Sie sind dafür nicht lizenziert.

## 6. Laufweite

SF Pro auf iOS/iPadOS/visionOS. Apple veröffentlicht eine Tabelle mit 49 Zeilen von 6 bis 96 pt; entscheidend ist die Form der Kurve.

| Größe (pt) | Laufweite (1/1000 em) | Laufweite (pt) |
|---|---|---|
| 6 | +41 | +0,24 |
| 10 | +12 | +0,12 |
| 12 | 0 | 0,00 |
| 13 | −6 | −0,08 |
| 17 | −26 | −0,43 |
| 19–20 | −24 / −23 | ≈ −0,45 (am engsten) |
| 24 | +3 | +0,07 |
| 29–30 | +14 | +0,40 (am weitesten) |
| 34 | +12 | +0,40 |
| 44 | +8 | +0,37 |
| 60 | +4 | +0,26 |
| 80–96 | 0 | 0,00 |

Kleine Schrift ist **gelockert**, bei genau 12 pt null, am engsten um 19–20 pt, dann bis in die hohen Zwanziger wieder lockerer und bei Displaygrößen zurück auf null. Eigene Tabellen gibt es für SF Pro Rounded, New York, macOS, tvOS und watchOS.

## 7. SF Symbols

Symbole haben dieselben neun Gewichte wie die Schrift; so lässt sich das Gewicht eines Symbols genau an den Text daneben anpassen. Regel in der Praxis: Symbolgewicht = Textgewicht.

Die Größe ist eine eigene Achse mit drei Stufen, abgestimmt auf Versalhöhe und Grundlinie des Textes daneben:
- **Small**: das Symbol sitzt fast genau zwischen Versalhöhe und Grundlinie.
- **Medium**: ragt leicht über beide hinaus.
- **Large**: ragt deutlich hinaus; die inneren Striche, nicht der Außenrand, nähern sich den Linien.

Symbole skalieren mit Dynamic Type. Eine Tabelle für Gewichts-Paare veröffentlicht Apple nicht; "Symbolgewicht passend zum Text" ist die praktische Regel, kein Zitat. Im Web gibt es SF Symbols nicht (Lizenz): eigene SVG-Symbole mit passender Strichstärke zeichnen.

## 8. Fürs Web

- Stack: `-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Inter', 'Segoe UI Variable Text', system-ui, sans-serif`. Echtes SF auf Apple-Geräten, sonst Ersatz. Inter nur nutzen, wenn es lokal installiert ist oder als eigene Datei im Projekt liegt (Lizenz: SIL OFL), nie von einem fremden Server.
- Punkte sind keine Pixel. Apples 17 pt Body passt für Bedientext gut als 16–17 px; für langen Lesetext am Desktop wirken 19 px mit 1,7 Zeilenhöhe besser.
- Laufweite im Web: Überschriften −0,022 bis −0,032 em, Text −0,012 em, Bildunterschriften 0. Das ist eine Web-Konvention, keine Umrechnung von Abschnitt 6; Apples Tabelle ist ab etwa 24 pt *positiv*, und die Systemschrift wendet sie selbst an. Die negativen Werte verhindern, dass Ersatzschriften und große Web-Überschriften zu locker wirken. Als eigene Wahl kennzeichnen.
- Auf der Leiter bleiben. Größen aus den Tabellen nehmen statt Zwischenstufen zu erfinden; die Einheitlichkeit sieht man mehr als jeden einzelnen Wert.
- Zeilenlänge für Lesetext etwa 65–75 Zeichen.
- `font-variant-numeric: tabular-nums` überall, wo Ziffern untereinander stehen: Zähler, Zeiten, Messwerte. Apple macht das durchgehend.
