# Entwicklung – 0.7.0-beta

Der aktuelle SCDDB-Quelltext steht unter [app](../app). Dieses Repository enthält keine SDK-Dateien, Protobuf-Schemas, CIG-Feldkataloge, erzeugten SDK-Kataloge oder echten Spieltelemetriedaten. Das SDK bleibt außerhalb des Repositorys.

## Voraussetzungen

- Windows 10/11 x64 für DPAPI-Tests und die native Anwendung.
- Node.js 24 und npm für Entwicklung und Tests.
- Das separat bereitgestellte offizielle Star Citizen SDK **5.0.4**. Die Umgebungsvariable `SCDDB_SDK_DIR` zeigt auf dessen Wurzelverzeichnis mit `crates/sc-telemetry-proto/proto`, `crates/sc-field-catalog/fields.toml` und den ursprünglichen Lizenzdateien.
- .NET Framework 4.8 und Microsoft Edge WebView2 Runtime für das Windows-Fenster.

SDK und zugehörige Bedingungen: [offizielles Repository](https://github.com/cig-oss/starcitizen-sdk). SDK-Dateien werden nicht in dieses Git-Repository kopiert. Ein alternativ automatisch erkannter Speicherort ist `../starcitizen-sdk-sc-5.0.4` neben dem geklonten Repository.

## Installation und Start aus dem Quelltext

Im Repository-Verzeichnis in PowerShell:

```powershell
$env:SCDDB_SDK_DIR = 'D:\SDKs\starcitizen-sdk-sc-5.0.4'
npm ci --prefix app
npm ci --prefix app/tools/release-builder
npm --prefix app start
```

Das npm-Startskript erzeugt zuerst den lokalen Katalog. Danach steht die Einrichtung unter http://127.0.0.1:29420/ bereit. Die Startausgabe bzw. session.json im lokalen Datenordner enthält den Einrichtungslink mit Verwaltungsschlüssel. Den Schlüssel nicht veröffentlichen. Das Dashboard steht unter `/dashboard` bereit. Ein natives Anwendungsfenster benötigt den Windows-Build.

Der Generator schreibt `app/catalog.json` und `.cache/datenkatalog.md`. Beide sind von Git ausgeschlossen. Darin enthaltene SDK-Feldbezeichnungen und Beschreibungen werden nur lokal aus dem externen SDK gelesen. Quelldateien und Generator enthalten die eigene Anwendungslogik und notwendige API-Bezeichner, keine mitgelieferten SDK-Schemas.

## Tests

```powershell
npm --prefix app test
```

20 Tests einschließlich gRPC, DPAPI, Einstellungen, Quell-IDs, Dashboard-Sperren, Raster, Kurven und Übersetzungsabdeckung. Der Testkatalog wird vorher lokal erzeugt. Die Integrationstests nutzen einen lokalen Mock-Dienst und eigene temporäre Datenverzeichnisse.

## Windows-Programm bauen

```powershell
node tools/bootstrap-windows.mjs
node tools/build-windows.mjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File tools/test-desktop.ps1
```

Der Bootstrap lädt die offizielle Node.js-Version **24.24.0** und Microsoft WebView2 **1.0.4402.50** nach `.cache`, mit Prüfsummenprüfung. Er lädt kein Star-Citizen-SDK. Das SDK muss weiterhin über `SCDDB_SDK_DIR` bereitstehen. npm-Abhängigkeiten sind über Lockdateien festgelegt.

Ergebnis: `dist/SCDDB-0.7.0-beta-win-x64/`. Den gesamten Ordner zusammenlassen und `SCDDB.exe` starten. `SCDDB.Telemetry.exe` enthält die Laufzeit und den beim Build lokal erzeugten SDK-Deskriptor. Für selbst weitergegebene Binärpakete werden die erforderlichen Lizenzhinweise aus dem externen SDK in den Ausgabeordner übernommen; dieser Ordner wird nicht ins Git aufgenommen. Die Anwendung ist nicht digital signiert.

## Aufbau

| Pfad | Inhalt |
|---|---|
| app/server.mjs | Lokaler gRPC-/HTTP-/SSE-Dienst |
| app/settings.mjs | Validierte, lokal gespeicherte Darstellungsprofile und Dashboard-Layout |
| app/state.mjs, app/catalog.mjs | Zustandsverwaltung und Aufbereitung |
| app/public | Einrichtung, OBS-Renderer, Dashboard, Sprachen und eigene Branding-Dateien |
| app/desktop | C#-Fenster, WebView2, Tray und Dashboard-Fenster |
| app/test | Automatisierte Tests |
| app/tools | Eigener Kataloggenerator und festgelegte Build-Abhängigkeiten |
| tools | Windows-Bootstrap, Build und native Prüfungen |

## Daten und Zugangsdaten

Node-Abhängigkeiten, Build-Ausgaben, SDK-Verzeichnisse, Protobuf-Dateien, erzeugte Kataloge, Passphrasen, Sitzungsschlüssel, Einstellungen und Logs sind von Git ausgeschlossen. Eigene lokale Testpfade können mit `SCDDB_DATA`, `SCDDB_PORT` und `SCDDB_GAME_ENDPOINT` gesetzt werden. Bestehende `CITIZEN_HUD_*`-Variablen bleiben aus Kompatibilitätsgründen unterstützt.

Das Hochladen des Anwendungsquelltexts ändert die Lizenzen externer Komponenten nicht. Deren Bedingungen und Hinweise werden bei einer Weitergabe der jeweiligen Komponenten weiterhin benötigt. Es wurde keine zusätzliche pauschale Lizenz für fremde SDK-Materialien vergeben.
