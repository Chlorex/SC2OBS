# SC-OBS-Plugin

**Version 0.1.0-alpha** · Windows 10/11 x64 · Star Citizen SDK 5.0.4

Citizen HUD bereitet Live-Telemetrie aus Star Citizen für einzelne OBS-Anzeigen auf. Der mitgelieferte unveränderte CIG Telemetry Viewer dient parallel als Dashboard auf einem zweiten Bildschirm. Spiel, Viewer und OBS laufen auf demselben PC.

Das Projekt ist ein eigenständiges Begleitprogramm mit OBS-Browserquellen, kein natives OBS-Plugin. Es ist inoffiziell, unabhängig von CIG/RSI und wird von diesen weder unterstützt noch empfohlen.

## Windows-Download

**[0.1.0-alpha herunterladen](https://github.com/Chlorex/SC-OBS-Plugin/releases/tag/v0.1.0-alpha)**

Unter Assets das Paket **SC-OBS-Plugin-0.1.0-alpha-win-x64.zip** wählen, vollständig entpacken und **CitizenHUD.exe** doppelklicken. Einrichtungsfenster und CIG Telemetry Viewer öffnen sich gemeinsam. Node.js, npm und das SDK müssen nicht separat installiert werden. Der Viewer benötigt das Windows-Systemmodul WebView2.

Die EXE ist ein nicht digital signierter Alpha-Build. Die ZIP-Datei enthält Lizenzhinweise und eine Kurzanleitung. GitHubs automatisch erzeugte „Source code“-Archive enthalten den Dokumentationsstand und sind kein startfähiges Windows-Paket.

## Dokumentation

- [Download und erster Start](docs/installation.md)
- [OBS-Adressen und Bedienung](docs/bedienung.md)
- [Technischer Aufbau und Datenregeln](docs/architektur.md)
- [Prüfstand und bekannte Einschränkungen](docs/pruefstand.md)
- [Änderungsprotokoll](CHANGELOG.md)

## Funktionsumfang

- Frei positionierbare OBS-Instrumente im Cockpit-/HUD-Stil für Schilde, Geschwindigkeit und Gesundheit.
- Schiffszustand beim Steuern eines Raumschiffs; Spielergesundheit zu Fuß, in EVA, als Passagier und im Turm.
- Kurzer Farbimpuls bei sinkenden Schild- oder Gesundheitswerten.
- Lokale Verarbeitung, optionale Passphrase-Speicherung per Windows-DPAPI und markierter Demomodus.
- Gegnerquelle vorbereitet, bis zur Bestätigung einer zuverlässigen Datenquelle ausgeblendet.

Die Tests bestehen auch mit der EXE aus dem frisch entpackten ZIP. Der gemeinsame Windows-Start mit Einrichtungsfenster und Viewer wurde geprüft. Die Live-Prüfung mit Star Citizen und OBS steht noch aus.

## Repository und Quellcode

Der aktuelle Branch und der Release-Tag enthalten Dokumentation. Der Anwendungscode wurde auf Wunsch aus dem aktuellen Repository-Stand entfernt und bleibt lokal für eine mögliche spätere Veröffentlichung erhalten. Frühere Quellcode-Commits bleiben in der Git-Historie vorhanden; es wurde keine Historie umgeschrieben.

## Quellen und Kontakt

- [Offizielles SDK](https://github.com/cig-oss/starcitizen-sdk)
- [RSI API-Referenz](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
- [Protocol Buffers](https://protobuf.dev/)
- [Support und Datenschutzkontakt](https://github.com/Chlorex/SC-OBS-Plugin/issues)

SDK, Viewer und Drittkomponenten behalten ihre jeweiligen Lizenzbedingungen. Vollständige Hinweise liegen dem ZIP bei. Keine Passphrasen, Verwaltungsschlüssel oder persönlichen Telemetriedaten in Issues veröffentlichen.
