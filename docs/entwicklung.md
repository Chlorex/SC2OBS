# Quellcode einrichten – 0.1.0-alpha

## Voraussetzungen

- Windows 10 oder 11 mit Windows PowerShell, Windows Script Host und Browser; bevorzugt Microsoft Edge.
- Node.js 22 oder neuer mit npm. Die lokale Arbeitskopie wurde mit Node.js 24 getestet.
- Git zum Klonen des Repositorys und Zugriff auf dieses Repository.
- Star Citizen mit zur SDK-Version passender Telemetrie. Die Live-Kompatibilität ist noch separat zu prüfen.
- Das offizielle **Star Citizen SDK 5.0.4** einschließlich Schemas und für den gemeinsamen Start `bin/telemetry-viewer.exe`. Den Viewer gibt es im SDK-Release-Paket; ein reines Quellcodearchiv muss die EXE nicht enthalten.

## Ordner einrichten

```powershell
git clone https://github.com/Chlorex/SC-OBS-Plugin.git
Set-Location SC-OBS-Plugin
```

Das offizielle SDK aus den [CIG-Releases](https://github.com/cig-oss/starcitizen-sdk/releases) separat in das Repository-Verzeichnis entpacken. Die bestehenden SDK-Dateien werden unverändert verwendet und nicht in dieses Repository kopiert.

```text
SC-OBS-Plugin/
├── README.md
├── docs/
├── citizen-hud/
│   ├── server.mjs
│   ├── state.mjs
│   ├── public/
│   ├── test/
│   ├── package.json
│   └── Start-HUD.vbs
└── starcitizen-sdk-sc-5.0.4/       separat entpacken; von Git ausgeschlossen
    ├── bin/telemetry-viewer.exe
    └── crates/sc-telemetry-proto/proto/sc/game/telemetry/v1/
        ├── api.proto
        └── types.proto
```

Der Ordnername und die relativen Pfade sind in dieser Alpha-Version fest vorgegeben. SDK-Lizenzbedingungen und Hinweise gelten unverändert.

## Abhängigkeiten und Tests

```powershell
Set-Location citizen-hud
npm ci --ignore-scripts
npm test
```

Die Lockdatei legt die Versionen fest. Die Tests benötigen die SDK-Schemas, aber weder eine Spielverbindung noch OBS. Der Integrationstest betreibt einen eigenen lokalen gRPC-Testdienst und einen getrennten Webserver. Unter Windows wird auch DPAPI geprüft. Port 29521 muss für den Test frei sein.

## Starten

`Start-HUD.vbs` im Explorer doppelklicken. Der Starter verwendet zuerst `runtime/node.exe`, falls diese optionale portable Laufzeit vorhanden ist; andernfalls nutzt er das installierte `node.exe` aus dem PATH. Anschließend öffnet er das Einrichtungsfenster und den vorhandenen SDK-Viewer.

Für eine gemeinsame Verknüpfung das Skript `Create-Shortcut.ps1` mit PowerShell ausführen. Es erstellt `Citizen HUD starten.lnk` im übergeordneten Repository-Ordner. Diese Datei enthält lokale Pfade und wird nicht versioniert. Nach Verschieben des Repositorys die Verknüpfung erneut erstellen.

Für die Entwicklung kann der Empfänger auch ohne Fenster und Viewer gestartet werden:

```powershell
npm start
```

Das Einrichtungsfenster mit Verwaltungsschlüssel anschließend über `Start-HUD.vbs` oder die gemeinsame Verknüpfung öffnen. Ein bereits laufender Empfänger wird wiederverwendet. Eine bloße Navigation zu `http://127.0.0.1:29420/` zeigt die Oberfläche, berechtigt aber nicht zu Verwaltungsaktionen.

Die einmalige Spieleinrichtung und OBS-Adressen stehen in der [Bedienungsanleitung](bedienung.md).

## Dateien und Einstellungen

- `server.mjs`: lokaler Webserver, gRPC-Empfang, Speicherung und Verwaltung.
- `state.mjs`: Instrumentwerte, Kontextwechsel und Schadensimpulse.
- `public/`: Einrichtung und transparente Instrumentseiten.
- `test/`: Zustands- und Integrationstests.
- `Start-HUD.ps1`, `Start-HUD.vbs`, `Create-Shortcut.ps1`: Windows-Start und lokale Verknüpfung.
- `package.json`, `package-lock.json`: Versionsstand und npm-Abhängigkeiten.

Persönliche Einstellungen liegen unter `%LOCALAPPDATA%\CitizenHUD`, nicht im Repository. Passphrase, Verwaltungsschlüssel, Logs, `node_modules`, SDK und Windows-Verknüpfungen dürfen nicht eingecheckt werden; passende Ausschlüsse sind in den `.gitignore`-Dateien enthalten.

## Komponentenrechte

Das Repository enthält den eigenen Anwendungscode, keine CIG-Spielgrafiken und keine Kopie des SDK oder des Viewers. Für das separat bezogene SDK und den Viewer gelten die offiziellen Lizenzbedingungen. npm-Abhängigkeiten behalten ihre jeweiligen Lizenzen. Eine eigene allgemeine Open-Source-Lizenz wird durch diese Quellcodeablage nicht festgelegt. Weitere Hinweise stehen in `citizen-hud/THIRD_PARTY.md`.
