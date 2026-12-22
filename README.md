# SC2OBS

![SC2OBS Logo](assets/sc2obs-logo.png)

**0.4.0-alpha · Windows 10/11 x64 · SDK 5.0.4**

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

Ein eigenständiges, lokal laufendes Begleitprogramm für individuelle Star-Citizen-Overlays in OBS. Es ist kein natives OBS-Plugin. Inoffiziell, unabhängig von CIG/RSI und von diesen weder unterstützt noch empfohlen.

## Download

**[Windows-Release 0.4.0-alpha](https://github.com/Chlorex/SC2OBS/releases/tag/v0.4.0-alpha)**

SC2OBS-0.4.0-alpha-win-x64.zip vollständig entpacken und **SC2OBS.exe** starten. Keine Node.js-, npm- oder SDK-Installation nötig. SC2OBS startet als eigenes Windows-Fenster mit Tray-Symbol. Die eigene EXE ist nicht digital signiert.

## Fenster, Systemtray und Spenden

- PayPal-Spendenbutton direkt unter der Versionsnummer; öffnet die Spendenseite von Chlorex im Standardbrowser.
- Beim Schließen: **Beenden**, **Im Tray weiterlaufen** oder **Abbrechen**.
- Im Tray laufen Telemetrie und OBS-Quellen weiter. Rechtsklick: **Öffnen**, **Spenden**, **Schließen**.
- Ein erneuter Programmstart öffnet die vorhandene Instanz.
- Das Paket benötigt .NET Framework 4.8 und Microsoft Edge WebView2 Runtime. Beides ist auf aktuellen Windows-Systemen üblicherweise vorhanden; [Installation](docs/installation.md).

## Instrumentenkatalog

- **210 Instrumente in 16 Kategorien**, automatisch aus allen 179 einfachen und wiederholten SDK-Datenpfaden sowie strukturierten und abgeleiteten Anzeigen erstellt.
- Kategorien als Buttons, aktive Kategorie farbig hervorgehoben.
- Suchfeld und Instrument-Dropdown; die Auswahl zeigt Datenpfad, Beschreibung, OBS-Link und Vorschau.
- [Vollständige Liste aller Instrumente](docs/datenkatalog.md).
- Zehn inspirierte Hersteller-/Fraktionsfarbprofile und manuelle Anpassung von vier Farbrollen per Farbrad, RGB oder Hex.
- Der OBS-Link speichert Instrument und Farben. Fehlende Live-Werte bleiben im Stream unsichtbar; Beispieldaten erscheinen nur in der markierten Vorschau.

## Dokumentation

- [Installation](docs/installation.md)
- [Bedienung und OBS-Einrichtung](docs/bedienung.md)
- [Datenkatalog](docs/datenkatalog.md)
- [Farbprofile und manuelle Farbauswahl](docs/farben.md)
- [Architektur](docs/architektur.md)
- [Prüfstand und Grenzen](docs/pruefstand.md)
- [Änderungsprotokoll](CHANGELOG.md)

Der aktuelle Repository-Stand enthält Dokumentation, keinen Anwendungscode. Der Code bleibt lokal für eine mögliche spätere Veröffentlichung erhalten. Frühere Quellcode-Commits bleiben in der Git-Historie. GitHubs automatisch erzeugte „Source code“-Archive sind keine Windows-Anwendung.

Support und Datenschutzkontakt: [GitHub Issues](https://github.com/Chlorex/SC2OBS/issues). Keine Passphrasen, Verwaltungsschlüssel oder persönlichen Telemetriedaten in Issues posten.

## Markenhinweis

Star Citizen® ist eine Marke von Cloud Imperium Rights LLC. Spielinterne Namen und Bezeichnungen sind Marken bzw. geschützte Kennzeichen von Cloud Imperium und/oder ihren jeweiligen Rechteinhabern. SC2OBS ist ein unabhängiges, inoffizielles Projekt und wird von Cloud Imperium Games / Roberts Space Industries weder unterstützt noch empfohlen.

[Offizielle rechtliche Hinweise](https://robertsspaceindustries.com/en/legal) · [Logo und Icon](assets/BRANDING.md)
