# Farbe: genaue Werte

Nach Apples HIG-Seiten "Color" und "Dark Mode" (Color geändert am 16.12.2025 "Liquid Glass" und 9.6.2025 "neue Systemfarbwerte"). Die Werte in Abschnitt 1–2 hat die Vorlage am 27.09.2026 mit den Farbmustern der Seite abgeglichen.

Apples eigener Vorbehalt, den man jedem weitergeben sollte, der nach diesen Werten fragt: Systemfarben nicht fest in die App schreiben; die dokumentierten Werte dienen dem Entwurf, die echten können sich von Version zu Version ändern. Also als Anker nehmen.

Die RGB-Werte stehen bei Apple nur im `alt`-Text der Farbmuster. Hex ist daraus umgerechnet, nicht von Apple veröffentlicht.

## 1. Systemfarben

| Farbe | Hell | Dunkel | Hochkontrast hell | Hochkontrast dunkel |
|---|---|---|---|---|
| Rot | `#FF383C` | `#FF4245` | `#E9152D` | `#FF6165` |
| Orange | `#FF8D28` | `#FF9230` | `#C55300` | `#FFA056` |
| Gelb | `#FFCC00` | `#FFD600` | `#A16A00` | `#FEDF43` |
| Grün | `#34C759` | `#30D158` | `#008932` | `#4AD968` |
| Mint | `#00C8B3` | `#00DAC3` | `#008575` | `#54DFCB` |
| Türkis (Teal) | `#00C3D0` | `#00D2E0` | `#008198` | `#3BDDEC` |
| Cyan | `#00C0E8` | `#3CD3FE` | `#007EAE` | `#6DD9FF` |
| Blau | `#0088FF` | `#0091FF` | `#1E6EF4` | `#5CB8FF` |
| Indigo | `#6155F5` | `#6D7CFF` | `#564ADE` | `#A7AAFF` |
| Lila (Purple) | `#CB30E0` | `#DB34F2` | `#B02FC2` | `#EA8DFF` |
| Pink | `#FF2D55` | `#FF375F` | `#E7124D` | `#FF8AC4` |
| Braun | `#AC7F5E` | `#B78A66` | `#956D51` | `#DBA679` |

Die Hochkontrast-Varianten sind eigene, von Apple gestaltete Farben, kein berechnetes Abdunkeln. Gelb geht von `#FFCC00` auf `#A16A00`, und die Schrift darauf wechselt von Weiß auf Schwarz.

Eigene Kontrastrechnung: `#0088FF` hat auf Weiß etwa 3,5:1 und reicht damit nur für fette Schrift oder ab 18 pt. `glas.css` nimmt darum `#0070E0` (etwa 4,8:1) als Text-Akzent.

## 2. Grautöne

| Farbe | Hell | Dunkel | HK hell | HK dunkel |
|---|---|---|---|---|
| systemGray | `#8E8E93` | `#8E8E93` | `#6C6C70` | `#AEAEB2` |
| systemGray2 | `#AEAEB2` | `#636366` | `#8E8E93` | `#7C7C80` |
| systemGray3 | `#C7C7CC` | `#48484A` | `#AEAEB2` | `#545456` |
| systemGray4 | `#D1D1D6` | `#3A3A3C` | `#BCBCC0` | `#444446` |
| systemGray5 | `#E5E5EA` | `#2C2C2E` | `#D8D8DC` | `#363638` |
| systemGray6 | `#F2F2F7` | `#1C1C1E` | `#EBEBF0` | `#242426` |

systemGray ist hell und dunkel absichtlich gleich; das sind Apples Daten, kein Fehler. `#F2F2F7` ist der übliche helle Grund für gruppierte Seiten. Dunkel wirkt `#1C1C1E` wie ein erhabenes Anthrazit: eher für Karten über einem dunkleren Grund als für die Seite selbst. Die Werte der gruppierten Hintergründe veröffentlicht die HIG-Seite nicht direkt.

## 3. Bedeutungs-Farben (iOS)

Vordergrund:

| Name | Wofür |
|---|---|
| `label` | Haupttext |
| `secondaryLabel` | Nebentext |
| `tertiaryLabel` | dritte Stufe |
| `quaternaryLabel` | unwichtigster Text, Wasserzeichen |
| `placeholderText` | Platzhalter in Feldern |
| `separator` | Trennlinie, durch die der Inhalt scheint |
| `opaqueSeparator` | deckende Trennlinie |
| `link` | Text, der ein Link ist |

Hintergründe gibt es in zwei Familien, **system** und **grouped**, jeweils primary, secondary, tertiary. Primary für die ganze Ansicht, secondary für Gruppen darin, tertiary für Gruppen in Gruppen. Wenn Inhalt in Gruppen steht, die grouped-Farben nehmen. Fürs Web: Seite = grouped primary (hellgrau), Karten = grouped secondary (weiß).

Regel: Die Bedeutung der Systemfarben nicht umdeuten, also zum Beispiel die Trennlinienfarbe nicht für Text benutzen.

## 4. Bedeutungs-Farben (macOS)

macOS hat rund 35 dynamische Farben. Für Web-Arbeit wichtig:

| Name | Zweck |
|---|---|
| `labelColor` | Haupttext |
| `secondaryLabelColor` / `tertiaryLabelColor` / `quaternaryLabelColor` | absteigende Wichtigkeit |
| `separatorColor` | Trennlinie zwischen Inhaltsbereichen |
| `controlAccentColor` | vom Nutzer in den Systemeinstellungen gewählter Akzent |
| `controlBackgroundColor` | Hintergrund großer Elemente (Tabelle, Browser) |
| `selectedContentBackgroundColor` | gewählter Inhalt im aktiven Fenster |
| `unemphasizedSelectedContentBackgroundColor` | gewählter Inhalt im inaktiven Fenster |
| `keyboardFocusIndicatorColor` | Fokusring |
| `windowBackgroundColor` | Fensterhintergrund |
| `alternatingContentBackgroundColors` | abwechselnde Tabellenzeilen |

Zwei Eigenheiten: Der Nutzer kann einen systemweiten Akzent wählen, der den der App überschreibt. Und beim Akzent "Graphit" nehmen Fensterhintergründe Farbe vom Schreibtischbild an; Apple rät, eigenen Komponenten-Hintergründen etwas Transparenz zu lassen, damit sie mitmachen.

## 5. Farbe auf Liquid Glass

Apples Regeln aus dem Abschnitt "Liquid Glass color", sinngemäß:

- Liquid Glass hat von sich aus keine Farbe, sondern nimmt die Farben des Inhalts direkt dahinter an.
- Man kann manche Glas-Elemente einfärben, wie farbiges Glas, um ein bestimmtes Bedienelement zu betonen, etwa die Hauptaktion.
- Bedienelemente dürfen Farbe im Glas-Hintergrund haben (Hauptaktions-Knopf); Symbole und Text auf dem Glas dürfen Farbe haben (gewählter Tab).
- Kleine Elemente wie Werkzeug- und Tab-Leisten schaltet das System zwischen hell und dunkel um; Symbole und Text darauf sind standardmäßig einfarbig und werden über hellem Inhalt dunkel.
- Farbe sparsam: nur für Elemente, die Betonung wirklich brauchen (Status, Hauptaktion). Zur Betonung der Hauptaktion die Fläche färben, nicht Symbol oder Text. Nicht mehrere Bedienelemente farbig hinterlegen.
- Bei buntem Hintergrund keine ähnlichen Farben in Beschriftungen.
- Auf die Farbe in der Inhalts-Ebene achten, damit Inhalt und darüber schwebende Bedienung nicht zusammenstoßen.

Das entscheidende Bildpaar: Eine Werkzeugleiste mit Schließen, Bearbeiten und Bestätigen, alle blau, ist **falsch**; dieselbe Leiste mit nur dem Bestätigen-Knopf blau ist **richtig**. Und im Tab-Leisten-Bild bleibt die Leiste neutral grau, während Symbol und Beschriftung des gewählten Tabs blau werden.

## 6. Dunkelmodus

- Dunkel heißt dunklere Hintergründe und hellere Vordergründe, aber ausdrücklich keine reine Umkehrung: Viele Farben sind umgekehrt, manche nicht.
- **Base und elevated.** Im Dunkelmodus nutzt das System zwei Sätze Hintergrundfarben, damit übereinanderliegende dunkle Oberflächen Tiefe zeigen. Base ist dunkler und tritt zurück, elevated heller und kommt nach vorn. Das System schaltet eine Fläche automatisch auf elevated, wenn sie im Vordergrund ist (Popover, Sheet). In Apples Bildern ist base (fast) schwarz und elevated deutlich helleres Anthrazit, also: nicht alles reinschwarz.
- Apple rät von einer eigenen Hell/Dunkel-Einstellung in der App ab, weil es dann zwei Stellen für dieselbe Vorliebe gibt. Im Web ist ein Umschalter üblich; dann trotzdem `prefers-color-scheme` als Standard nehmen.
- Weiße Hintergründe in Inhaltsbildern abmildern, damit sie im dunklen Umfeld nicht leuchten.
- Illustrationen wirklich anpassen: Apples Bild zeigt dunkle Linien, die auf Schwarz verschwinden, korrigiert mit hellen Linien. Ein Symbol, das unterginge, braucht im Dunkeln eventuell eine Kontur.
- Mit "Kontrast erhöhen" und "Transparenz reduzieren" testen, einzeln und zusammen; dunkler Text auf dunklem Grund ist die typische Bruchstelle.
- visionOS und watchOS haben keinen Dunkelmodus.

## 7. Kontrast

| Text | Mindestverhältnis |
|---|---|
| bis 17 pt, jedes Gewicht | **4,5:1** |
| ab 18 pt, jedes Gewicht | **3:1** |
| fett, jede Größe | **3:1** |

Die Dunkelmodus-Seite wiederholt den Boden von 4,5:1 und empfiehlt für eigene Farben 7:1, besonders bei kleiner Schrift. Schafft die Standardpalette das nicht, soll es mindestens bei eingeschaltetem "Kontrast erhöhen" ein kontrastreicheres Schema geben, in beiden Darstellungen geprüft.

Dazu: Information nie nur über Farbe. Apples Bild: ein grüner und ein roter Kreis sind falsch; richtig ist ein grüner Kreis mit Haken und ein rotes **Achteck** mit X. Form und Symbol, nicht nur Farbton.

## 8. Fürs Web

- Seitengrund `#F2F2F7` hell / ein fast schwarzes base wie `#131316` dunkel; Karten `#FFFFFF` / ein helleres Anthrazit wie `#1D1D20` (so in `glas.css`). Seite und Karte müssen sich in beiden Themes sichtbar unterscheiden.
- Trennlinien `rgba(60,60,67,0.13)` hell, `rgba(255,255,255,0.11)` dunkel, als 0,5-px-Haarlinien.
- Füllungen für Spuren und Hover: `rgba(120,120,128,0.12)`.
- Eine Markenfarbe, die Systemfarben tragen Bedeutung; jede Kategorie bekommt zusätzlich eine Beschriftung.
- Jede Farbe als Token an `:root`, in `glas.css` per `light-dark()` einmal für beide Themes. Keine Komponente schreibt eine Farbe fest, die nur in einem Theme funktioniert.
