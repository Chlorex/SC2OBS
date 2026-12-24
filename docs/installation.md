# Installation – 0.8.4-beta

Für den Quelltext **0.8.4-beta** gilt die [Entwicklungsanleitung](entwicklung.md). Die folgende Anleitung bezieht sich auf das Binärpaket 0.8.4-beta.

Projektquelle: <a href="https://www.Projekt1492.de"><img src="../assets/projekt1492.jpeg" alt="Projekt1492 Logo" width="32" height="32"> www.Projekt1492.de</a>

1. Im [Release 0.8.4-beta](https://github.com/Chlorex/SCDDB/releases/tag/v0.8.4-beta) das Windows-x64-ZIP laden.
2. Die bisherige Anwendung vollständig beenden, einschließlich Tray.
3. Das gesamte ZIP entpacken und **SCDDB.exe** starten. Alle EXE-, DLL- und Konfigurationsdateien zusammenlassen.
4. Bei Bedarf oben DE / EN / FR auswählen.
5. Im Spiel unter **Options → Comms, FOIP, VR & Head Tracking → Game Telemetry** aktivieren und die Passphrase eingeben. Game Telemetry Actions wird nicht benötigt. Für Debugwerte zusätzlich Game Telemetry Debug Info aktivieren.
6. Instrument auswählen und den festen OBS-Link einmal als Browserquelle mit 480 × 180 einfügen oder über den Dashboard-Button ein Browser-/Anwendungsfenster öffnen.

Windows 10/11 x64, **.NET Framework 4.8** und **Microsoft Edge WebView2 Runtime** sind erforderlich. Beides ist auf aktuellen Windows-Systemen üblicherweise vorhanden. [WebView2](https://developer.microsoft.com/microsoft-edge/webview2/) und [.NET Framework 4.8](https://dotnet.microsoft.com/download/dotnet-framework/net48) bei Bedarf direkt bei Microsoft beziehen. Die Anwendung ist nicht signiert und wird als Alpha bereitgestellt.

## Übernahme bestehender Daten

Neuer Datenordner: **%LOCALAPPDATA%\SCDDB**. Fehlende passphrase.dpapi, display-settings.json und language.txt werden bei Bedarf aus dem früheren Ordner CitizenHUD kopiert. Ein vorhandenes altes WebView2-Profil kann weiterverwendet werden, um lokale Designer-Präferenzen zu übernehmen. Die bisherigen Dateien werden nicht gelöscht. Passphrasen bleiben mit Windows-DPAPI an das jeweilige Windows-Konto gebunden.

Neue Quellen-IDs stehen in display-settings.json und bleiben über Updates erhalten. Den Datenordner beibehalten. Vorhandene feldbasierte OBS-Links folgen dem passenden Standardprofil, sobald es in SCDDB gespeichert wurde; Details unter [OBS-Quellen](overlay.md).

## Beenden

Beim Fenster-X der Hauptanwendung zwischen Beenden, Weiterlaufen im Tray und Abbrechen wählen. Im Tray bleiben OBS-Daten aktiv. Schließen im Tray beendet Anwendung, Dashboard-Fenster und Telemetriedienst. Ein Dashboard-Fenster allein kann unabhängig geschlossen werden.

Im Paket liegen deutsche, englische und französische Kurzanleitungen sowie Datenkatalog, Dashboard-/Overlay-Hilfe und Lizenztexte. Es werden keine persönlichen Einstellungen oder losen Anwendungsquellcode-Dateien ausgeliefert.
