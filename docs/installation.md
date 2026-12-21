# Installation – 0.2.0-alpha

Projektquelle: **[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

1. Im [Release 0.2.0-alpha](https://github.com/Chlorex/SC-OBS-Plugin/releases/tag/v0.2.0-alpha) das ZIP mit **win-x64** im Dateinamen herunterladen.
2. Vollständig entpacken, nicht aus der ZIP-Ansicht starten.
3. **CitizenHUD.exe** doppelklicken. Es öffnet sich ausschließlich das eigene Einrichtungsfenster.
4. Im Spiel **Options → Comms, FOIP, VR & Head Tracking → Game Telemetry** aktivieren und die dortige Passphrase in Citizen HUD einfügen. Game Telemetry Actions wird nicht benötigt.
5. Für Leistungs- und Netzwerkwerte zusätzlich **Game Telemetry Debug Info** aktivieren.
6. Im Katalog Kategorie, Instrument und Farbstil auswählen, Link kopieren und in OBS als Browserquelle mit **480 × 180** einfügen.

Windows 10/11 x64 und ein Browser sind erforderlich; bevorzugt öffnet Citizen HUD als Edge-Appfenster. Node.js, npm und SDK sind eingebettet. Die EXE ist nicht digital signiert; es handelt sich um eine Alpha-Version.

Vor einem Versionswechsel die vorherige Anwendung im Einrichtungsfenster beenden. Das Schließen des Fensters allein stoppt den Hintergrunddienst nicht. Ein bereits laufender Empfänger derselben Version wird wiederverwendet.

Das Paket enthält CitizenHUD.exe, Kurzanleitung, DATENKATALOG.md, VERSION.json, SHA256SUMS.txt und erforderliche Drittanbieter-Lizenzhinweise. Keine zusätzlichen Programme, persönlichen Einstellungen oder losen Anwendungsquellcode-Dateien werden mitgeliefert.
