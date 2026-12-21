# Prüfstand und Einschränkungen – 0.1.0-alpha

## Bestanden

Die sechs automatisierten Tests bestehen auch mit der mitgelieferten Node-Laufzeit:

1. Reale gRPC-/Protobuf-Übertragung gegen einen simulierten Spieldienst, Metadaten-Authentifizierung, HTTP/SSE-Ausgabe, fehlende optionale Werte, Demo und Herunterfahren. Zusätzlich: geschützte DPAPI-Speicherung und erfolgreiche Wiederverbindung nach Programmneustart mit der wiederhergestellten Passphrase.
2. Wechsel zwischen Spieler- und Schiffsgesundheit einschließlich gültiger Nullwerte.
3. Schadensimpulse bei Wertverlust; Heilung und Rollenwechsel erzeugen keinen falschen Impuls.
4. Veraltete Daten, Wiederverbindung, Respawn und Fahrzeugwechsel erzeugen keine falschen Schadensimpulse.
5. Fehlender Schiffszustand bleibt verborgen; Missionsziel-Zähler werden nicht als Gegnerzahl ausgegeben.
6. Wiederholte Frame-Sequenzen halten alte Werte nicht künstlich aktuell.

Außerdem geprüft: Empfängerstart über PowerShell, Einrichtungsoberfläche, HUD-Vorschau und sichtbarer Wechsel zwischen FPS- und Schiffsdemo im Browser.

Testaufruf in der lokalen Anwendung:

```powershell
.\runtime\node.exe --test test/*.test.mjs
```

## Noch nicht bestätigt

| Prüfung | Erwartetes Ergebnis |
|---|---|
| Echte Telemetrie in FPS, Pilotensitz, EVA, Passagiersitz und Turm | Passende Gesundheitsquelle; fehlende Fahrzeugwerte ausgeblendet |
| Star Citizen und OBS während einer Sitzung | Werte stimmen mit dem Spiel überein; alle Quellen frei platzierbar |
| Viewer und Begleitprogramm gleichzeitig | Beide empfangen Daten ohne störende Last oder Verzögerung |
| Schaden und Schild-/Energiesystemwechsel | Impulsverhalten und mögliche Fehlinterpretationen bewerten |
| Sitzwechsel, Respawn, Schiffswechsel und Spielende | Keine alten Werte oder falschen Schadensimpulse |
| Gemeinsame Windows-Verknüpfung | Begleitprogramm und Viewer werden gemeinsam geöffnet |
| Echte Missionszieltexte | Prüfen, ob eine Gegnerzahl überhaupt zuverlässig ableitbar ist |

Der automatisierte Aufruf der gemeinsamen Windows-Verknüpfung wurde in der Entwicklungsumgebung durch eine Freigabeprüfung blockiert. Der vollständige gemeinsame Start ist deshalb einmalig per Doppelklick zu prüfen. Das ist keine bestätigte Fehlfunktion des Starters.

## Bekannte Einschränkungen

- **Gegnerzahl:** Kein eigener SDK-Zähler vorhanden. Noch kein Live-Missionsformat ist bestätigt. Die vorbereitete OBS-Quelle bleibt vollständig ausgeblendet.
- **Mining und Salvage:** Die Modi sind im SDK erkennbar. Eigene Felder für Erzanteile, Gesteinsinstabilität, RMC-Menge oder Frachtbestand sind im untersuchten Schema nicht vorhanden.
- **Schaden:** Ein Gesundheits- oder Schildrückgang beweist keinen Schusstreffer. Die Anzeige zeigt Wertverluste; beim Spieler gehören Sturz- und Umgebungsschaden dazu.
- **Schiffszustand:** Optionaler Gesamtwert des SDK, keine vollständige Komponenten- oder Schadenskarte.
- **Viewer:** Speichert Verbindungseinstellungen unabhängig vom Begleitprogramm. Sein Wiederverbindungsverhalten kann abweichen; nach Spielstart gegebenenfalls manuell verbinden.
- **SDK-Kompatibilität:** Die Anwendung liest die lokalen Schemas von SDK 5.0.4. Spätere SDK-/Spielpatches müssen erneut geprüft werden.
- **Paketierung:** Quellcode und Dokumentation sind enthalten; das fertige lokale Anwendungspaket mit Laufzeit und installierten Abhängigkeiten wird nicht mit versioniert. Einrichtung siehe [Entwicklungsanleitung](entwicklung.md).
