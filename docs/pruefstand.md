# Prüfstand und Einschränkungen – 0.1.0-alpha

## Bestanden

Sechs automatisierte Tests bestehen sowohl mit der lokalen Anwendung als auch mit **CitizenHUD.exe aus dem frisch entpackten ZIP**:

1. gRPC-/Protobuf-Übertragung gegen einen simulierten Spieldienst, Metadaten-Authentifizierung, HTTP/SSE-Ausgabe, fehlende optionale Werte, Demo und Herunterfahren; zusätzlich DPAPI-Speicherung und Wiederherstellung nach Programmneustart.
2. Wechsel zwischen Spieler- und Schiffsgesundheit einschließlich gültiger Nullwerte.
3. Schadensimpulse bei Wertverlust; Heilung und Rollenwechsel erzeugen keinen falschen Impuls.
4. Veraltete Daten, Wiederverbindung, Respawn und Fahrzeugwechsel erzeugen keine falschen Schadensimpulse.
5. Fehlender Schiffszustand bleibt verborgen; Missionsziel-Zähler werden nicht als Gegnerzahl ausgegeben.
6. Wiederholte Frame-Sequenzen halten alte Werte nicht künstlich aktuell.

Zusätzlich geprüft: sichtbares Windows-Einrichtungsfenster, HUD-Vorschau und gemeinsamer Start von CitizenHUD.exe und dem mitgelieferten CIG Telemetry Viewer aus dem entpackten Release-Paket. Das ZIP enthält keine persönlichen Einstellungen oder lose Anwendungsquellcode-Dateien. Die beiden EXE-Dateien und das ZIP besitzen SHA256-Prüfsummen.

## Noch nicht bestätigt

| Prüfung | Erwartetes Ergebnis |
|---|---|
| Echte Telemetrie in FPS, Pilotensitz, EVA, Passagiersitz und Turm | Passende Gesundheitsquelle; fehlende Fahrzeugwerte ausgeblendet |
| Star Citizen und OBS während einer Sitzung | Werte stimmen mit dem Spiel überein; alle Quellen frei platzierbar |
| Viewer und Begleitprogramm gleichzeitig am Spieldienst | Beide empfangen Daten ohne störende Last oder Verzögerung |
| Schaden und Schild-/Energiesystemwechsel | Impulsverhalten und mögliche Fehlinterpretationen bewerten |
| Sitzwechsel, Respawn, Schiffswechsel und Spielende | Keine alten Werte oder falschen Schadensimpulse |
| Echte Missionszieltexte | Prüfen, ob eine Gegnerzahl zuverlässig ableitbar ist |

## Bekannte Einschränkungen

- **Gegnerzahl:** Kein eigener SDK-Zähler; noch kein Live-Missionsformat bestätigt. Die vorbereitete OBS-Quelle bleibt ausgeblendet.
- **Mining und Salvage:** Die Modi sind im SDK erkennbar. Eigene Felder für Erzanteile, Gesteinsinstabilität, RMC-Menge oder Frachtbestand fehlen im untersuchten Schema.
- **Schaden:** Ein Gesundheits- oder Schildrückgang beweist keinen Schusstreffer. Beim Spieler gehören Sturz- und Umgebungsschaden dazu.
- **Schiffszustand:** Optionaler Gesamtwert, keine vollständige Komponenten- oder Schadenskarte.
- **Viewer:** Verwaltet Verbindungseinstellungen unabhängig vom Begleitprogramm. Nach Spielstart gegebenenfalls manuell verbinden. WebView2 erforderlich.
- **SDK-Kompatibilität:** Eingebetteter Deskriptor von SDK 5.0.4; spätere Spiel-/SDK-Patches müssen erneut geprüft werden.
- **Plattform:** Windows 10/11 x64. Keine digitale Signatur für die eigene EXE; Alpha-Build.

Die noch offenen Live-Prüfungen werden durch die bestandenen simulierten Tests nicht ersetzt.
