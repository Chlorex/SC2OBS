# Windows-Paket installieren – 0.1.0-alpha

## Voraussetzungen

Windows 10 oder 11 auf einem x64-PC, ein Browser und OBS. Der CIG Telemetry Viewer benötigt WebView2. Eine separate Node.js-, npm- oder SDK-Installation ist nicht erforderlich. Star Citizen muss die zum enthaltenen SDK 5.0.4 passende Telemetrie bereitstellen; die Live-Kompatibilität ist noch zu prüfen.

## Download und Start

1. Den [Release v0.1.0-alpha](https://github.com/Chlorex/SC-OBS-Plugin/releases/tag/v0.1.0-alpha) öffnen.
2. Unter Assets **SC-OBS-Plugin-0.1.0-alpha-win-x64.zip** herunterladen. Die automatisch erzeugten „Source code“-Archive sind keine Windows-Anwendung.
3. Das vollständige ZIP in einen beschreibbaren Ordner entpacken. Nicht direkt aus der ZIP-Ansicht starten.
4. **CitizenHUD.exe** doppelklicken. Einrichtungsfenster und Viewer öffnen sich gemeinsam.
5. Die Telemetrie-Passphrase im Begleitprogramm sowie einmalig separat im Viewer hinterlegen. Die Schritte im Spiel stehen in der [Bedienung](bedienung.md).

Die Programmdateien sind nicht digital signiert. Der Release ist ausdrücklich eine Alpha-Version mit den im [Prüfstand](pruefstand.md) genannten Grenzen.

## Inhalt des ZIP

- **CitizenHUD.exe:** Anwendung mit eingebetteter Node.js-Laufzeit, Abhängigkeiten, HUD-Webseiten und SDK-Deskriptor.
- **viewer/telemetry-viewer.exe:** unveränderte Referenzanwendung von CIG.
- **LIESMICH.txt:** Kurzanleitung und Informationen zur lokalen Datenverarbeitung.
- **VERSION.json:** Versionen und Komponentenübersicht.
- **SHA256SUMS.txt:** Prüfsummen der beiden Programmdateien.
- **licenses/:** Hinweise und Lizenztexte von Node.js, CIG und den npm-Komponenten.

Neben dem ZIP steht im Release eine SHA256SUMS-Datei zur Kontrolle des Downloads bereit. Das Paket enthält keine persönlichen Einstellungen oder Passphrasen und keine losen Anwendungsquellcode-Dateien.

## Beenden und Entfernen

Im Einrichtungsfenster **Begleitprogramm beenden** wählen und den Viewer separat schließen. Das Schließen des Einrichtungsfensters allein beendet den Hintergrunddienst nicht. Ein erneuter Doppelklick auf CitizenHUD.exe öffnet das Fenster des vorhandenen Empfängers wieder.

Nach dem Beenden kann der entpackte Programmordner gelöscht werden. Persönliche Einstellungen bleiben unter **%LOCALAPPDATA%\CitizenHUD**, bis dieser Ordner entfernt wird. Der Viewer verwaltet seine Einstellungen unabhängig.
