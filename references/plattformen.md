# Plattformen: Liquid Glass außerhalb des Browsers

Die Gestaltungsregeln aus SKILL.md (zwei Ebenen, normal oder klar, knappe Farbe, Kante, Biegung, Rückfallebenen) gelten überall. Je Plattform ändert sich nur, *wie* man drei Dinge bekommt:

1. **Hintergrund**: Sieht das Glas die Pixel dahinter?
2. **Unschärfe**: Kann es sie verwischen?
3. **Biegung**: Kann es sie verschieben (Brechung)? Das fällt auf, wenn es fehlt.

Die APIs hat die Vorlage am 12.10.2026 an den verlinkten Seiten geprüft. Vor größerer Arbeit erneut prüfen; sie ändern sich mit jeder Version.

**Pakete und Abhängigkeiten nur nach Rückfrage eintragen.** Erst sagen, was gebraucht wird (Name, Version, Quelle), dann auf ein Ja warten.

## Weg wählen

| Plattform | Hintergrund + Unschärfe | Biegung | Weg |
|---|---|---|---|
| iOS / iPadOS / macOS 26+ | System | System | Echtes Material: SwiftUI `glassEffect`, UIKit `UIGlassEffect`. Dort nie nachbauen. |
| Android 12+ (Compose) | Haze | Haze `haze-glass`, ab Android 13 | Rezept unten |
| Web, Chromium (Chrome, Edge, Android-WebView, Electron, Tauri unter Windows) | `backdrop-filter` | `glas-biegung.js` live | `glas.css` + `glas-biegung.js` |
| Web, Safari / Firefox | `backdrop-filter` | Spiegel-Modus (`data-biegen-quelle`) | gleiche Dateien; Glas mit Quelle biegt eine Kopie, anderes Glas bleibt unscharf |
| Flutter | `BackdropFilter` | `ImageFilter.shader`, nur Impeller | Shader-Weg unten |
| Linux-Desktop-Apps | nur in der App | nur in der App | Glas in der App zeichnen (WebView oder GPU-Shader) |

Faustregel: Auf Apple-Geräten Apples Material nehmen; überall sonst im eigenen Rendering bauen, denn nur die eigene App sieht ihren eigenen Inhalt.

## Apple nativ (SwiftUI, UIKit)

Das System-Material macht Unschärfe, Biegung, Kante, Anpassung und Bedienungshilfen selbst. Die Aufgabe sind die Gestaltungsregeln: wo Glas hinkommt und wie viel Farbe es bekommt.

SwiftUI (iOS, iPadOS, macOS, tvOS, watchOS, Mac Catalyst 26.0+):

```swift
Text("Hallo")
    .padding()
    .glassEffect()                        // normal, standardmäßig Kapselform

Image(systemName: "play.fill")
    .frame(width: 44, height: 44)
    .glassEffect(.clear.interactive(true), in: .circle)   // nur über Fotos und Video

Button("Veröffentlichen") { }
    .glassEffect(.regular.tint(.blue))    // die eine getönte Aktion der Leiste
```

- `Glass` hat `.regular`, `.clear`, `.identity` (kein Effekt) und die Modifikatoren `.tint(Color?)` und `.interactive(Bool)`.
- Benachbarte Glasformen in einen `GlassEffectContainer` legen, damit sie ineinander übergehen und morphen; `glassEffectID(_:in:)` fürs Morphen, `glassEffectUnion(id:namespace:)`, um mehrere zu einer Form zu verbinden.
- Knöpfe: `GlassButtonStyle` und `GlassProminentButtonStyle`.
- Standard-Leisten, Tab-Leisten, Sheets und Seitenleisten bekommen Liquid Glass automatisch mit dem iOS-26-SDK. Keine zweite eigene Glasschicht darüberlegen.

UIKit (iOS, iPadOS, Mac Catalyst, tvOS 26.0+): `UIGlassEffect(style:)` ist ein `UIVisualEffect` mit `tintColor` und `isInteractive`; als `effect` einer `UIVisualEffectView` setzen. `UIGlassContainerEffect` fasst mehrere Glas-Elemente zusammen.

Das Web-Rezept nicht in die eigenen Bildschirme einer nativen iOS-App packen; das System-Material ist in jeder Hinsicht besser und beachtet alle Bedienungshilfen.

## Android (Jetpack Compose)

In einer veröffentlichten App erprobt (Haze 2.0.1). Bibliotheken von Maven Central, **nur nach Rückfrage** eintragen:

```kotlin
implementation("dev.chrisbanes.haze:haze:2.0.1")
implementation("dev.chrisbanes.haze:haze-glass:2.0.1")   // experimentelle API
```

Das Muster (Werte aus der Vorlage, Funktionsnamen von Haze):

```kotlin
@OptIn(ExperimentalHazeApi::class)
fun Modifier.liquidGlass(
    hintergrund: HazeState,
    form: RoundedCornerShape = RoundedCornerShape(50),
    klar: Boolean = false,
): Modifier = this
    .hazeGlass(
        input = HazeInput.Sources(hintergrund),
        performanceMode = HazePerformanceMode.Quality,   // Unschärfe auch beim Scrollen
        style = GlassStyle {
            backgroundColor(Seite)           // deckende Basis: nichts Scharfes scheint durch
            tint(Toenung.copy(alpha = if (klar) .04f else .07f))
            whitePoint(if (klar) 0f else .12f)
            chromaMultiplier(if (klar) 1.1f else 1.3f)
            optics(
                blurRadius = if (klar) 2.dp else 34.dp,
                refractionStrength = 1f,
                refractionHeightFraction = if (klar) .5f else .618f,
                refractionDisplacement = if (klar) 13.dp else 24.dp,
                refractionFoldStrength = .8f,
                depth = .9f,
            )
            specularIntensity(.7f)
            ambientResponse(.35f)
            edgeSoftness(1.dp)
            shape(form)
            surfaceProfile(SurfaceProfile.Squircle)
            chromaticAberrationStrength(.12f)
        },
    )
    .border(1.dp, KantenPinsel, form)        // Lichtkante, oben links am hellsten

val KantenPinsel = Brush.linearGradient(
    0f to Color.White.copy(alpha = .85f),
    .45f to Color.White.copy(alpha = .14f),
    1f to Color.White.copy(alpha = .50f),
)
```

`Seite` und `Toenung` sind die eigenen Seiten- und Tönungsfarben der App.

Was die Quelle braucht:
- `val state = rememberHazeState()`, und der Inhalt hinter dem Glas bekommt `Modifier.background(Seite).hazeSource(state)`. **Die Quelle muss deckend sein**, und der Stil braucht ebenfalls `backgroundColor(...)`, sonst scheint scharfer Text durch den Glaskörper und es sieht kaputt aus.
- Biegen braucht Android 13+ (läuft als Runtime-Shader), Unschärfe 12+. Darunter, im Energiesparmodus, auf Handys mit wenig RAM oder bei ausgeschalteten Animationen: zurückfallen auf eine zugeschnittene dunkle Abdeckung + hellen Verlaufs-Körper + dieselbe Kante.
- Dialoge und Bottom Sheets sind eigene Fenster und sehen die App dahinter nicht. Für echtes Glas dort in der App zeichnen (Overlay-Host an der Wurzel) und die Seite zur Haze-Quelle machen, solange eins offen ist. Textlastige Überlagerungen brauchen eine starke dunkle Abdeckung (etwa 60 %).
- Live-Kameravorschau: `PreviewView.ImplementationMode.COMPATIBLE` (TextureView), damit sie Haze-Quelle sein kann, klares Glas mit 35 % Abdeckung und `HazePerformanceMode.Performance`. Bildrate und Wärme auf einem echten Handy prüfen.

Größen, die dort gut funktionierten: Abstände und Radien in Fibonacci-Schritten (5, 8, 13, 21, 34, 55 dp), Sheets höchstens 61,8 % der Bildschirmhöhe. Eine Gestaltungsentscheidung dieser App, keine Apple-Regel.

## Flutter

- Unschärfe: `BackdropFilter(filter: ImageFilter.blur(...))`, auf die Form zugeschnitten.
- Biegung: `ImageFilter.shader(FragmentShader)` lässt einen Fragment-Shader den Hintergrund verschieben. Laut API-Doku **nur mit Impeller**, wirft sonst `UnsupportedError` und muss im OpenGL-ES-Backend die y-Achse spiegeln. `ImageFilter.isShaderFilterSupported` prüfen und sonst auf reines Unschärfe-Glas zurückfallen.
- Der Shader macht dasselbe wie `glas-biegung.js`: im Randband den Hintergrund von weiter innen holen, an der Kontur am stärksten. Die Logik aus `karteZeichnen` nach GLSL übertragen.
- Mehrere Pakete auf pub.dev verpacken das; die meisten sind früh oder experimentell. Vor einer Abhängigkeit Changelog lesen und erst nach Rückfrage eintragen.

## Electron

Electron rendert mit Chromium, also **funktioniert das Web-Rezept vollständig, Biegung eingeschlossen**: `glas.css` + `glas-biegung.js` im Fenster.

Optional ein Fenster-Material (hinter dem ganzen Fenster, kein Liquid Glass):
- Windows: `backgroundMaterial: 'auto' | 'none' | 'mica' | 'acrylic' | 'tabbed'` in den `BrowserWindow`-Optionen oder `win.setBackgroundMaterial()`. Nur Windows 11 22H2 und neuer.
- macOS: `vibrancy` / `win.setVibrancy()` mit Werten wie `sidebar`, `menu`, `popover`, `hud`, `under-window`.

## Tauri

Die WebView unterscheidet sich je System, und das entscheidet über die Biegung:
- Windows: WebView2 (Chromium), Biegung geht live.
- macOS: WKWebView (Safari-Engine), keine Live-Biegung; Spiegel-Modus (`data-biegen-quelle`) für Glas über bekannten Flächen. Fürs Fenster die Funktion `apply_liquid_glass` der Crate `window-vibrancy` (macOS 26+), nach Rückfrage.
- Linux: WebKitGTK, wie macOS: Spiegel-Modus oder Unschärfe.

`window-vibrancy` bietet außerdem `apply_mica` (Windows 11), `apply_acrylic` (Windows 10/11) und `apply_vibrancy` (macOS 10.10+). Linux unterstützt die Crate laut eigener Angabe nicht; Unschärfe hinter dem Fenster hängt dort vom Compositor ab.

`light-dark()` in `glas.css` braucht eine Engine auf dem Stand von Safari 17.5 / Chrome 123 / Firefox 120. Ältere WebViews (etwa ein altes WebKitGTK) bekommen sonst keine Farben; dort mit `CSS.supports('color', 'light-dark(#000, #fff)')` prüfen und notfalls die Tokens ohne `light-dark()` ausschreiben.

## Windows nativ

WinUI / Windows App SDK haben Mica und Acrylic. Das sind Microsofts Materialien: Sie verwischen den Desktop oder das Fenster dahinter, ohne Kante und ohne Biegung. Für den Fensterhintergrund in Ordnung, Liquid-Glass-Bedienelemente aber im eigenen Rendering bauen (Win2D oder Shader, oder WebView2 mit dem Web-Rezept).

## Linux

Es gibt kein System-Glas. GTK- und Qt-Apps zeichnen ihr eigenes: eigenen Inhalt im GPU-Pfad des Toolkits verwischen und verschieben (Shader-Effekt), oder die Oberfläche in einer Chromium-WebView (Electron, CEF) mit dem Web-Rezept. Unschärfe hinter dem Fenster hängt vom Compositor ab (KWin, Hyprland und andere können es; kein Standard), also nie für Lesbarkeit darauf verlassen.

Raspberry Pi: Chromium unter Raspberry Pi OS biegt live, aber `backdrop-filter` mit großer Unschärfe kann dort spürbar Leistung kosten. Glas klein halten, wenige Glas-Elemente gleichzeitig, und auf schwachen Modellen `data-biegen-blur` senken.

## Fenster-Material ist kein Liquid Glass

Mica, Acrylic und macOS-Vibrancy verwischen, **was hinter dem Fenster liegt** (Desktop, andere Apps). Liquid Glass ist ein Bedienelement, das über **dem eigenen Inhalt** schwebt und ihn biegt. Ein Fenster kann beides haben, aber das eine ersetzt nie das andere, und Fenster-Materialien allein ergeben nicht den Look, den Leute mit Liquid Glass meinen.
