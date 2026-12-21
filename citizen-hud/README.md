# Citizen HUD – lokales OBS-Begleitprogramm

**Version 0.1.0-alpha** · [Projektdokumentation auf GitHub](https://github.com/Chlorex/SC-OBS-Plugin)

Für einen frischen Quellcode-Checkout zuerst die [Entwicklungsanleitung](https://github.com/Chlorex/SC-OBS-Plugin/blob/main/docs/entwicklung.md) verwenden: SDK separat entpacken, Node.js installieren und `npm ci --ignore-scripts` ausführen. Die folgenden Hinweise zur mitgelieferten Laufzeit beziehen sich auf das eingerichtete lokale Anwendungspaket; Laufzeit und installierte Abhängigkeiten sind nicht im Repository enthalten.

Inoffizielles, von CIG unabhängiges Begleitprogramm für Star Citizen SDK 5.0.4. Der vorhandene SDK-Ordner bleibt unverändert. Kein Eingriff in Spielprozesse, keine Spielaktionen.

## Starten

Im übergeordneten API-Ordner **Citizen HUD starten.lnk** doppelklicken. Alternativ **Start-HUD.vbs** in diesem Ordner öffnen. Die Verknüpfung startet den lokalen Empfänger, das Einrichtungsfenster und den vorhandenen Telemetry Viewer mit `--connect`. Ein bereits laufender Viewer wird nicht erneut geöffnet.

Die mitgelieferte Node-Laufzeit und Abhängigkeiten sind bereits enthalten. Keine Installation mit npm erforderlich. Die Ordner `citizen-hud` und `starcitizen-sdk-sc-5.0.4` müssen nebeneinander liegen. Die Verknüpfung nach einem Umzug des API-Ordners neu erstellen; Start-HUD.vbs funktioniert weiterhin relativ zu seinem Ordner.

1. Im Spiel unter **Options → Comms, FOIP, VR & Head Tracking → Game Telemetry** die Telemetrie aktivieren.
2. **Game Telemetry Passphrase** kopieren und im Einrichtungsfenster eingeben. Die Option zur Speicherung verwendet Windows-DPAPI für dein Windows-Konto. Ohne diese Option bleibt die Passphrase nur für die aktuelle Laufzeit gespeichert; eine früher gespeicherte Passphrase wird entfernt.
3. Im Telemetry Viewer separat einmal dieselbe Passphrase hinterlegen; Spieladresse **127.0.0.1:2942**. Der Viewer verwaltet seine Einstellungen selbst.
4. Den Viewer auf den zweiten Bildschirm verschieben, zum Beispiel mit **Windows + Umschalt + Pfeil rechts/links**.
5. In OBS je Instrument eine **Browserquelle** anlegen, **480 × 180** einstellen und die passende Adresse aus dem Einrichtungsfenster einfügen. Jede Quelle lässt sich unabhängig verschieben und skalieren.

| Instrument | OBS-Adresse |
|---|---|
| Schilde | http://127.0.0.1:29420/overlay?widget=shields |
| Geschwindigkeit | http://127.0.0.1:29420/overlay?widget=speed |
| Gesundheit / Schiffszustand | http://127.0.0.1:29420/overlay?widget=health |
| Verbleibende Gegner | http://127.0.0.1:29420/overlay?widget=enemies |

In mehreren OBS-Szenen möglichst die vorhandene Quelle wiederverwenden. Der Hintergrund der Seiten ist transparent. Ein dunkles, leicht durchsichtiges HUD-Panel hält die Zahlen vor hellem Spielbild lesbar.

## Anzeigeverhalten

- Beim Steuern eines Raumschiffs: Schiffszustand. Zu Fuß, in EVA, als Passagier und im Turm: Spielergesundheit.
- Schilde als Gesamtwert in Prozent; Geschwindigkeit in m/s. Nur vorhandene aktuelle Fahrzeugwerte erscheinen.
- Ein Rückgang der Schilde oder Gesundheit erzeugt einen kurzen roten Impuls an der jeweiligen Anzeige. Beim Spieler gehören Sturz- und Umgebungsschaden dazu. Es wird kein einzelner Schusstrefferzähler behauptet.
- Impulse werden auf höchstens einen Beginn pro 350 ms gebündelt. Sitzwechsel, Lebensereignisse und Wiederverbindungen setzen Vergleichswerte zurück.
- Nach zwei Sekunden ohne neue Frame-Sequenz verschwinden Werte. Null Prozent und 0 m/s sind gültige Werte und werden angezeigt.
- Die **Gegnerquelle bleibt derzeit transparent**: Das SDK liefert keine eigene Gegnerzahl. Noch kein Missionszieltext wurde im Live-Spiel als zuverlässige Datenquelle bestätigt. Missionsziel-Zähler werden nicht als Gegnerzahl ausgegeben.

## Demo, Beenden und Fehler

**Demodaten anzeigen** zeigt klar mit **DEMO** markierte Daten und wechselt alle zehn Sekunden zwischen Schiff und FPS. Die Demo trennt die Spielverbindung. Zum Beenden der Demo die echte Verbindung erneut herstellen oder **Verbindung trennen** wählen.

**Begleitprogramm beenden** stoppt Empfänger und OBS-Datenversorgung. Das Schließen des Einrichtungsfensters allein beendet den Hintergrundprozess nicht. Der Telemetry Viewer läuft unabhängig weiter und wird separat geschlossen. Die gemeinsame Verknüpfung öffnet das Einrichtungsfenster eines bereits laufenden Empfängers erneut.

Eine abgelehnte Passphrase wird nicht automatisch wiederholt: Neue Passphrase eingeben. Bei normalen Verbindungsabbrüchen versucht der Empfänger alle zwei Sekunden erneut zu verbinden. Das Start-/Warteverhalten des unveränderten CIG-Viewers kann davon abweichen; bei Bedarf dort nach Spielstart erneut verbinden.

Lokale Einstellungen und technische Logs: `%LOCALAPPDATA%\CitizenHUD`. `passphrase.dpapi` enthält ausschließlich den mit Windows-DPAPI geschützten Wert. `session.json` enthält einen lokalen Verwaltungsschlüssel und gehört nicht in OBS oder in einen Stream. Die Passphrase wird nie an die Overlay-Seiten übertragen oder in Logs geschrieben.

Wenn der Start scheitert, `error.log` im genannten Ordner prüfen. Port **29420** muss frei sein. Beide Dienste bleiben auf **127.0.0.1**; keine Firewallfreigabe erforderlich. Der CIG-Viewer benötigt WebView2.

## Technischer Aufbau und Prüfung

Node.js mit `@grpc/grpc-js` und `@grpc/proto-loader` liest die unveränderten lokalen SDK-Protobuf-Schemas. Ein gemeinsamer Zustand versorgt die OBS-Seiten über Server-Sent Events. Das Einrichtungsfenster wird bevorzugt als Edge-Appfenster, sonst im Standardbrowser geöffnet. Die portable Node-Laufzeit ersetzt die ursprünglich erwogene Rust/Tauri-Buildumgebung, die auf diesem Rechner nicht vorhanden war.

Automatisierte Prüfung aus diesem Ordner:

```powershell
.\runtime\node.exe --test test/*.test.mjs
```

Die Tests decken Zustandswechsel, Schaden, Wiederverbindung, veraltete Daten, Nullwerte und fehlende Werte ab. Ein lokaler gRPC-Testserver verwendet die tatsächlichen SDK-Schemas und prüft Authentifizierung, Protobuf-Übertragung, HTTP/SSE-Ausgabe, DPAPI-Speicherung und Wiederherstellung sowie Demo und Herunterfahren.

**Noch offen ist die Live-Prüfung mit Star Citizen und OBS:** Feldverfügbarkeit je Sitz, gleichzeitiger Betrieb mit dem Viewer, Schildänderungen durch Systemumschaltung, tatsächliche Verzögerung/Last und Missionszieltexte. Ein Schildrückgang kann auch durch Energie-/Systemwechsel entstehen. Die vorhandene Projektiltreffer-Anzeige des SDK wird deshalb noch nicht als bestätigtes Filterkriterium verwendet.

## Komponenten und Hinweise

Die Anwendung verwendet eigene, generische HUD-Grafik ohne CIG-Logos oder kopierte Spielgrafiken. Die referenzierten SDK-Dateien und der unveränderte Viewer unterliegen der vorhandenen `../starcitizen-sdk-sc-5.0.4/LICENSE` sowie den dort enthaltenen Hinweisen. Node-Lizenz: `runtime/LICENSE-Node.txt`. Weitere Paketlizenzen liegen in den jeweiligen Verzeichnissen unter `node_modules`. Siehe auch `THIRD_PARTY.md`.
