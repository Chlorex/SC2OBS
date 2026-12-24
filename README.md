# SCDDB – Star Citizen Data DashBoard

[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md)

<img src="assets/scddb-logo.png" alt="SCDDB Logo" width="240">

**0.8.5-beta · Windows 10 ab Version 1903 / Windows 11 x64**

<a href="https://www.Projekt1492.de"><img src="assets/projekt1492.jpeg" alt="Projekt1492 Logo" width="32" height="32"> www.Projekt1492.de</a>

[Discord – Community & Support](http://discord.projekt1492.de/)

SCDDB macht deine Star-Citizen-Telemetrie zu einem persönlichen Dashboard: Stelle dir die Instrumente zusammen, die du beim Spielen im Blick behalten möchtest – als bedienbare Anzeige auf dem zweiten Monitor, als transparentes Overlay über dem Spiel oder auf einem weiteren Gerät im privaten Netzwerk.

Frei anpassbare Kacheln, mehrere Ansichten und unabhängige Dashboard-Fenster bilden den Mittelpunkt der Anwendung. Für Streamer sind die **OBS-Browserquellen ein praktischer Helfer**: Einzelne Instrumente lassen sich zusätzlich im Stream einblenden und passend zur eigenen Szene gestalten.

SCDDB läuft lokal und ist ein unabhängiges, inoffizielles Projekt.

## Dein Dashboard, deine Instrumente

Öffne das Dashboard im Browser oder als eigenes Windows-Anwendungsfenster. Lege benannte Tabs für unterschiedliche Aktivitäten an, etwa Flug, Missionen, Mining oder Salvage, und bestücke sie mit den jeweils verfügbaren Daten.

- **Kacheln frei anordnen:** am Pfeilkreuz verschieben, an Rändern und Ecken skalieren und am Punktraster ausrichten. Überlappungen werden verhindert.
- **Ansichten organisieren:** Tabs anlegen, umbenennen, duplizieren und umordnen. Jedes geöffnete Fenster oder Gerät kann einen anderen Tab anzeigen.
- **Darstellung anpassen:** Instrument, Titel, Farben, Hintergrundtransparenz und geeignete Verlaufskurven pro Kachel wählen.
- **Layout schützen:** einzelne Kacheln oder den ganzen Tab sperren. Im gesperrten Tab verschwinden die Rasterpunkte.
- **Platz nutzen:** Rasterabstand von 10 bis 100 px einstellen; neue Tabs beginnen mit einem leeren Raster. Kachelpositionen und Größen passen sich anteilig an die Fenstergröße an.
- **Einstellungen behalten:** Tabs, Layouts und Instrumentprofile bleiben nach einem Neustart erhalten.

Zur Auswahl stehen **210 Instrumente in 16 Kategorien**. Welche Werte tatsächlich verfügbar sind, hängt vom Spielzustand und den aktivierten Telemetrieoptionen ab. Geeignete Einzelmesswerte bieten einen Verlauf über die letzten 60 Sekunden; bei der Herzfrequenz ist er standardmäßig eingeschaltet.

## Als Overlay über dem Spiel

Im Header jedes Dashboards öffnet **Fenster-Overlay** die Einstellungen für genau dieses Fenster:

- **Hintergrundtransparenz:** per Schalter aktivieren und anschließend mit dem eingeblendeten Regler von 0 bis 100 % einstellen. Kacheln behalten ihre eigene Darstellung.
- **Im Vordergrund halten:** das Windows-Dashboard über normalen Anwendungsfenstern anzeigen.
- **Mausklicks durchreichen:** das Dashboard als passive Anzeige nutzen. Klicks erreichen das darunterliegende Programm, auch unter sichtbaren Kacheln. Header und Bearbeitungsfunktionen werden dabei ausgeblendet.

So kannst du gleichzeitig zwei unterschiedliche Fenster verwenden:

1. **Über dem Spiel:** Transparenz, Vordergrund und Durchklicken einschalten.
2. **Auf dem zweiten Monitor:** ein weiteres Dashboard öffnen und Durchklicken ausgeschaltet lassen. Dort bleiben Menüs, Kacheln und Spielaktionen bedienbar.

Beide Fenster teilen dieselben Tabs und Kacheln, haben aber unabhängige Overlay-Einstellungen und eine eigene Auswahl des aktiven Tabs. Vordergrund und Durchklicken benötigen ein Windows-Anwendungsfenster. Für das Spiel-Overlay Fenster- oder randlosen Fenstermodus verwenden; exklusives Vollbild kann Desktop-Overlays verdecken.

Unter **04 / Dashboard** legst du den Transparenz-Standard für Fenster ohne eigene Einstellungen fest. Mit **Overlay reaktivieren** holst du passive Fenster zur Bearbeitung zurück. Das Hauptfenster erreichst du auch über **Systemtray → Öffnen**.

[Anleitung für Spiel-Overlay und zweiten Monitor](docs/dashboard-overlay.md)

## Status sehen und passende Spielaktionen auslösen

Kacheln können einen Sensor mit einer passenden, dokumentierten Spielaktion verbinden. Beispielsweise zeigt **Außenbeleuchtung** den gemeldeten Zustand der Schiffsbeleuchtung und bietet mit **v_lights** einen Button zum Umschalten. Auch eigenständige Aktor-Kacheln sind möglich.

Dafür im Spiel zusätzlich **Game Telemetry Actions** aktivieren und SCDDB neu verbinden. Die verfügbaren Aktionen werden vom Spiel eingelesen; jede Aktion benötigt einen bewussten Klick. Im passiven Durchklick-Overlay werden diese Buttons ausgeblendet – im zweiten, interaktiven Dashboard dagegen schon.

[Schritt-für-Schritt: Aktoren und Beleuchtungs-Kachel](docs/dashboard-overlay.md)

## Dashboard auf weiteren Geräten

Nach ausdrücklicher Freigabe unter **02 / LAN / DASHBOARD** lässt sich das Dashboard auch auf einem anderen Gerät im privaten Netzwerk öffnen. SCDDB zeigt den Zugangslink und einen lokal erzeugten QR-Code an.

Geräte mit dem Link können Telemetrie anzeigen, gemeinsame Dashboard-Tabs bearbeiten und freigegebene Spielaktionen auslösen. Die Freigabe ist widerrufbar und endet beim Beenden von SCDDB. Die Übertragung erfolgt unverschlüsselt über HTTP; nur in einem vertrauenswürdigen privaten Netzwerk verwenden und den Zugangslink vertraulich behandeln.

[Netzwerkzugriff einrichten](docs/netzwerk.md)

## Praktischer Helfer für Streamer: OBS-Browserquellen

Zusätzlich zum Dashboard kannst du einzelne Instrumente als frei positionierbare Browserquellen in OBS verwenden. So bringst du beispielsweise Geschwindigkeit, Schilde oder Vitalwerte in deine Stream-Szene.

Instrument auswählen, den festen Quellen-Link kopieren und einmal als OBS-Browserquelle mit **480 × 180** einfügen. Änderungen an Farben, Transparenz und Verlauf werden danach automatisch übernommen – ohne den Link erneut einzufügen.

Dashboard-Kacheln besitzen eigene Instrumentprofile und können ihren festen OBS-Link über das Rechtsklick-Menü bereitstellen. Damit lassen sich auch unabhängige Varianten eines Instruments gestalten. OBS-Quellen bleiben reine Anzeigen; Spielaktionen bedienst du im interaktiven Dashboard.

[OBS-Browserquellen und Verlauf einrichten](docs/overlay.md)

## Download und erster Start

**[Windows-Release 0.8.5-beta herunterladen](https://github.com/Chlorex/SCDDB/releases/tag/v0.8.5-beta)**

1. Eine vorhandene Version vollständig beenden, auch im Systemtray.
2. Das gesamte ZIP entpacken und **SCDDB.exe** starten. Alle Dateien zusammenlassen.
3. In Star Citizen unter **Options → Comms, FOIP, VR & Head Tracking** die Option **Game Telemetry** aktivieren und die Passphrase kopieren.
4. In SCDDB unter **01 / VERBINDUNG zu Star Citizen** verbinden und anschließend **Dashboard öffnen** wählen.

Benötigt werden Windows 10 ab Version 1903 beziehungsweise Windows 11 x64, .NET Framework 4.8 und Microsoft Edge WebView2 Runtime. Node.js und der SDK-Deskriptor sind eingebettet; für das fertige Windows-Paket ist keine separate SDK-Installation nötig. Die Anwendung ist nicht digital signiert.

**DE / EN / FR** steht oben bei der Versionsnummer zur Auswahl. Die zentrale Hersteller-/Fraktionspalette gestaltet die Anwendung; Kacheln können ihre eigenen Paletten oder manuell gewählten Farben verwenden.

Beim Schließen des Hauptfensters kannst du SCDDB beenden oder im Systemtray weiterlaufen lassen. Ein einzelnes Dashboard-Fenster zu schließen beendet den Telemetriedienst nicht.

## Einstellungen, Datenschutz und Quelltext

Einstellungen liegen unter **%LOCALAPPDATA%\\SCDDB**. Diesen Ordner beim Update behalten, damit vorhandene Profile und feste OBS-Links weiterverwendet werden können. Geschützte Passphrasen und Darstellungsdaten aus dem früheren Ordner CitizenHUD werden bei Bedarf übernommen.

Kein Tracking oder Upload von Spielwerten. Verlaufskurven bleiben im Arbeitsspeicher der jeweiligen Ansicht. Support und Datenschutzkontakt: [GitHub Issues](https://github.com/Chlorex/SCDDB/issues). Keine Passphrasen, Verwaltungsschlüssel oder persönlichen Telemetriedaten veröffentlichen.

Der eigene Anwendungsquelltext einschließlich Tests und Build-Skripten liegt unter [app](app). **Cloud-Imperium-SDK-Dateien, Protobuf-Schemas und generierte Katalogdaten sind nicht Bestandteil dieses Repositorys.** Für einen eigenen Build das SDK separat über SCDDB_SDK_DIR bereitstellen. GitHubs „Source code“-Archive sind keine direkt startbare Windows-Anwendung.

[Entwicklungs- und Build-Anleitung](docs/entwicklung.md)

## Weitere Dokumentation

- [Installation und Umstieg](docs/installation.md)
- [Bedienung](docs/bedienung.md)
- [Dashboard und Tabs](docs/dashboard.md)
- [Farbprofile](docs/farben.md)
- [Offizielle Telemetrie-API](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
- [Prüfstand und Grenzen](docs/pruefstand.md)
- [Änderungsprotokoll](CHANGELOG.md)

## Markenhinweis

Star Citizen® ist eine Marke von Cloud Imperium Rights LLC. Spielinterne Namen und Bezeichnungen sind Marken bzw. geschützte Kennzeichen von Cloud Imperium und/oder ihren jeweiligen Rechteinhabern. SCDDB ist ein unabhängiges, inoffizielles Projekt und wird von Cloud Imperium Games / Roberts Space Industries weder unterstützt noch empfohlen. [Offizielle rechtliche Hinweise](https://robertsspaceindustries.com/en/legal).


## Tab- und Overlay-Steuerung ab 0.8.3-beta

- Neue Tabs starten mit einem leeren, dezenten Punktraster ohne 4 × 4 Platzhalter. Kacheln werden über + oder Rechtsklick hinzugefügt; entsperrte Tabs zeigen die Kachelgröße in Rastereinheiten.
- Pro Kachel: Schalter zum Ausblenden im Overlay bei fehlenden Daten. Im Durchklickmodus werden Aktor-Buttons ausgeblendet.
- Fenster-Overlay: änderbare globale Windows-Tastenkombination, standardmäßig Strg + Umschalt + #. Sie schaltet nur Overlay-Fenster; gleiche Kombinationen schalten mehrere Overlays gemeinsam.
- Tab-Menü: automatische Aktivierung für FPS, Pilot, Turm, Besatzungsstation, Passagier, Mining, Salvage, Scannen und Quantum-Navigation. Pro Fenster über „Automatische Tab-Auswahl“ aktivierbar. Spezialisierte Bedienmodi haben Vorrang; ohne passende Zuordnung bleibt der aktuelle Tab ausgewählt.

Discord Test!
- Beim gemeldeten Pausenmenü wird das Overlay vorübergehend unsichtbar und lässt Eingaben durch. Der aktuelle SDK-Stand liefert keinen mobiGlas-Öffnungszustand; dafür die Tastenkombination verwenden.
- Bestehende Tabs, Kacheln und Profile bleiben erhalten. Dokumentation und Windows-Paket enthalten README und Changelog in DE/EN/FR.

## 0.8.4-beta

- Kachelmenü: „Rahmen anzeigen“ getrennt für Dashboard/Overlay und OBS. Ausgeschaltet werden Hintergrund, Umrandung, Balken und Verlauf ausgeblendet; Name und Wert bleiben sichtbar. Bestehende Quellen behalten ihren Link.
- „Hersteller-Design verwenden“ nutzt das inspirierte Farbprofil des aktuell gemeldeten Fahrzeugherstellers. Bei fehlendem oder unbekanntem Hersteller gilt die eigene Farbauswahl. Unterstützt: RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader und ARGO.
- Schrift und Kachelinhalt skalieren mit Größe und Textlänge, auch bei veränderten OBS-Quellabmessungen. Die frühere maximale Schriftgröße entfällt.
- Mausdurchgriff bei ausgeschaltetem Durchklickmodus korrigiert: Ein interaktives Fenster behält selbst bei 100 % gewählter Hintergrundtransparenz eine praktisch unsichtbare Eingabefläche (Alpha 1/255). Ziehaktionen werden bei Fokus- oder Capture-Verlust sauber beendet; unveränderte native Fensterstile werden nicht laufend neu gesetzt.
- Discord-Link sowie kleines Projekt1492-Logo mit Website-Link in SCDDB und den READMEs. Alte „by“-Zuordnung in gepflegten Dateien ersetzt; das Projektlogo wird lokal mitgeliefert.
- mobiGlas erneut in aktuellem SDK-Schema, Ereignissen und Aktionsschnittstelle geprüft: kein übertragener Öffnungszustand vorhanden. Menü-Ausblendung und manuelles Tastenkürzel bleiben verfügbar.

## 0.8.5-beta

- „Overlay reaktivieren“ im Systemtray und unter 04 / Dashboard. Der Mouseover erklärt die Wiederherstellung des Vollbild-Menüs; der Fenster-Overlay-Dialog nennt beide Wege. Auch manuell oder durch Aktoren verborgene Fenster werden wieder sichtbar und bedienbar.
- Erfolgreiche, über SCDDB ausgelöste mobiGlas-/Starmap-Aktionen schalten die Sichtbarkeit konfigurierter Dashboard-Overlays um. Abgelehnte Aktionen verändern sie nicht. Dies ist eine sitzungsbezogene Kopplung an externe Aktoren, kein ausgelesener Spielzustand. Ingame-Tasten bleiben unbeobachtet; OBS-Quellen und gewöhnliche interaktive Dashboards werden nicht automatisch verborgen.
- Kachelauswahl mit Volltextsuche ab zwei Zeichen, auch mitten im Wort (z. B. „freq“ → Herzfrequenz), in Datenpfaden, Beschreibungen und Aktornamen.
- Dreifach-Schieber Alles / Sensoren / Aktoren direkt unter Kategorien. Kategorie- und Elementlisten werden gemeinsam gefiltert; die bisherige Checkbox für reine Aktoren entfällt. Sensoren behalten passende optionale Aktoren, eigenständige Aktoren lassen sich direkt auswählen.
- Design direkt unter Titel: Automatik / manuelle Auswahl. Herstellerliste und eigene Farben erscheinen nur bei manueller Auswahl. Beide Rahmen-Schalter stehen gemeinsam in einer Zeile.
- DE/EN/FR aktualisiert. Die neue Ordnerstruktur und die angepasste SDK-Pfadkonfiguration bleiben erhalten; persönliche Einstellungen bleiben unter %LOCALAPPDATA%\SCDDB.
