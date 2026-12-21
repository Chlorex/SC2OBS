# Citizen HUD / SC-OBS-Plugin

**0.2.0-alpha · Windows 10/11 x64 · SDK 5.0.4**

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

Ein eigenständiges, lokal laufendes Begleitprogramm für individuelle Star-Citizen-Overlays in OBS. Es ist kein natives OBS-Plugin. Inoffiziell, unabhängig von CIG/RSI und von diesen weder unterstützt noch empfohlen.

## Download

**[Windows-Release 0.2.0-alpha](https://github.com/Chlorex/SC-OBS-Plugin/releases/tag/v0.2.0-alpha)**

SC-OBS-Plugin-0.2.0-alpha-win-x64.zip vollständig entpacken und **CitizenHUD.exe** starten. Keine Node.js-, npm- oder SDK-Installation nötig. Das Paket startet nur Citizen HUD. Die eigene EXE ist nicht digital signiert.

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

Support und Datenschutzkontakt: [GitHub Issues](https://github.com/Chlorex/SC-OBS-Plugin/issues). Keine Passphrasen, Verwaltungsschlüssel oder persönlichen Telemetriedaten in Issues posten.
