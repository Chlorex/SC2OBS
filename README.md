# SC-OBS-Plugin

**Version 0.1.0-alpha** · Windows · Star Citizen SDK 5.0.4

SC-OBS-Plugin, lokal als **Citizen HUD** bezeichnet, bereitet Live-Telemetrie aus Star Citizen für einzelne OBS-Anzeigen auf. Parallel dient der vorhandene CIG Telemetry Viewer als Dashboard auf einem zweiten Bildschirm. Spiel, Viewer und OBS laufen auf demselben PC.

Das Projekt ist ein eigenständiges Begleitprogramm mit OBS-Browserquellen. Es benötigt kein natives OBS-Plugin. Es ist inoffiziell, unabhängig von CIG/RSI und wird von diesen weder unterstützt noch empfohlen.

## Dokumentation

- [Einrichtung, OBS-Adressen und Bedienung](docs/bedienung.md)
- [Technischer Aufbau und Datenregeln](docs/architektur.md)
- [Prüfstand und bekannte Einschränkungen](docs/pruefstand.md)
- [Quellcode einrichten und starten](docs/entwicklung.md)
- [Änderungsprotokoll](CHANGELOG.md)

## Funktionsumfang von 0.1.0-alpha

- Einzelne, transparent eingebundene OBS-Anzeigen im Cockpit-/HUD-Stil für Schilde, Geschwindigkeit und Gesundheit.
- Automatischer Wechsel: Schiffszustand beim Steuern eines Raumschiffs; Spielergesundheit zu Fuß, in EVA, als Passagier und im Turm.
- Kurzer Farbimpuls bei sinkenden Schild- oder Gesundheitswerten.
- Gemeinsame Startverknüpfung für Begleitprogramm und vorhandenen Telemetry Viewer.
- Lokale Verbindung, geschützte optionale Speicherung der Passphrase über Windows-DPAPI und ausdrücklich markierter Demomodus.
- Vorbereitete Gegnerquelle: Sie bleibt ausgeblendet, solange keine zuverlässige Datenquelle bestätigt ist.

## Stand dieser Ablage

Dieses Repository enthält Dokumentation und Quellcode der Version **0.1.0-alpha**. Der Anwendungscode einschließlich Tests und Windows-Startern liegt unter [citizen-hud](citizen-hud/). Die [Einrichtungsanleitung für den Quellcode](docs/entwicklung.md) beschreibt Node.js, npm-Abhängigkeiten und das separat benötigte SDK.

Laufzeitdateien, installierte Abhängigkeiten, das fremde SDK und persönliche Windows-Verknüpfungen werden nicht mit versioniert. Ein fertiges Binärpaket wird mit diesem Quellcodestand nicht veröffentlicht.

Sechs automatisierte Tests mit simuliertem gRPC-Spieldienst und eine Sichtprüfung der Weboberfläche sind bestanden. Die Prüfung mit laufendem Star Citizen, OBS und parallelem Viewer steht noch aus. Einzelheiten und Grenzen stehen im [Prüfstand](docs/pruefstand.md).

## Quellen

- [Offizielles Star Citizen SDK](https://github.com/cig-oss/starcitizen-sdk)
- [RSI API-Referenz](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
- [Protocol Buffers](https://protobuf.dev/)

Die lokal verwendeten SDK-Dateien und der unveränderte Viewer behalten ihre jeweiligen Lizenzbedingungen und Hinweise. Die Dokumentation beschreibt die lokale Arbeitskopie; sie erteilt keine zusätzlichen Rechte an SDK, Viewer oder Spielgrafiken.
