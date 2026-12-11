# Material: Liquid Glass und Standard-Materialien

Nach Apples HIG-Seite "Materials" und der Übersicht "Adopting Liquid Glass" (Änderungen dort: 9.6.2025 Liquid Glass ergänzt, 9.9.2025 überarbeitet), zusammengetragen in der Vorlage.

Inhalt: Zwei Familien · Normal oder klar · Anpassung · Biegung und Lichtkante · Standard-Materialien · Vibrancy · Scroll-Kante · Hintergrund-Verlängerung · Web-Rezepte

## Zwei Familien

Apple hat zwei Arten von Material:

- **Liquid Glass**: ein bewegliches Material, das Bedienelemente und Navigation zeigt, ohne den Inhalt zu verdecken. Es bildet eine eigene Bedien-Ebene (Tab-Leisten, Seitenleisten …), die über dem Inhalt schwebt.
- **Standard-Materialien**: Unschärfe, Vibrancy und Überblendung *innerhalb* der Inhalts-Ebene, um dort Struktur zu zeigen.

Apples Regeln dazu, sinngemäß:
- Kein Liquid Glass in der Inhalts-Ebene; das macht die Hierarchie unklar. Dort Standard-Materialien nehmen.
- Liquid-Glass-Effekte sparsam einsetzen. Standard-Komponenten bekommen das Material automatisch; eigene Bedienelemente nur zurückhaltend damit ausstatten.

## Normal oder klar

**Normal (regular)** ist der Standard für fast alle System-Komponenten. Es macht den Hintergrund unscharf und passt seine Helligkeit an, damit Text lesbar bleibt. Scroll-Kanten verstärken das, indem sie Inhalt unter Leisten unscharf und blasser machen.

In Apples eigenen Bildern ist normales Glas fast deckend: über einem Sternenhimmel eine dunkle, graublaue Scheibe, in der die Sterne fast verschwinden; über einem Strandfoto milchiges Weiß mit nur noch weichen Farbflecken. In beiden Fällen läuft eine dünne helle Kante um den Rand. Wenn man ein erkennbares Bild durch das Glas sieht, ist es zu dünn für "normal".

**Klar (clear)** ist nur für Bedienelemente über reichen Hintergründen wie Fotos und Videos. Es ist stark durchsichtig, damit das Medium im Vordergrund bleibt. Die Lesbarkeit muss man dann selbst sichern:

- Bei hellem Hintergrund eine dunkle Abdunklung mit **35 %** Deckkraft darunterlegen.
- Bei ausreichend dunklem Hintergrund, oder wenn die Standard-Wiedergabesteuerung von AVKit schon eine eigene Abdunklung mitbringt, braucht es keine.

## Anpassung

Kleine Elemente wie Werkzeug- und Tab-Leisten passen sich dem Untergrund an: Das System schaltet das Glas zwischen hell und dunkel um. Symbole und Text sind dort standardmäßig einfarbig und werden über hellem Inhalt dunkel.

Im Web passiert das nicht von selbst. Darum für jedes Theme eigene Glaswerte schreiben: hell mit hellem Rand, dunkel mit schwachem weißem Rand. Dieselbe Farbe mit zwei Deckkräften ergibt den grauen Matsch, der Nachahmungen verrät.

## Biegung und Lichtkante

Das ist der Teil, den Unschärfe nicht vortäuschen kann, und der, der auffällt, wenn er fehlt. Apples Ankündigung vom Juni 2025 nennt das Material spiegelnd und brechend, und über Seitenleisten heißt es, sie brechen den Inhalt dahinter. In Apples Bildern sieht man beim Hineinzoomen:

- Formen und Text, die den Rand erreichen, **biegen und dehnen sich entlang der Kontur**, wie durch den dicken Rand einer Linse. Die Mitte bleibt fast unverzerrt.
- Eine dünne **helle Kante** läuft rundherum, oben links am hellsten, an den Seiten schwach, unten rechts wieder heller, mit leichtem innerem Schimmer.
- Der Körper ist nicht durchsichtig: Das Bild dahinter ist verschwommen, nimmt dessen Farbe an und wird am Rand gebogen.

Mattes Glas mit gleichmäßigem weißem Rand ist Glassmorphism, der Web-Trend von 2020. Ohne Biegung und ungleiche Kante wird es als Kopie gelesen.

**So funktioniert die Biegung (jede Plattform).** In einem Randband zeigt das Glas Inhalt, der weiter innen liegt, am stärksten an der Kontur, zum inneren Ende des Bandes hin auf null. Inhalt nahe am Rand wirkt dadurch nach außen gezogen und gekrümmt. Dabei der echten Form folgen: Eine Kapsel biegt an ihren runden Enden, ein abgerundetes Rechteck an seinen Ecken.

Startwerte (aus einer veröffentlichten Android-App abgeleitet und im Web eingestellt, keine Apple-Zahlen):

| | Normal | Klar |
|---|---|---|
| Randband | etwa halber Eckenradius, 8–20 px, unter 1/3 der kurzen Seite | gleich |
| Größte Verschiebung | etwa 0,6 × Randband (Android: 24 dp) | etwa 0,6 × Randband (Android: 13 dp) |
| Unschärfe nach dem Biegen | stark (Web 10 px, Android 26–34 dp) | fast keine (Web 0,5 px, Android 2 dp) |
| Farbsaum | ganz leicht | ganz leicht |

Klares Glas zeigt gebogene Buchstaben; auf normalem Glas sieht man die Biegung an Formen und Farbkanten im verschwommenen Bild.

Tönung beim Biegen: Bedienelemente mit Symbolen oder einem kurzen Wort dürfen leichter getönt sein (`--glas-biegend`, etwa 0,42 hell / 0,48 dunkel), damit man die Biegung sieht. Glas mit Text (Menüs, Popover, Sheets, Seitenleisten) behält die volle Tönung (`.glas-text`). Die Android-App hat das Gleiche gefunden: Textlastige Überlagerungen brauchten eine dunkle Abdeckung von etwa 60 %; 32 % waren über hellem Hintergrund unlesbar.

**Im Web** baut `assets/glas-biegung.js` für jedes Element die Karte und biegt in einem von zwei Modi:

- *live* (Chromium: Chrome, Edge, Android-WebView, Electron): `backdrop-filter: url(#filter)` biegt alles dahinter, auch beim Scrollen.
- *spiegel* (jeder Browser, wenn live nicht geht und das Element `data-biegen-quelle="#id"` hat): Das Skript legt eine Kopie der Quelle ins Glas, gleicht sie bei jedem Frame ab und biegt sie mit einem normalen CSS-`filter`. Gut über Kopfbereich, Foto oder Karte; Inhalt, der sich nach dem Laden ändert, kommt erst nach `ErikGlas.aktualisieren()` mit.
- weder noch: normales Unschärfe-Glas, nichts geht kaputt.

Erfahrung aus der Vorlage: Ein Firefox-Besucher sah klare Glaslinsen zuerst als weiße Schmierflecken, weil ohne Biegung die Unschärfe des klaren Glases den Text darunter auslöschte. Glas in Demos und Kopfbereichen deshalb immer mit Quelle.

**Barrierefreiheit.** Die Biegung gehört zur Transparenz: bei "Transparenz reduzieren" aus (macht das Skript) und bei "Bewegung reduzieren" nie animieren.

**Prüfen.** Glas über eine Textzeile und über ein Foto mit gerader Kante legen, Screenshot. Die Buchstaben am Rand sollen sich dehnen und krümmen, die Mitte lesbar bleiben. Biegt nichts, läuft die Verschiebung nicht (falscher Browser, Skript fehlt, kein `data-biegen`). Verschmiert alles, ist das Band zu breit oder die Stärke zu hoch.

## Standard-Materialien (iOS/iPadOS)

Vier Stärken, alle für die Inhalts-Ebene: `ultraThin`, `thin`, `regular` (Standard), `thick`. Dickere sind deckender und geben besseren Kontrast für Text und feine Details; dünnere sind durchsichtiger und erinnern an den Kontext dahinter.

In Apples Mustern sehen ultraThin und thin fast gleich aus und lassen Farbe und Form durch; regular ist deutlich weißer und unschärfer; thick fast flach deckend weiß. Apple beschreibt sie als zunehmend gedämpft; sichtbar ist vor allem Verlust an Sättigung und Struktur, weniger an Helligkeit.

tvOS: ultraThin für Vollbild mit hellem Schema, thin für Teilüberlagerungen mit hellem Schema, regular für Teilüberlagerungen, thick für Teilüberlagerungen mit dunklem Schema. visionOS hat ein einziges, nicht veränderbares `glass`-Material und keinen Dunkelmodus; das Glas passt sich der Helligkeit der realen Umgebung an.

## Vibrancy

So hält Apple Text *auf* einem Material lesbar: Farben, die sich dem Material anpassen, statt einfach daraufzuliegen. Mit den System-Vibrancy-Farben muss man sich keine Sorgen um zu dunkel, zu hell, zu gesättigt oder zu kontrastarm machen.

Stufen: Text `label`, `secondaryLabel`, `tertiaryLabel`, `quaternaryLabel`; Füllungen `fill`, `secondaryFill`, `tertiaryFill`; Trennlinien genau eine Stufe, die auf allen Materialien funktioniert. `quaternaryLabel` nicht auf thin und ultraThin, der Kontrast ist zu gering.

Apples Vorher-nachher-Bild ist deutlich: dasselbe Teilen-Symbol in flachem `systemGray3` ist auf hellem Material fast unsichtbar, in einer Vibrancy-Farbe klar lesbar. Für das Web heißt das: keine Mittelgraus auf Glas. Eine Farbe mit echtem Kontrast zum *Material* nehmen, nicht zur Seite.

## Scroll-Kante

Wenn Inhalt unter Bedienelemente scrollt, verdeckt die Scroll-Kante ihn dort, damit die Bedienung lesbar bleibt. System-Leisten machen das automatisch. Auf der Layout-Seite steht sie als Alternative zu einem Hintergrund für die Leiste: lieber Scroll-Kante als deckende Leistenfarbe.

## Hintergrund-Verlängerung

Seitenleisten können wie Werkzeug- und Tab-Leisten in der Glas-Ebene über dem Inhalt schweben. Zur Trennung verlängert man reichen Inhalt unter die Seitenleiste.

Apples Falsch-richtig-Paar: Falsch ist ein Kopfbild, das hart an der Seitenleiste endet. Richtig ist dasselbe Bild **gespiegelt, verschwommen und verlängert** unter der Seitenleiste bis an den Fensterrand, sodass das Glas etwas von der Farbe des Inhalts zu brechen hat. In der richtigen Fassung gibt es keine Linie zwischen Seitenleiste und Inhalt; das Material allein trennt.

## Web-Rezepte

**Normales Glas, hell**

```css
background: rgba(252, 252, 254, 0.72);
backdrop-filter: saturate(180%) blur(28px);
box-shadow:
  inset 0 0.5px 0 rgba(255, 255, 255, 0.85),   /* Licht oben */
  inset 0 0 0 0.5px rgba(255, 255, 255, 0.35),
  0 8px 26px rgba(0, 0, 0, 0.10);
```

Dazu die Kante als Verlaufsring (`.glas::before` in `glas.css`: 1 px, `linear-gradient(135deg, weiß .9, weiß .16 bei 45 %, weiß .55)`, per Maske zum Ring geschnitten) und ein Glanz als Pseudo-Element: `linear-gradient(180deg, rgba(255,255,255,.30), rgba(255,255,255,.06) 34%, transparent 62%)`. Ohne Kante und Glanz wirkt die Fläche wie bloße Transparenz.

**Normales Glas, dunkel**: `rgba(38, 38, 43, 0.72)`, Kante `rgba(255,255,255,0.22)`, Glanz etwa halb so stark.

**Klares Glas über Medien**: Tönung auf etwa 0,16 senken, weniger Unschärfe (14 px), bei hellem Medium `rgba(0,0,0,0.35)` darunter.

**Biegung**: `data-biegen` ans Glas, `assets/glas-biegung.js` laden. Optionen stehen im Dateikopf.

**Scroll-Kante**: ein klebendes Element direkt unter der Leiste:

```css
height: 24px;
margin-bottom: -24px;
backdrop-filter: blur(6px);
mask-image: linear-gradient(to bottom, #000, transparent);
```

**Hintergrund-Verlängerung**: eine Kopie des Kopfbildes in die Seitenleiste hinter ihre Kinder (`.bg-verlaengern`), mit `transform: scaleX(-1)`, `filter: blur(40px)` und geringer Deckkraft. Die Kopie braucht ihre eigene Unschärfe, weil `backdrop-filter` nur wirkt, was *hinter* dem Element liegt, nicht auf seine Kinder.

**Grund**: Glas über flacher Farbe wird flach. Der Seite ein paar sehr schwache radiale Verläufe geben.

**Reduzierte Transparenz**: jede Glasfläche braucht unter `@media (prefers-reduced-transparency: reduce)` einen deckenden Rückfall ohne `backdrop-filter`, Hintergrund auf etwa 0,94.

**Reduzierte Bewegung**: Unschärfe und Glasübergänge nicht animieren; Apples Hinweise zu "Bewegung reduzieren" nennen ausdrücklich, nicht in Unschärfe hinein oder heraus zu animieren.
