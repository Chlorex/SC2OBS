# Änderungsprotokoll

## 0.1.0-alpha

Erste lokale Alpha-Version des Star-Citizen-Begleitprogramms für OBS und einen zweiten Bildschirm.

### Enthalten

- Einzelne OBS-Browserquellen für Schilde, Geschwindigkeit und situationsabhängige Gesundheit im Cockpit-/HUD-Stil.
- Vorbereitete, bis zur Verifikation ausgeblendete Gegnerquelle.
- Farbimpulse bei sinkenden Schild- und Gesundheitswerten.
- Automatisches Ausblenden fehlender oder veralteter Daten und Rücksetzen der Vergleichswerte bei Kontextwechseln.
- Lokales Einrichtungsfenster mit kopierbaren OBS-Adressen, Verbindungsstatus und Demomodus.
- Optionale Speicherung der Passphrase über Windows-DPAPI.
- Gemeinsamer Starter mit dem vorhandenen CIG Telemetry Viewer.
- Portable Node-Laufzeit und fixierte Abhängigkeiten in der lokalen Arbeitskopie.
- Sechs bestandene automatisierte Tests und Browser-Sichtprüfung.

### Dokumentation

- Projektübersicht und Bedienungsanleitung.
- Technischer Aufbau, Datenregeln und Speicherverhalten.
- Prüfstand, bekannte Einschränkungen und offene Live-Prüfungen.

### Ausstehend

- Live-Prüfung mit Star Citizen und OBS sowie gleichzeitigem Telemetry Viewer.
- Vollständiger Test der gemeinsamen Windows-Verknüpfung.
- Verifikation einer zuverlässigen Datenquelle für verbleibende Gegner.

### Quellcodeablage

- Anwendung, HUD-Weboberflächen, Tests und Windows-Startskripte im Verzeichnis `citizen-hud/`.
- Paketmanifest und Lockdatei für reproduzierbare npm-Installation.
- Starter verwendet eine portable Node-Laufzeit, wenn vorhanden, sonst `node.exe` aus dem PATH.
- Skript zum lokalen Erstellen der gemeinsamen Windows-Verknüpfung.
- Anleitung zur Einrichtung des Quellcodes; SDK, Laufzeitdateien und persönliche Einstellungen bleiben separat.

Dieser Stand enthält Dokumentation und Quellcode für 0.1.0-alpha; ein fertiges Binärrelease wird damit nicht erstellt.
