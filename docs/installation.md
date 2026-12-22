# Installation – 0.5.0-alpha

Projektquelle: **[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

1. Im [Release 0.5.0-alpha](https://github.com/Chlorex/SC2OBS/releases/tag/v0.5.0-alpha) das ZIP mit **win-x64** im Dateinamen herunterladen.
2. Vollständig entpacken, nicht aus der ZIP-Ansicht starten.
3. **SC2OBS.exe** doppelklicken. Es öffnen sich das eigene Windows-Fenster und ein SC2OBS-Symbol im Systemtray.
4. Im Spiel **Options → Comms, FOIP, VR & Head Tracking → Game Telemetry** aktivieren und die dortige Passphrase in SC2OBS einfügen. Game Telemetry Actions wird nicht benötigt.
5. Für Leistungs- und Netzwerkwerte zusätzlich **Game Telemetry Debug Info** aktivieren.
6. Im Katalog Kategorie, Instrument und Farbstil auswählen, Link kopieren und in OBS als Browserquelle mit **480 × 180** einfügen.

Windows 10/11 x64, .NET Framework 4.8 und Microsoft Edge WebView2 Runtime sind erforderlich. Das Fenster nutzt WebView2; Node.js und der SDK-Deskriptor sind eingebettet. Der komplette Paketinhalt einschließlich DLL-Dateien muss zusammenbleiben. Die EXE ist nicht digital signiert; es handelt sich um eine Alpha-Version.

Vor einem Versionswechsel die vorherige Anwendung über „Begleitprogramm beenden“ oder „Schließen“ im Tray beenden. Beim Fenster-X erscheint die Auswahl Beenden / Im Tray weiterlaufen / Abbrechen. Im Tray laufen die OBS-Daten weiter; beim Beenden werden sie gestoppt. Ein erneuter Start derselben Version öffnet das vorhandene Fenster.

Fehlt WebView2, zeigt SC2OBS einen Hinweis an. Die Runtime gibt es [direkt bei Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/). [.NET Framework 4.8](https://dotnet.microsoft.com/download/dotnet-framework/net48) wird nur benötigt, wenn es auf dem System fehlt.

Die geschützte Passphrase bleibt im bestehenden Datenordner. Das neue Fenster verwendet ein eigenes WebView2-Profil; Instrument- und Farbwahl aus dem früheren Edge-Fenster müssen gegebenenfalls neu ausgewählt werden.

Das Paket enthält SC2OBS.exe, den automatisch gestarteten Dienst SC2OBS.Telemetry.exe, WebView2-DLLs, Kurzanleitung, DATENKATALOG.md, VERSION.json, SHA256SUMS.txt und erforderliche Drittanbieter-Lizenzhinweise. Persönliche Einstellungen und lose Anwendungsquellcode-Dateien werden nicht mitgeliefert.

Nach dem Update können bestehende OBS-Links weiterverwendet werden. Für andere Transparenz oder eine neue Kurvenwahl den Link in SC2OBS erneut kopieren und in der OBS-Browserquelle ersetzen. Links ohne Transparenzparameter verwenden 50 %.
