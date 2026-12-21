# Änderungsprotokoll

## 0.1.0-alpha

Erste lokale Alpha-Version des Star-Citizen-Begleitprogramms für OBS und einen zweiten Bildschirm.

### Windows-Release

- Direkt startbares Windows-x64-ZIP mit CitizenHUD.exe und unverändertem CIG Telemetry Viewer.
- Node.js 24.24.0, gRPC-Abhängigkeiten, HUD-Weboberflächen und SDK-5.0.4-Deskriptor in der eigenen EXE eingebettet.
- Gemeinsamer Start durch Doppelklick auf CitizenHUD.exe; erneutes Öffnen verwendet einen bereits laufenden Empfänger wieder.
- Kurzanleitung, Komponentenübersicht, Lizenzhinweise und SHA256-Prüfsummen enthalten.
- Keine separate Node.js-, npm- oder SDK-Installation nötig. Der Viewer benötigt WebView2.

### Funktionen

- Einzelne OBS-Instrumente für Schilde, Geschwindigkeit und situationsabhängige Gesundheit im Cockpit-/HUD-Stil.
- Vorbereitete, bis zur Verifikation ausgeblendete Gegnerquelle.
- Farbimpulse bei sinkenden Schild- und Gesundheitswerten.
- Ausblenden fehlender oder veralteter Daten und Rücksetzen der Vergleichswerte bei Kontextwechseln.
- Lokales Einrichtungsfenster mit kopierbaren OBS-Adressen, Verbindungsstatus und markiertem Demomodus.
- Optionale Speicherung der Passphrase über Windows-DPAPI.

### Prüfung

- Alle sechs automatisierten Tests bestehen auch mit der EXE aus dem frisch entpackten ZIP.
- Gemeinsamer Windows-Start von Einrichtungsfenster und Viewer geprüft.
- Live-Prüfung mit Star Citizen und OBS, tatsächliche Last sowie zuverlässige Gegnerdaten stehen noch aus.

### Repository

- Dokumentation auf die ZIP-Verteilung umgestellt.
- Anwendungscode aus dem aktuellen Branch und Release-Tag entfernt; lokale Arbeitskopie bleibt erhalten.
- Frühere Quellcode-Commits bleiben in der Git-Historie. Eine spätere erneute Quellcode-Veröffentlichung ist möglich.
