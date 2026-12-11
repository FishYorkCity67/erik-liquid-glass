# Was weggelassen wurde und warum

Vorlage: github.com/xenitV1/liquid-glass-skill, Stand Commit `8cf508b` (12.10.2026), geprüft am 11.12.2026. Die Vorlage selbst war unauffällig: kein Schadcode, keine Netzwerkzugriffe im Skript, keine versteckten Anweisungen an KI-Agenten. Dieser Skill ist trotzdem neu geschrieben, nicht kopiert, und lässt alles weg, was nicht gebraucht wird oder Risiken bringt.

## Nicht übernommen

| Was | Warum |
|---|---|
| Installation per `git clone` aus dem fremden Repo | Fremder Code würde ungeprüft in den Skill-Ordner kommen und könnte sich später ändern. Hier liegt eine feste, geprüfte Fassung. |
| Screenshots, GIF, Werbevideo (zusammen gut 9 MB) | Für die Arbeit des Skills unnötig, nur Ballast. |
| Links und Werbung für eine Play-Store-App und die Live-Demo | Werbung für Dritte, führt auf fremde Seiten. |
| Beispielseiten der Vorlage samt `examples.js` | `examples.js` speichert das Farbschema in `localStorage`. Ersetzt durch eine eigene, kleine Testseite ohne Speicher (`beispiel/demo.html`). |
| Verweise auf andere Skills (`mobile-ux-designer`, `liquid-glass-android`) | Gibt es hier nicht; ein Verweis darauf würde ins Leere laufen oder zum Nachinstallieren verleiten. |
| Türkische Auslösewörter | Durch deutsche ersetzt. |
| Ungefragtes Eintragen von Bibliotheken (Haze, pub.dev-Pakete, `window-vibrancy`) | Jetzt nur nach Rückfrage. |

## Neu dazugekommen

- **Feste Grenzen** in SKILL.md: kein Nachbau echter Apple-Anmelde-, Passwort-, Bezahl-, Sperr- oder Systemfenster; kein Apple-Logo; keine SF-Schriften oder SF Symbols einbetten oder per CDN laden; nichts von fremden Servern; nicht als "offiziell" ausgeben.
- **`glas-biegung.js`** ist neu geschrieben: kein Netzwerk, kein Speicher, kein `eval`, kein `innerHTML`. Die Kopie im Spiegel-Modus nimmt keine Formularwerte (auch keine Passwörter), keine Videos, Audios, iframes, Canvas oder Skripte mit, entfernt `id`- und `name`-Attribute (damit z. B. Radio-Gruppen der echten Seite nicht verändert werden) und ist für Tastatur und Screenreader unsichtbar. Eigene Inline-Styles des Elements werden beim Abschalten wiederhergestellt.
- **`glas.css`** ist neu geschrieben: eine Quelle für hell und dunkel (`light-dark()`), Akzentfarbe mit ausreichendem Kontrast, Hochkontrast-Farben unter `prefers-contrast: more`, Regeln für erzwungene Farben (Windows-Kontrastdesigns), 44-px-Tippflächen auf Touch-Geräten, keine `@import`s und keine externen Schriften.
- **Hinweis gegen Flackern**: keine blinkenden oder pulsierenden Effekte (Anfallsrisiko).

## Prüfen, ob es sauber bleibt

Nach Änderungen am Skill, im Skill-Ordner ausgeführt:

```powershell
Select-String -Path .\assets\*, .\beispiel\* -Pattern 'fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|document\.cookie|eval\(|new Function|innerHTML|@import|https?://(?!www\.w3\.org/)'
```

Erwartet: keine Treffer.
