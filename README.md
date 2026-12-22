# SCDDB – Star Citizen Data DashBoard

[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md)

<img src="assets/scddb-logo.png" alt="SCDDB Logo" width="240">

**0.6.0-alpha · Windows 10/11 x64 · SDK 5.0.4**

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

SCDDB stellt Star-Citizen-Telemetrie als individuelles Dashboard und als frei positionierbare OBS-Browserquellen dar. Die Anwendung läuft lokal und ist unabhängig und inoffiziell. Bis Version 0.5 hieß das Projekt SC2OBS.

## Download

**[Windows-Release 0.6.0-alpha](https://github.com/Chlorex/SCDDB/releases/tag/v0.6.0-alpha)**

ZIP vollständig entpacken und **SCDDB.exe** starten. Alle Dateien zusammenlassen. Benötigt .NET Framework 4.8 und Microsoft Edge WebView2 Runtime. Node.js und der SDK-Deskriptor sind eingebettet. Die Anwendung ist nicht digital signiert.

## Live-Einstellungen für OBS

Instrument auswählen und den festen Quellen-Link einmal als Browserquelle mit **480 × 180** einfügen. Änderungen an Farben, Transparenz und Verlauf werden automatisch übernommen. Auch bereits geladene Quellen müssen dafür nicht neu geladen werden.

Jedes Instrument besitzt ein eigenes Standardprofil. Ältere feldbasierte Links folgen diesem Profil, sobald es angelegt wurde. Mehrere alte Links desselben Instruments übernehmen dann dieselbe Darstellung. Für unabhängige Varianten lassen sich Dashboard-Kacheln mit eigenen Profilen anlegen und deren feste OBS-Links kopieren.

## Dashboard

Neben dem Verbindungsstatus **Dashboard öffnen** wählen. Eine Abfrage bietet **Im Browser öffnen**, **Als Anwendungsfenster öffnen** und **Abbrechen**.

- Kacheln hinzufügen und per Rechtsklick konfigurieren, sperren oder entfernen.
- Freie Kacheln per Ziehen verschieben; belegte Plätze werden getauscht.
- Standardraster **5 × 5**; unabhängig **4, 5 oder 6 Zeilen und Spalten** einstellbar.
- Kachelgrößen passen sich anteilig an Fenster und Vollbild an.
- Farben, Transparenz, Verlauf, Instrument und eigener Titel pro Kachel.
- Layout und Quellen-IDs bleiben nach Neustarts erhalten.
- Dashboard-Fenster schließen beendet den Telemetriedienst nicht.

## DE / EN / FR

Die Sprachwahl oben bei der Versionsnummer gilt für Einrichtung, Dashboard, Katalogbezeichnungen, Statuswerte, Zahlenformatierung, Tray und Windows-Dialoge. Spielinhalte, Namen, API-Datenpfade und die separat aufklappbare Originaldokumentation des SDK bleiben unverändert.

## Instrumente und Darstellung

- **210 Instrumente in 16 Kategorien**, aus allen 179 einfachen bzw. wiederholten Datenpfaden und ergänzenden Zusammenfassungen.
- Suchfeld, Kategorien, gekennzeichnete Vorschau und feste OBS-Links.
- Zehn inspirierte Hersteller-/Fraktionspaletten und vier manuell einstellbare Farbrollen.
- Hintergrundtransparenz 0–100 %, Standard 50 %.
- 60-Sekunden-Verläufe für geeignete Einzelwerte; Herzfrequenz standardmäßig mit Kurve.
- Fehlende Live-Werte bleiben im OBS-Overlay unsichtbar.

## Fenster und Systemtray

Beim Schließen des Hauptfensters: **Beenden**, **Im Tray weiterlaufen**, **Abbrechen**. Im Tray bleiben Telemetrie und OBS-Quellen aktiv. Rechtsklick: **Öffnen**, **Dashboard**, **Spenden**, **Schließen**. Der PayPal-Button verwendet weiterhin die vorgegebene Spenden-ID von Chlorex und öffnet ausschließlich den Standardbrowser.

## Dokumentation

- [Installation und Umstieg](docs/installation.md)
- [Bedienung](docs/bedienung.md)
- [Dashboard](docs/dashboard.md)
- [Live-OBS-Quellen und Verlauf](docs/overlay.md)
- [Vollständiger Datenkatalog](docs/datenkatalog.md)
- [Farbprofile](docs/farben.md)
- [Architektur](docs/architektur.md)
- [Prüfstand und Grenzen](docs/pruefstand.md)
- [Logo und Icon](assets/BRANDING.md)
- [Änderungsprotokoll](CHANGELOG.md)

Kein Tracking oder Upload von Spielwerten. Einstellungen liegen unter **%LOCALAPPDATA%\SCDDB**. Vorhandene geschützte Passphrasen und Darstellungsdateien aus dem früheren Ordner CitizenHUD werden bei Bedarf übernommen; das bisherige WebView2-Profil kann zur Übernahme lokaler Designer-Präferenzen weiterverwendet werden. Vor dem Update die vorherige Version vollständig beenden.

Der aktuelle Repository-Stand enthält Dokumentation und Branding, keinen Anwendungscode. Frühere Quellcode-Commits bleiben in der Git-Historie. GitHubs automatisch erzeugte „Source code“-Archive sind keine Windows-Anwendung.

Support und Datenschutzkontakt: [GitHub Issues](https://github.com/Chlorex/SCDDB/issues). Keine Passphrasen, Verwaltungsschlüssel oder persönlichen Telemetriedaten veröffentlichen.

## Markenhinweis

Star Citizen® ist eine Marke von Cloud Imperium Rights LLC. Spielinterne Namen und Bezeichnungen sind Marken bzw. geschützte Kennzeichen von Cloud Imperium und/oder ihren jeweiligen Rechteinhabern. SCDDB ist ein unabhängiges, inoffizielles Projekt und wird von Cloud Imperium Games / Roberts Space Industries weder unterstützt noch empfohlen. [Offizielle rechtliche Hinweise](https://robertsspaceindustries.com/en/legal).
