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

Dieser Stand veröffentlicht die Dokumentation; ein Quellcode- oder Binärrelease wird damit nicht erstellt.
