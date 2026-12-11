# Quellen

## Vorlage

Inhaltliche Grundlage ist das Projekt **liquid-glass-skill** von Xenit (Mehmet), github.com/xenitV1/liquid-glass-skill, Commit `8cf508b` vom 12.10.2026, veröffentlicht unter der MIT-Lizenz:

> MIT License
>
> Copyright (c) 2026 Xenit (Mehmet)
>
> Permission is hereby granted, free of charge, to any person obtaining a copy
> of this software and associated documentation files (the "Software"), to deal
> in the Software without restriction, including without limitation the rights
> to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
> IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
> FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
> AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
> LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
> SOFTWARE.

erik-liquid-glass ist eine eigene, deutsche Neufassung: Texte, CSS und Skript sind neu geschrieben, Zahlen und Fakten (Farbwerte, Schriftgrößen, Regeln) stammen aus der Vorlage bzw. aus Apples Richtlinien. Was weggelassen wurde: `SICHERHEIT.md`.

## Was die Vorlage selbst als Quellen nennt

- Apple Human Interface Guidelines, developer.apple.com/design/human-interface-guidelines: Materials, Color, Typography, Layout, Toolbars, Sidebars, Tab bars, Lists and tables, Buttons, Popovers, Menus, Sheets, Motion, Accessibility, Feedback, Dark Mode, dazu die Übersicht "Adopting Liquid Glass" samt Abbildungen.
- Gesehene Änderungsdaten: Color Dezember 2025, Materials September 2025, Sidebars Juni 2026, Typography Dezember 2025. Schriftleitern, Laufweite, System- und Grauwerte, die 35-%-Abdunklung und die Kontrasttabelle wurden dort am 27.09.2026 nachgeprüft.
- Brechung und Plattform-Material: Apple Newsroom Juni 2025; Doku zu SwiftUI `glassEffect`/`Glass` und UIKit `UIGlassEffect`; Haze 2.0.1 in einer veröffentlichten Android-App; Flutter-Doku zu `ImageFilter.shader`; Electron-Doku zu `BrowserWindow`; README von tauri-apps/window-vibrancy. Das Biege-Skript der Vorlage wurde dort am 12.10.2026 in Chromium und Firefox geprüft.

Diese Angaben wurden für erik-liquid-glass nicht erneut bei Apple nachgeschlagen. Vor wichtiger Arbeit die Werte an Apples aktuellen Seiten prüfen; Apple sagt selbst, dass sich Farbwerte von Version zu Version ändern können.

## Marken

Nicht mit Apple verbunden. "Liquid Glass", "SF Pro", "SF Symbols", "iOS" und "macOS" sind Marken von Apple. Der Skill nutzt nur die Systemschrift über den Font-Stack und selbst gezeichnete Symbole.
