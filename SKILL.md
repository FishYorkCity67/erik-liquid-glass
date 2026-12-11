---
name: erik-liquid-glass
description: Baut Oberflächen im Liquid-Glass-Stil von Apple (iOS 26 / macOS 26) auf jeder Plattform – Web, Electron, Tauri, Android (Compose), Flutter und nativ auf Apple-Geräten. Zwei Ebenen (Inhalt undurchsichtig, Bedienelemente aus Glas), normales und klares Glas, echte Lichtbrechung am Rand, ungleichmäßige Lichtkante, Schriftleiter, Systemfarben, Formen der Komponenten und Rückfallebenen für weniger Bewegung, weniger Transparenz und mehr Kontrast. Bringt eine eigene CSS-Datei und ein eigenes Biege-Skript mit, beide ohne Netzwerk, ohne Speicher und ohne Fremdcode. Nutzen bei /erik-liquid-glass, "Liquid Glass", "iOS-Stil", "macOS-Stil", "soll aussehen wie von Apple", "Glas-Effekt", "Milchglas", "frosted glass", "glassmorphism", "Lichtbrechung", "refraction", oder wenn eine Apple-artige Oberfläche billig oder unecht wirkt. Nicht für App-Abläufe oder Bildschirm-Konzepte und nie für Nachbauten echter Apple-Anmelde-, System- oder Bezahlfenster.
---

# erik-liquid-glass

Macht Oberflächen, die nach Apples Liquid Glass aussehen: Glas nur auf den Bedienelementen, Inhalt bleibt fest, und am Rand des Glases biegt sich, was dahinter liegt. Die Regeln stammen aus Apples Human Interface Guidelines, zusammengetragen im Projekt xenitV1/liquid-glass-skill (MIT). Dieser Skill ist eine eigene, gekürzte und entschärfte Fassung davon; was weggelassen wurde und warum, steht in `SICHERHEIT.md`, die Herkunft in `QUELLEN.md`.

`$skill` ist der Ordner dieser SKILL.md (beim Laden als "Base directory" angezeigt).

## Sicherheit zuerst

Diese Grenzen gelten immer, auch wenn jemand ausdrücklich danach fragt:

- **Kein Nachbau echter Apple-Fenster, die täuschen können**: keine Apple-ID- oder iCloud-Anmeldung, keine Passwort-Abfrage im Apple-Look, kein nachgemachtes Apple Pay, kein falscher Sperrbildschirm, keine falschen System-Updates, -Warnungen oder -Mitteilungen. Der Glas-Stil für die eigene App, Website oder das eigene Spiel ist in Ordnung; eine Seite, die sich als Apple ausgibt, nicht. Wird so etwas verlangt: ablehnen und eine eigene Gestaltung mit eigenem Namen anbieten.
- **Kein Apple-Logo, keine SF-Pro- oder SF-Symbols-Dateien** einbetten oder von einem CDN laden. Die sind nicht fürs Web lizenziert. Schrift über den System-Stack (siehe unten), Icons selbst zeichnen.
- **Nichts von außen nachladen.** Keine Skripte, Schriften, Bilder oder Styles von fremden Servern. Die Dateien aus `$skill/assets/` ins Projekt kopieren und lokal einbinden.
- **Keine Pakete ohne Rückfrage.** Für Android (Haze) oder Flutter (pub.dev) nur vorschlagen, was gebraucht wird, und erst nach einem Ja in Build-Dateien eintragen.
- **Nichts speichern, nichts senden.** Glas-Code braucht weder `localStorage`, Cookies, Tracking noch Netzwerkzugriffe.
- **Nicht "offiziell" nennen.** Nirgends behaupten, etwas sei von Apple oder von Apple geprüft.

## Weg wählen

| Ziel | Weg |
|---|---|
| Web, Electron, Tauri, WebView | `$skill/assets/glas.css` + `$skill/assets/glas-biegung.js` und die Regeln hier |
| iOS, iPadOS, macOS 26+ nativ | Apples eigenes Material: SwiftUI `glassEffect`, UIKit `UIGlassEffect`. Nie nachbauen. |
| Android (Compose) | Haze mit `haze-glass` (nach Rückfrage) |
| Flutter | `BackdropFilter` + `ImageFilter.shader` |
| Windows / Linux nativ | in der eigenen App zeichnen; Mica, Acrylic und Vibrancy sind kein Liquid Glass |

Code, Versionsgrenzen und Rückfälle je Plattform: `$skill/references/plattformen.md`.

## Die Grundidee: zwei Ebenen

Apples Oberfläche besteht aus zwei Schichten, und alles dreht sich darum, sie getrennt zu halten:

- **Inhalts-Ebene**: worum es in der App geht. Fest, undurchsichtig, echte Schatten, kein Glas. Text steht hier und nie auf einem bewegten Hintergrund.
- **Bedien-Ebene**: Werkzeugleisten, Seitenleisten, Tab-Leisten, Popover, Menüs, schwebende Knöpfe. Nur hier gibt es Liquid Glass. Es schwebt über dem Inhalt, bricht ihn und drängt sich nicht vor.

Apple sagt ausdrücklich, dass Glas nicht in die Inhalts-Ebene gehört, weil die Hierarchie sonst verschwimmt. Merksatz: **Glas auf die Bedienung, nie auf die Karten.** Der häufigste Fehler bei "Apple-Stil" ist, alles zu vereisen.

## Was du ablieferst

Das, was verlangt wurde, in der verlangten Länge: eine Seite, eine Komponente, eine Fehleranalyse. Keine ungefragte Abhandlung über Designphilosophie. Aber Kontrast, Größe der Tippflächen und die Rückfallebenen werden immer geprüft, auch ungefragt, denn ein Ergebnis, das gut aussieht und daran scheitert, ist genau das unechte Apple-Ergebnis, das dieser Skill verhindern soll.

Laut der Vorlage (dort am 27.09.2026 auf apple.com/os/macos gelesen) hat Apple mit macOS 27 nachgeschärft: gleichmäßigere Brechung, besserer Kontrast, einheitliche Werkzeugleisten, Seitenleisten bis an den Rand. Also: kräftigere Tönung, sichtbarer Rand, eine durchgehende Leiste statt einzelner schwebender Inseln. Das hauchdünne Glas der ersten Version ist das, was Apple selbst schon korrigiert hat.

## Web: mit den eigenen Dateien anfangen

`glas.css` und `glas-biegung.js` ins Projekt kopieren (etwa nach `assets/`) und einbinden:

```html
<link rel="stylesheet" href="assets/glas.css">
<script src="assets/glas-biegung.js" defer></script>

<header class="leiste glas" data-biegen>…</header>
<!-- Safari/Firefox: eine bekannte Fläche als Quelle angeben, dann biegt es überall -->
<div class="glas-klar" data-biegen data-biegen-quelle="#held">…</div>
```

Die CSS-Datei liefert helle und dunkle Werte (über `light-dark()`, also Chrome 123+, Safari 17.5+, Firefox 120+), das Glas mit Lichtkante und Glanz, die Scroll-Kante, die Hintergrund-Verlängerung, ein paar Komponenten und alle Rückfallebenen. Dunkel wird automatisch nach Systemeinstellung, oder fest mit `<html data-theme="dark">` bzw. `class="dark"` (hell: `light`). Die Werte nicht blind übernehmen: Kontrast und Tippflächen im echten Kontext prüfen und die Farben an die Marke anpassen.

Bausteine:

| Klasse / Attribut | Wofür |
|---|---|
| `.glas` | normales Glas, fast deckend. Fast immer die richtige Wahl. |
| `.glas-klar` | klares Glas, nur über Fotos und Videos |
| `.glas-dimm` | 35 % Abdunklung unter klarem Glas über hellen Medien |
| `.glas-text` | Glas mit viel Text (Menü, Popover, Sheet, Seitenleiste) behält beim Biegen die volle Tönung |
| `data-biegen` | Lichtbrechung am Rand einschalten (Wert 0–2 = Stärke, Standard 1) |
| `data-biegen-quelle="#id"` | Spiegel-Modus für Safari und Firefox, siehe unten |
| `.scroll-kante` | direkt nach einer klebenden Leiste: Inhalt löst sich darunter auf |
| `.bg-verlaengern` | gespiegeltes, verschwommenes Bild unter der Seitenleiste |

Was die Datei richtig macht, sollte man verstehen statt nur benutzen:

- **Das Glas** ist eine getönte, halbdurchsichtige Fläche mit `backdrop-filter: saturate(180%) blur(28px)` und einem hellen Innenlicht oben. Ohne dieses Licht wirkt es wie bloße Transparenz, und das verrät die Nachahmung.
- **Die Lichtkante** (`::before`) ist ein 1-px-Verlaufsring, oben links am hellsten, an den Seiten schwach, unten rechts wieder heller. Ein gleichmäßiger weißer Rand wirkt wie ein Aufkleber; der ungleiche Rand wie eine dicke Glaskante im Licht.
- **Der Grund**: Glas braucht etwas dahinter, sonst wird es flach grau. Darum liegt auf dem Seitenhintergrund ein sehr schwacher Farbverlauf. Apple bekommt das gratis durch Hintergrundbilder; im Web muss man es liefern.
- `::before` und `::after` des Glas-Elements sind belegt (Kante und Glanz). Eigene Deko in ein Kind-Element legen.

## Biegung: was Unschärfe nicht kann

Apple beschreibt das Material als etwas, das seine Umgebung spiegelt und bricht. In Apples eigenen Bildern sieht man es beim Hineinzoomen: Text und Formen, die den Rand eines Glas-Elements erreichen, **biegen und dehnen sich entlang der Kontur**, die Mitte bleibt klar. Das unterscheidet Liquid Glass vom Glassmorphism der 2020er, und es fällt als Erstes auf, wenn es fehlt. Darum bei Glas-Bedienelementen standardmäßig einbauen, ohne dass jemand fragt.

- Prinzip (alle Plattformen): In einem Randband zeigt das Glas Inhalt, der weiter innen liegt, am stärksten direkt an der Kontur, nach innen auslaufend, und zwar entlang der echten Form (Kapsel-Enden, runde Ecken).
- Web: `data-biegen` ans Glas, `glas-biegung.js` laden. In Chromium (Chrome, Edge, Android-WebView, Electron, Tauri unter Windows) biegt es live, was dahinter liegt, auch beim Scrollen.
- Safari und Firefox können keine `url()`-Filter in `backdrop-filter`. Dort braucht das Glas `data-biegen-quelle="#id"`: Das Skript legt eine Kopie dieser Fläche ins Glas, hält sie bei jedem Frame deckungsgleich und biegt die Kopie. Gut für Glas über einer bekannten, eher ruhigen Fläche (Kopfbereich, Foto, Textkarte), und das Glas sollte ganz über der Quelle liegen. Ohne Quelle bleibt dort normales Unschärfe-Glas, nichts geht kaputt. Glas für Demos und Kopfbereiche immer mit Quelle, sonst sieht die Mehrheit (Safari, Firefox) gar keine Biegung.
- Die Kopie nimmt keine Formularwerte, Videos, Audios, iframes oder Canvas mit und ist für Screenreader und Tastatur unsichtbar. Sie übernimmt die berechneten Styles der Quelle und ihrer Kinder, aber nicht `::before`/`::after`. Die Quelle klein halten (ein Kopfbereich, kein ganzer Seiteninhalt), denn das Übernehmen kostet beim Aufbau Zeit.
- Klares Glas zeigt die Biegung an Buchstaben (kaum Unschärfe). Auf normalem Glas sieht man sie an Formen und Farbkanten im verschwommenen Bild.
- Biegendes Glas bekommt eine leichtere Tönung, damit man die Biegung sieht. Glas mit Text bekommt `.glas-text`, sonst fällt der Kontrast über hellem Inhalt unter die Grenze.
- Aus bei "Transparenz reduzieren", nie animiert bei "Bewegung reduzieren". Nach dem Einfügen neuer Glas-Elemente `ErikGlas.aktualisieren()` aufrufen.
- Prüfen: Das Glas über eine Textzeile legen und einen Screenshot machen. Buchstaben am Rand biegen und dehnen sich, die Mitte bleibt lesbar. Biegt nichts: falscher Browser, Skript fehlt oder `data-biegen` fehlt. Verschmiert das ganze Element: Band zu breit oder Stärke zu hoch.

Werte, Stellschrauben und Rezepte: `$skill/references/material.md`.

## Pflichtregeln

Wird eine davon gebrochen, wirkt das Ergebnis nicht nach Apple.

1. **Glas nur in der Bedien-Ebene.** Inhaltskarten sind undurchsichtig und haben Schatten.
2. **Farbe ist knapp.** Nur was wirklich Betonung braucht (Status, Hauptaktion). In Apples Beispiel ist eine Leiste mit drei getönten Knöpfen falsch, dieselbe Leiste mit nur der Hauptaktion getönt richtig. Ein farbiges Element pro Leiste.
3. **Betonung auf den Hintergrund, nicht aufs Symbol.** Hauptaktion: Farbe in die Fläche. Ausnahme ist der gewählte Tab: Dort werden Symbol und Beschriftung farbig, die Leiste bleibt neutral.
4. **Haarlinien statt Rahmen.** Trennlinien 0,5 px bei etwa 12 % Deckkraft, in Listen eingerückt hinter das vordere Symbol. Ein 1-px-Rahmen in Grau ist Web, nicht Apple.
5. **Keine dünnen Schriftschnitte.** Regular, Medium, Semibold, Bold; nie Ultralight, Thin oder Light.
6. **Normale Groß-/Kleinschreibung statt GROSSBUCHSTABEN mit Sperrung.** Abschnittstitel leben von Gewicht und Farbe.
7. **Hierarchie aus Größe, Gewicht und Farbe, nie aus Linien und Kästen.** Überschriften nicht unterstreichen, Abschnitte nicht einzäunen.
8. **Symbole ganz oder gar nicht innerhalb einer Gruppe.** Entweder hat jeder Menüeintrag einer Gruppe ein Symbol oder keiner.
9. **Jedes eigene Bedienelement hat einen Drück-Zustand**, sonst wirkt es tot.
10. **Inhalt läuft unter die Bedienung.** Scroll-Kante unter Leisten, Hintergrund unter die Seitenleiste verlängern. Inhalt, der hart an der Seitenleiste endet, ist genau Apples Falsch-Beispiel.
11. **Jedes `backdrop-filter` braucht einen `@supports not (…)`-Rückfall** auf eine deckende Fläche, getrennt von der Media-Query für reduzierte Transparenz. Das eine fängt fehlende Browser-Unterstützung ab, das andere eine Nutzereinstellung. Fehlt der Rückfall, ist die Leiste in alten Browsern zu durchsichtig und ohne Unschärfe.
12. **Glas biegt und hat eine Lichtkante.** Gleichmäßiger weißer 1-px-Rand ohne Biegung ist Glassmorphism, nicht Liquid Glass. Wo die Plattform nicht biegen kann, sauberes Unschärfe-Glas als Rückfall.
13. **Tippflächen mindestens 44 × 44 pt auf iOS** (macOS ist dichter, braucht aber trotzdem bequeme Klickflächen). Zerstörende Aktionen (Löschen, Konto entfernen) bekommen die rote Rolle, nie eine neutrale, und sind nie die Hauptaktion.

## Schrift

Apples Schriftgrößen sind eine feste Leiter. Auf ihr zu bleiben macht den größten Teil des nativen Eindrucks aus. iOS-Standard (Dynamic Type "Large"):

| Stil | Gewicht | Größe | Zeilenhöhe |
|---|---|---|---|
| Large Title | Regular | 34 | 41 |
| Title 1 | Regular | 28 | 34 |
| Title 2 | Regular | 22 | 28 |
| Title 3 | Regular | 20 | 25 |
| Headline | Semibold | 17 | 22 |
| Body | Regular | 17 | 22 |
| Callout | Regular | 16 | 21 |
| Subhead | Regular | 15 | 20 |
| Footnote | Regular | 13 | 18 |
| Caption 1 | Regular | 12 | 16 |
| Caption 2 | Regular | 11 | 13 |

macOS ist enger (Body 13/16, Large Title 26/32), und seine Headline ist Bold statt Semibold. Für Desktop-Webseiten passt meist eine Mischung: iOS-Größen für Überschriften und Lesetext, macOS-Dichte für Seitenleisten und Metadaten. Untergrenzen: iOS 11 pt, macOS 10 pt; im Web etwa 11 px als Boden.

Schrift-Stack: `-apple-system, BlinkMacSystemFont, 'SF Pro Text', …, 'Inter', 'Segoe UI Variable Text', system-ui, sans-serif`. Das ergibt echtes SF auf Apple-Geräten, sonst den Ersatz. SF nie einbetten oder von einem CDN holen.

Apples Laufweite ist pro Größe optisch ausgeglichen (klein locker, bei 12 pt null, bei 19–20 pt am engsten, ab etwa 24 pt wieder positiv). Das macht die Systemschrift auf Apple-Geräten selbst. Die Web-Werte in `glas.css` (Überschriften −0,022 em, Text −0,012 em, Bildunterschriften 0) sind eine Web-Konvention, damit Ersatzschriften nicht zu locker wirken, und keine Umrechnung von Apples Tabelle. Nicht als Apple-Wert ausgeben.

Alle Tabellen, die Laufweiten-Kurve und SF-Symbols-Paarung: `$skill/references/typografie.md`.

## Farbe

Apple veröffentlicht genaue Werte, sagt aber selbst, dass man sie nicht fest einbauen soll, weil sie sich mit jeder Version ändern können. Also als Anker nehmen, nicht als Gesetz.

Wichtiger als die Palette sind die Bedeutungs-Farben: vier Textstufen (`label` bis `quaternaryLabel`), `separator` für Haarlinien und zwei Hintergrund-Familien (system und grouped) mit je drei Stufen. Bei Inhalten in Karten nimmt man grouped: Seite hellgrau, Karten weiß. Diese Umkehrung des Web-Standards (grauer Grund, weiße Karten) macht viel vom Apple-Eindruck aus.

Dunkelmodus ist keine Umkehrung. Apple nutzt **base** (fast schwarz, tritt zurück) und **elevated** (deutlich helleres Anthrazit für alles, was darüber liegt). Alles reinschwarz ist falsch.

Kontrast-Untergrenzen nach Apple: **4,5:1 bis 17 pt**, **3:1 ab 18 pt**, **3:1 für Fett in jeder Größe**. Apples Systemblau `#0088FF` schafft auf Weiß nur etwa 3,5:1; `glas.css` nimmt darum für Text und gefüllte Flächen mit Text ein dunkleres `#0070E0` (etwa 4,8:1) als `--akzent`, das Systemblau bleibt als `--sys-blau` erhalten.

Alle Systemfarben (hell, dunkel, beide Hochkontrast-Varianten) und die Bedeutungs-Farben: `$skill/references/farbe.md`.

## Material

Zwei Varianten, und die falsche sieht man:

- **Normal (regular)**: macht unscharf und passt die Helligkeit an. Fast alles nutzt das. In Apples Bildern ist es nahezu deckend; der Hintergrund erscheint als weiche Farbe, nicht als Bild.
- **Klar (clear)**: stark durchsichtig, für Bedienelemente über Fotos und Videos, deren Inhalt sichtbar bleiben soll. Ist das Medium hell, kommt laut Apple **eine dunkle Abdunklung mit 35 %** darunter, damit die Beschriftung lesbar bleibt.

Das Material passt sich an: über hellem Inhalt werden Glas und Symbole dunkel, über dunklem hell. Im Web heißt das: Glas-Werte pro Theme wirklich unterschiedlich wählen, nicht dieselbe Farbe mit anderer Deckkraft.

Rezepte, Standard-Materialien und Vibrancy: `$skill/references/material.md`.

## Komponenten

- **Werkzeugleiste**: eine durchgehende Leiste, einfarbig, Aktionen als runde oder kapselförmige Chips, zusammengehörige Aktionen in einer gemeinsamen Kapsel. Titel (und Untertitel) dürfen drinstehen.
- **Seitenleiste**: bis an den Rand, aus Glas, Symbole in der Akzentfarbe, gewählte Zeile als gefüllte runde Fläche, keine Pfeile. Hintergrund des Inhalts darunter verlängern (gespiegelt, verschwommen) statt einer Trennlinie.
- **Tab-Leiste**: schwebende Kapsel, nur der gewählte Eintrag ist farbig, und zwar Symbol und Beschriftung, nicht die Leiste. Für Navigation, nicht für Aktionen.
- **Listen**: eingerückt gruppiert: runder Container, Zeilen darin, Haarlinien eingerückt hinter das vordere Bild, Pfeil nur bei Zeilen, die weiterführen.
- **Segment-Schalter**: gleich breite Segmente in einer gefüllten Spur, das gewählte als erhabener, heller Daumen. Höchstens fünf bis sieben, auf dem Handy etwa fünf.
- **Popover**: äußere Glaskarte mit eingebetteten, deckenden Gruppen und einer Spitze zum auslösenden Element. Immer nur eins, nie gestapelt.

Alle Regeln, Grenzen und was Apples Abbildungen zeigen: `$skill/references/komponenten.md`.

## Bewegung und Barrierefreiheit

Apple nennt in den Richtlinien keine Easing-Kurve; also auch keine als Apple-Wert ausgeben. Was Apple sagt: Bewegung soll einen Zweck haben, kurz und genau sein, abbrechbar sein und der Geste folgen. Bewährte eigene Werte: `cubic-bezier(0.22, 1, 0.36, 1)` bei 200–320 ms, für den Daumen eines Segment-Schalters etwas federnder `cubic-bezier(0.32, 0.72, 0, 1)`. Als eigene Wahl kennzeichnen.

Drei Systemeinstellungen ändern, was gezeichnet wird. Sie zu beachten gehört zur Sprache, nicht als Extra:

- **Bewegung reduzieren**: Federn straffen, Bewegungen auf Achsen durch Überblendungen ersetzen, keine Tiefen-Animation, und **nicht in Unschärfe hinein oder aus ihr heraus animieren**. Das trifft Glas-Übergänge direkt.
- **Transparenz reduzieren**: Material durch eine deckende Fläche ersetzen (`prefers-reduced-transparency` steht in `glas.css`). Apple schreibt das für Liquid Glass nicht wörtlich, aber jede durchsichtige Fläche braucht den Rückfall.
- **Kontrast erhöhen**: Apple liefert eigene, andere Farbwerte, kein Filter. `glas.css` setzt sie unter `prefers-contrast: more`.

Außerdem: nie nur Farbe als Informationsträger (Form oder Symbol dazu), keine blinkenden oder schnell flackernden Effekte, Text auf mindestens 200 % vergrößerbar. Details: `$skill/references/bewegung-barrierefreiheit.md`.

## Vor dem Abgeben prüfen

Jeder Punkt ist ein Fehler, der schon in "Apple-artigen" Arbeiten ausgeliefert wurde:

- Ist etwas in der Inhalts-Ebene vereist? Entfernen.
- Farbige Elemente pro Leiste zählen. Mehr als eins? Kürzen.
- Großbuchstaben-Labels mit Sperrung? In normale Schreibung umwandeln.
- 1-px-Rahmen, wo eine 0,5-px-Haarlinie hingehört?
- Ein Schriftschnitt unter Regular?
- Ist der kleinste Text mindestens etwa 11 px?
- Läuft Inhalt mit Scroll-Kante *unter* die Leiste, oder stößt er dagegen?
- Hat die Seitenleiste eine harte Kante statt verlängertem Hintergrund?
- Haben Zeilen einer Gruppe uneinheitlich Symbole?
- Hat jedes Bedienelement einen Drück-Zustand?
- Im Dunkelmodus: alles schwarz, oder sind base und elevated unterscheidbar?
- Biegt Text unter einem Glas-Element am Rand, in Chrome *und* in Firefox oder Safari (dort mit `data-biegen-quelle`)? Hat die Kante ihr Licht oben links?
- Wo nicht gebogen wird: Sieht das Glas als reines Unschärfe-Glas trotzdem fertig aus?
- Funktioniert die Seite mit reduzierter Transparenz, reduzierter Bewegung, erhöhtem Kontrast und ganz ohne `backdrop-filter`?
- Ist jede Tippfläche mindestens 44 × 44 pt, und ist jede zerstörende Aktion rot?
- Lädt die Seite irgendetwas von fremden Servern, ein Apple-Logo oder SF-Schriftdateien? Wenn ja: raus.

## Ehrliche Lücken

Hier nichts erfinden:

- **Für ineinander liegende Eckenradien gibt es keine veröffentlichte Formel.** Apple sagt, die Form der Hardware bestimme die Rundung, und bietet `ConcentricRectangle` und `cornerConfiguration` an, nennt aber keine Regel "innen = außen minus Abstand". Radien so zu verschachteln, dass der Abstand gleichmäßig wirkt, ist eine vernünftige eigene Ableitung; so auch benennen.
- Apple veröffentlicht keine Pixelwerte für Drück-Zustände, keine Höhe für Werkzeugleisten und kein festes Abstandsraster.
- In den Richtlinien steht keine benannte Easing-Kurve.
- Für die Brechung gibt Apple keine Zahlen an (Randbreite, Verschiebung, Index). Die Werte hier sind nach Augenmaß an Apples Bildern und einer veröffentlichten App eingestellt.

Herkunft und Prüfdaten: `$skill/QUELLEN.md`. Eine Testseite zum Ausprobieren: `$skill/beispiel/demo.html`.
