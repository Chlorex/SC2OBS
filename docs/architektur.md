# Technischer Aufbau – 0.1.0-alpha

## Datenwege

```mermaid
flowchart TD
    Game[Star Citizen: lokaler Telemetriedienst] -->|gRPC / Protobuf| Viewer[CIG Telemetry Viewer]
    Viewer --> Monitor[Dashboard auf dem zweiten Bildschirm]
    Game -->|gRPC / Protobuf| Receiver[Citizen HUD: lokaler Empfänger]
    Receiver --> State[Gemeinsamer Zustand und Schadenserkennung]
    State -->|Server-Sent Events| Shields[OBS: Schilde]
    State -->|Server-Sent Events| Speed[OBS: Geschwindigkeit]
    State -->|Server-Sent Events| Health[OBS: Gesundheit]
    State -->|Server-Sent Events| Enemies[OBS: Gegnerquelle, derzeit ausgeblendet]
```

Der unveränderte Viewer und das OBS-Begleitprogramm verbinden sich unabhängig mit demselben Spieldienst. Die OBS-Anzeigen benötigen kein geöffnetes Viewer-Fenster. Der gleichzeitige Betrieb ist noch im Spiel zu prüfen.

## Lokale Komponenten

| Komponente | Aufgabe |
|---|---|
| Node.js | Installierte Laufzeit oder optionale portable Laufzeit für den lokalen Empfänger |
| `@grpc/grpc-js` | Verbindung mit dem Telemetriedienst |
| `@grpc/proto-loader` | Laden der unveränderten SDK-Protobuf-Schemas |
| `state.mjs` | Datenverfügbarkeit, Gesundheitsquelle, Vergleichswerte und Schadensimpulse |
| `server.mjs` | gRPC, HTTP, Ereignisstrom, Verwaltung und DPAPI-Speicherung |
| `public/` | Einrichtungsfenster und OBS-Instrumente |
| `Start-HUD.ps1` / `Start-HUD.vbs` | Gemeinsamer Start und Wiederöffnen des Einrichtungsfensters |

Die ursprünglich erwogene Rust/Tauri-Variante wurde durch Node.js ersetzt, weil auf dem Arbeitsplatz keine Rust-Buildumgebung vorhanden war. Einrichtungsfenster und Instrumente verwenden HTML, CSS und JavaScript. Das Fenster öffnet bevorzugt als Edge-Appfenster, sonst im Standardbrowser.

## Verbindung und Datenregeln

- Spieladresse: `127.0.0.1:2942`. Jede gRPC-Verbindung sendet `authorization: Bearer <passphrase>`.
- Lokaler Webserver: `127.0.0.1:29420`. Die Anzeigen erhalten aufbereitete Werte über Server-Sent Events; sie öffnen keine eigene gRPC-Verbindung.
- Der Empfänger verwendet ausschließlich `TelemetryStream`. Er löst keine Spielaktionen aus.
- Normale Verbindungsabbrüche führen nach zwei Sekunden zu einem neuen Verbindungsversuch. Eine abgelehnte Passphrase muss neu eingegeben werden.
- Eine wiederholte Frame-Sequenz gilt nicht als neue Telemetrie. Nach zwei Sekunden ohne neue Sequenz werden Instrumentwerte ausgeblendet.
- Optionale fehlende Werte bleiben fehlend. Null Prozent und 0 m/s sind gültige Werte.
- Beim Steuern eines Raumschiffs wird der optionale Schiffszustand verwendet. In den übrigen vereinbarten Situationen erscheint die Spielergesundheit.

## Schadenserkennung

Ein Rückgang der Schilde erzeugt einen Impuls an der Schildanzeige. Ein Rückgang der jeweils angezeigten Gesundheit erzeugt einen Impuls an der Gesundheitsanzeige. Beim Spieler gehören Stürze und Umgebungsschaden dazu. Ein Impuls beginnt höchstens alle 350 ms.

Sitz-/Kontextwechsel, Lebensereignisse, neue Verbindungen und längere Datenlücken setzen die Vergleichswerte zurück. So werden Unterschiede zwischen alten und neuen Daten nicht als Schaden gewertet.

Der SDK-Zustand `VehicleAnnunciator.hit` ist noch nicht praktisch verifiziert und wird nicht als Filter verwendet. Schildrückgänge durch Systemumschaltungen können deshalb ebenfalls einen Impuls auslösen. Mehrere Treffer zwischen zwei Frames können nicht einzeln rekonstruiert werden.

## Verwaltung und Speicherung

Die Telemetrie-Passphrase bleibt im Empfänger und wird nicht an OBS-Seiten oder Logs weitergegeben. Optionale Speicherung erfolgt mit Windows-DPAPI für das aktuelle Windows-Konto. Die separate CIG-Viewer-Anwendung verwaltet ihre Passphrase selbst.

Verwaltungsaktionen benötigen einen bei jedem Programmstart neu erzeugten lokalen Schlüssel. Dieser wird beim Öffnen des Einrichtungsfensters übernommen und gehört nicht in eine OBS-Adresse. Browseranfragen werden auf passenden Host und bei Verwaltungsaktionen zusätzlich auf Origin und Verwaltungsschlüssel geprüft.

Beide Verbindungen bleiben lokal. Eine Cloud-Anbindung, ein zweiter Streaming-PC, Spielsteuerung und Sitzungsaufzeichnung gehören nicht zu dieser Version.
