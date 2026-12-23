# SCDDB – Star Citizen Data DashBoard

[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md)

<img src="assets/scddb-logo.png" alt="SCDDB Logo" width="240">

**Quelltext 0.8.2-beta · Windows 10/11 x64 · externes SDK 5.0.4**

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

SCDDB stellt Star-Citizen-Telemetrie als individuelles Dashboard und als frei positionierbare OBS-Browserquellen dar. Die Anwendung läuft lokal und ist unabhängig und inoffiziell. Bis Version 0.5 hieß das Projekt SC2OBS.

## Download

**[Windows-Release 0.8.2-beta](https://github.com/Chlorex/SCDDB/releases/tag/v0.8.2-beta)**

ZIP vollständig entpacken und **SCDDB.exe** starten. Alle Dateien zusammenlassen. Benötigt .NET Framework 4.8 und Microsoft Edge WebView2 Runtime. Node.js und der SDK-Deskriptor sind eingebettet. Die Anwendung ist nicht digital signiert.

## Quelltext 0.8.2-beta

Der aktuelle Anwendungsquelltext mit Weboberfläche, Dashboard, Sprachdateien, nativen Windows-Fenstern, Tests und Build-Skripten liegt unter [app](app). [Entwicklungs- und Build-Anleitung](docs/entwicklung.md).

**Cloud-Imperium-Daten sind nicht Bestandteil dieses Repositorys.** SDK, Protobuf-Schemas und Feldkatalog werden separat bereitgestellt. Mit SCDDB_SDK_DIR wird auf das externe SDK verwiesen; der benötigte Katalog wird ausschließlich lokal erzeugt und bleibt von Git ausgeschlossen. Die Instrumentenübersicht innerhalb der laufenden Anwendung bleibt verfügbar.

## Live-Einstellungen für OBS

Instrument auswählen und den festen Quellen-Link einmal als Browserquelle mit **480 × 180** einfügen. Änderungen an Farben, Transparenz und Verlauf werden automatisch übernommen. Auch bereits geladene Quellen müssen dafür nicht neu geladen werden.

Jedes Instrument besitzt ein eigenes Standardprofil. Ältere feldbasierte Links folgen diesem Profil, sobald es angelegt wurde. Mehrere alte Links desselben Instruments übernehmen dann dieselbe Darstellung. Für unabhängige Varianten lassen sich Dashboard-Kacheln mit eigenen Profilen anlegen und deren feste OBS-Links kopieren.

## Dashboard

Neben dem Verbindungsstatus **Dashboard öffnen** wählen. Eine Abfrage bietet **Im Browser öffnen**, **Als Anwendungsfenster öffnen** und **Abbrechen**.

- Kacheln hinzufügen und per Rechtsklick konfigurieren, sperren oder entfernen.
- Kacheln am Pfeilkreuz verschieben und an Rändern skalieren; Überlappungen werden verhindert.
- Je Tab ein Punktraster mit **10–100 px** Abstand; leere Tabs starten mit **4 × 4** leeren Plätzen.
- Kachelgrößen passen sich anteilig an Fenster und Vollbild an.
- Farben, Transparenz, Verlauf, Instrument und eigener Titel pro Kachel.
- Layout und Quellen-IDs bleiben nach Neustarts erhalten.
- Dashboard-Fenster schließen beendet den Telemetriedienst nicht.

## DE / EN / FR

Die Sprachwahl oben bei der Versionsnummer gilt für Einrichtung, Dashboard, Katalogbezeichnungen, Statuswerte, Zahlenformatierung, Tray und Windows-Dialoge. Spielinhalte, Namen, API-Datenpfade und die separat aufklappbare Originaldokumentation des SDK bleiben unverändert.

## Instrumente und Darstellung

- **210 Instrumente in 16 Kategorien**, aus allen 179 einfachen bzw. wiederholten Datenpfaden und ergänzenden Zusammenfassungen.
- Suchfeld, Kategorien, gekennzeichnete Vorschau und feste OBS-Links.
- Zehn inspirierte Hersteller-/Fraktionspaletten und vier manuell einstellbare Farbrollen.
- Hintergrundtransparenz 0–100 %, Standard 50 %.
- 60-Sekunden-Verläufe für geeignete Einzelwerte; Herzfrequenz standardmäßig mit Kurve.
- Fehlende Live-Werte bleiben im OBS-Overlay unsichtbar.

## Fenster und Systemtray

Beim Schließen des Hauptfensters: **Beenden**, **Im Tray weiterlaufen**, **Abbrechen**. Im Tray bleiben Telemetrie und OBS-Quellen aktiv. Rechtsklick: **Öffnen**, **Dashboard**, **Spenden**, **Schließen**. Der PayPal-Button verwendet weiterhin die vorgegebene Spenden-ID von Chlorex und öffnet ausschließlich den Standardbrowser.

## Dokumentation

- [Installation und Umstieg](docs/installation.md)
- [Bedienung](docs/bedienung.md)
- [Dashboard](docs/dashboard.md)
- [Live-OBS-Quellen und Verlauf](docs/overlay.md)
- [Vollständiger Datenkatalog](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
- [Farbprofile](docs/farben.md)
- [Architektur](docs/architektur.md)
- [Prüfstand und Grenzen](docs/pruefstand.md)
- [Logo und Icon](assets/BRANDING.md)
- [Änderungsprotokoll](CHANGELOG.md)

Kein Tracking oder Upload von Spielwerten. Einstellungen liegen unter **%LOCALAPPDATA%\SCDDB**. Vorhandene geschützte Passphrasen und Darstellungsdateien aus dem früheren Ordner CitizenHUD werden bei Bedarf übernommen; das bisherige WebView2-Profil kann zur Übernahme lokaler Designer-Präferenzen weiterverwendet werden. Vor dem Update die vorherige Version vollständig beenden.

Der aktuelle Repository-Stand enthält den eigenen Anwendungsquelltext, Tests, Build-Skripte, Dokumentation und Branding. Er enthält keine SDK-Dateien oder generierten CIG-Kataloge. GitHubs „Source code“-Archive enthalten Quelltext und sind keine direkt startbare Windows-Anwendung.

Support und Datenschutzkontakt: [GitHub Issues](https://github.com/Chlorex/SCDDB/issues). Keine Passphrasen, Verwaltungsschlüssel oder persönlichen Telemetriedaten veröffentlichen.

## Markenhinweis

Star Citizen® ist eine Marke von Cloud Imperium Rights LLC. Spielinterne Namen und Bezeichnungen sind Marken bzw. geschützte Kennzeichen von Cloud Imperium und/oder ihren jeweiligen Rechteinhabern. SCDDB ist ein unabhängiges, inoffizielles Projekt und wird von Cloud Imperium Games / Roberts Space Industries weder unterstützt noch empfohlen. [Offizielle rechtliche Hinweise](https://robertsspaceindustries.com/en/legal).

## Dashboard im Netzwerk

Unter **LAN / DASHBOARD** auf **Netzwerkzugriff erlauben** klicken und die Freigabe bestätigen. Danach den angezeigten Zugangslink öffnen oder den QR-Code mit dem anderen Gerät scannen. Bei mehreren privaten IPv4-Adressen die passende Netzwerkkarte wählen. Standardport: **29421/TCP**; der lokale Zugang auf 29420 bleibt erhalten.

Die Freigabe gilt bis zum Beenden von SCDDB oder bis **Netzwerkzugriff beenden** gewählt wird. Dann werden bestehende Verbindungen getrennt und alte Links ungültig. Beim nächsten Freigeben entsteht ein neuer Link. Es gibt keine automatische Freigabe beim Programmstart.

Geräte mit dem Link dürfen Telemetrie ansehen und das gemeinsame Dashboard bearbeiten. Passphrase, Spielverbindung, Programmende und Start weiterer Anwendungsfenster bleiben lokal. Alle Geräte verwenden denselben Dashboard-Aufbau.

HTTP ist unverschlüsselt. Nur in einem vertrauenswürdigen privaten Netzwerk verwenden und den Zugangslink wie ein Passwort behandeln. Bei einer Windows-Firewall-Abfrage ausschließlich private Netzwerke erlauben. Keine Router-Portfreigabe einrichten. Bei ausbleibender Windows-Abfrage gegebenenfalls SCDDB.Telemetry.exe in der Windows-Firewall für private Netzwerke und TCP 29421 zulassen. Gäste-WLAN/Client-Isolation kann den Zugriff verhindern. Keine automatische Firewall- oder Routeränderung. Unterstützt werden private IPv4-Netze (10/8, 172.16/12, 192.168/16).

Mehrere benannte Dashboard-Tabs mit jeweils 1–10 Zeilen und Spalten, geräteübergreifend verfügbar. Automatische Update-Hinweise beim Start. [Dashboard-Tabs](docs/dashboard.md) · [Update-Prüfung](docs/updates.md)
## Funktionen seit 0.8.0-rc1

- Freies Kachellayout: Raster mit 10–100 px Punktabstand, Verschieben am Pfeilkreuz, Größenänderung an Rändern und Ecken, Kollisionsschutz und Tab-Sperre. Leere Tabs zeigen 4 × 4 Startplätze. Positionen und Größen passen sich anteilig an andere Fenstergrößen an.
- Zentrale Hersteller-/Fraktions-Farbwahl neben DE / EN / FR; Kacheln behalten ihre eigenen Farben.
- 04 / Dashboard: Mehrere Anwendungsfenster erlauben; beim erneuten Öffnen zwischen neuem und vorhandenem Fenster wählen. Alle Fenster teilen dieselben Tabs.
- Aktor-Kacheln: Die vom Spiel gemeldeten Aktionen sind nach Spielkategorie gruppiert. Passende Sensoren lassen sich per Rechtsklick mit ihrem SDK-Aktor kombinieren. „Nur Aktor anzeigen“ bietet eigenständige Aktionstasten.
- Game Telemetry Actions muss im Spiel aktiviert sein. Jeder Tastendruck löst genau einen dokumentierten Aufruf aus; keine automatische Aktion aus Telemetrie. OBS-Quellen bleiben reine Anzeigen.
- Bestehende Quellen-IDs, Farben und Tabs bleiben erhalten; vor der Übernahme wird display-settings.json.pre-0.8-backup angelegt.

Die Integration wurde mit einem gRPC-Testserver und als Windows-Anwendung geprüft. Die praktische Freigabe und Wirkung einzelner Aktionen hängt vom laufenden Spiel und dessen Zustand ab.

## 0.8.2-beta

- Dashboard-Mausbedienung repariert: zusammengesetzte native WebView2-Darstellung statt globaler Farbausblendung.
- Fenster-Overlay im Header: Hintergrundtransparenz, Vordergrund und Durchklicken unabhängig je Fenster gespeichert.
- Transparenz als Schalter; Regler nur bei eingeschalteter Option, auch unter 04 / Dashboard.
- Hauptfenster enthält Standards für neue Fenster und eine Schaltfläche zur Wiederherstellung der Interaktion.
- Alte globale Durchklick-/Vordergrundwerte wirken nicht mehr auf alle Fenster. Tabs, Profile und OBS-Links bleiben erhalten.
- Vordergrund mit einem eigenständigen nativen Fenster ohne separaten Hintergrund verwaltet.
- Windows 10 ab Version 1903 / Windows 11; neue WebView2-WPF-DLL im ZIP enthalten.
- 31 automatisierte Tests und native Prüfungen, zwei parallele Windows-Dashboards mit echten Mausaktionen geprüft.

[Anleitung für Spiel-Overlay und zweiten Monitor](docs/dashboard-overlay.md)

