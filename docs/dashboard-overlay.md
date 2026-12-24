# Dashboard-Overlay und Beleuchtungs-Kachel – 0.8.5-beta

[Deutsch](dashboard-overlay.md) · [English](dashboard-overlay.en.md) · [Français](dashboard-overlay.fr.md)

## Aktoren im Spiel aktivieren

1. Star Citizen öffnen: **Options → Comms, FOIP, VR & Head Tracking**, zum Bereich Game Telemetry am Ende scrollen.
2. **Game Telemetry = Yes** und **Game Telemetry Actions = Yes** einstellen. Local Services Access kann auf Local Only bleiben.
3. Über **Game Telemetry Passphrase** die Passphrase kopieren.
4. In SCDDB **01 / VERBINDUNG zu Star Citizen** öffnen, Passphrase einfügen und **Verbinden** wählen. War SCDDB bereits verbunden, nach dem Aktivieren der Aktionen neu verbinden.

Die Aktionen werden beim Verbinden aus **ListTriggerableActions** eingelesen. Nur dort vom Spiel gelistete Aktionen werden gesendet. Die Wirkung hängt von Sitzplatz, Fahrzeug und Spielzustand ab; Menüs und andere Spielsituationen können Aktionen blockieren.

## Schiffsbeleuchtung anzeigen und schalten

1. **Dashboard öffnen → Als Anwendungsfenster öffnen** oder **Im Browser öffnen** wählen.
2. **Kachel hinzufügen** beziehungsweise **+** wählen. Zum Bearbeiten muss der Tab entsperrt sein.
3. Kategorie **Schiff & Systeme**, Instrument **Außenbeleuchtung** wählen. Datenpfad: `vehicle.state.lightsEnabled`.
4. Unter **Aktor / Spielaktion** die passende Aktion **`v_lights`** auswählen. **Nur Aktor anzeigen** bleibt aus, damit der Sensor sichtbar bleibt. Ist keine Aktion verfügbar, Spieloptionen prüfen und SCDDB neu verbinden.
5. Titel und Farben wählen, anschließend **Hinzufügen** beziehungsweise **Speichern**.
6. Im passenden Fahrzeugkontext zeigt die Kachel **Ja / Nein**. Der Button **Auslösen** schaltet die Beleuchtung um. Der neue Status kommt vom Spiel und wird nicht vorweggenommen.

Eine vorhandene Kachel lässt sich über **Rechtsklick → Einstellungen** ergänzen. OBS-Quellen bleiben reine Anzeigen.

## 04 / Dashboard und Fenster-Overlay

Unter **04 / Dashboard** ist die Hintergrundtransparenz jetzt ein Schalter. Nur wenn er an ist, erscheint der Regler. Dieser Bereich legt den Standard für Fenster ohne eigene Einstellungen fest. Über **Overlay reaktivieren** werden durchklickbare Anwendungsfenster wieder interaktiv.

Im Header jedes Dashboards öffnet **Fenster-Overlay** die Optionen **nur für dieses Fenster**: Transparenz ein/aus und 0–100 %, Vordergrund und Durchklicken. Änderungen mit **Speichern** übernehmen. Neue Fenster ohne eigene Einstellungen starten bedienbar; die frühere globale Durchklick-/Vordergrund-Einstellung wird nicht übernommen.

### Spiel-Overlay und zweiter Monitor

1. Unter 04 / Dashboard **Dashboard mehrfach öffnen** aktivieren.
2. Dashboard als Anwendungsfenster öffnen. Im Header **Fenster-Overlay** wählen, Transparenz einschalten und einstellen. **Dashboard im Vordergrund halten** sowie **Mausklicks durchreichen** einschalten und speichern.
3. Über das Hauptfenster ein weiteres Dashboard öffnen und in der Abfrage **Ja** für ein neues Fenster wählen.
4. Im zweiten Fenster unter **Fenster-Overlay** Durchklicken ausgeschaltet lassen und die übrigen Optionen nach Wunsch wählen. Auf den zweiten Monitor verschieben.

Beide Fenster teilen dieselben Tabs und Kacheln; die Auswahl des aktiven Tabs und die Overlay-Optionen sind unabhängig. Windows-Fenster werden als #1, #2 usw. bezeichnet und speichern ihre Optionen je Fensterplatz. Browser-Tabs speichern ihre eigenen Darstellungsoptionen für die jeweilige Sitzung; Windows-spezifische Schalter sind dort deaktiviert.

Im Durchklick-Modus verschwinden Header, Raster und Bearbeitungsanfasser. Mausklicks einschließlich Klicks auf sichtbare Kacheln gehen an das darunterliegende Fenster. Aktor-Kacheln im zweiten, bedienbaren Fenster lassen sich weiterhin bedienen.

Zum Bearbeiten eines passiven Fensters im Hauptfenster **04 / Dashboard → Overlay reaktivieren** wählen. Alternativ ein vorhandenes Anwendungsfenster über die Öffnen-Abfrage aufrufen; es wird dabei wieder interaktiv. Das Hauptfenster ist über **Systemtray → Öffnen** erreichbar.

Die neue native Darstellung verwendet eine zusammengesetzte WebView2-Oberfläche statt Farbausblendung und separatem Hintergrundfenster. Dadurch bleiben Menüs bei Transparenz bedienbar; Vordergrund und Klickdurchleitung gelten je Fenster. Windows 10 ab Version 1903 beziehungsweise Windows 11, .NET Framework 4.8 und WebView2 Runtime werden benötigt. Star Citizen im Fenster- oder randlosen Fenstermodus nutzen; exklusives Vollbild kann Desktop-Overlays verdecken.

## Quellen

[Offizielle Telemetrie-Anleitung](https://github.com/cig-oss/starcitizen-sdk/blob/main/docs/telemetry-service.md) · [RSI API](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)

## 0.8.3-beta

- Neue Tabs starten mit einem leeren, dezenten Punktraster ohne 4 × 4 Platzhalter. Kacheln werden über + oder Rechtsklick hinzugefügt; entsperrte Tabs zeigen die Kachelgröße in Rastereinheiten.
- Pro Kachel: Schalter zum Ausblenden im Overlay bei fehlenden Daten. Im Durchklickmodus werden Aktor-Buttons ausgeblendet.
- Fenster-Overlay: änderbare globale Windows-Tastenkombination, standardmäßig Strg + Umschalt + #. Sie schaltet nur Overlay-Fenster; gleiche Kombinationen schalten mehrere Overlays gemeinsam.
- Tab-Menü: automatische Aktivierung für FPS, Pilot, Turm, Besatzungsstation, Passagier, Mining, Salvage, Scannen und Quantum-Navigation. Pro Fenster über „Automatische Tab-Auswahl“ aktivierbar. Spezialisierte Bedienmodi haben Vorrang; ohne passende Zuordnung bleibt der aktuelle Tab ausgewählt.
- Beim gemeldeten Pausenmenü wird das Overlay vorübergehend unsichtbar und lässt Eingaben durch. Der aktuelle SDK-Stand liefert keinen mobiGlas-Öffnungszustand; dafür die Tastenkombination verwenden.
- Bestehende Tabs, Kacheln und Profile bleiben erhalten. Dokumentation und Windows-Paket enthalten README und Changelog in DE/EN/FR.

Rechtsklick auf den Tab-Namen → Automatische Aktivierung → Situation auswählen. Unter Fenster-Overlay die Automatische Tab-Auswahl einschalten. Bei mehreren Tabs mit derselben Situation wird der erste Tab verwendet. Im Tastenkombinationsfeld die gewünschte Kombination drücken (Strg oder Alt erforderlich) und speichern. Leere Kacheln werden nur in als Overlay eingerichteten Fenstern versteckt; im bedienbaren Dashboard bleiben sie einstellbar. Reine Aktor-Kacheln besitzen keinen Sensor und werden nicht als fehlende Messwerte gewertet.

## 0.8.4-beta

- Kachelmenü: „Rahmen anzeigen“ getrennt für Dashboard/Overlay und OBS. Ausgeschaltet werden Hintergrund, Umrandung, Balken und Verlauf ausgeblendet; Name und Wert bleiben sichtbar. Bestehende Quellen behalten ihren Link.
- „Hersteller-Design verwenden“ nutzt das inspirierte Farbprofil des aktuell gemeldeten Fahrzeugherstellers. Bei fehlendem oder unbekanntem Hersteller gilt die eigene Farbauswahl. Unterstützt: RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader und ARGO.
- Schrift und Kachelinhalt skalieren mit Größe und Textlänge, auch bei veränderten OBS-Quellabmessungen. Die frühere maximale Schriftgröße entfällt.
- Mausdurchgriff bei ausgeschaltetem Durchklickmodus korrigiert: Ein interaktives Fenster behält selbst bei 100 % gewählter Hintergrundtransparenz eine praktisch unsichtbare Eingabefläche (Alpha 1/255). Ziehaktionen werden bei Fokus- oder Capture-Verlust sauber beendet; unveränderte native Fensterstile werden nicht laufend neu gesetzt.
- Discord-Link sowie kleines Projekt1492-Logo mit Website-Link in SCDDB und den READMEs. Alte „by“-Zuordnung in gepflegten Dateien ersetzt; das Projektlogo wird lokal mitgeliefert.
- mobiGlas erneut in aktuellem SDK-Schema, Ereignissen und Aktionsschnittstelle geprüft: kein übertragener Öffnungszustand vorhanden. Menü-Ausblendung und manuelles Tastenkürzel bleiben verfügbar.

[GameFrame](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/gameframe/) · [GameEvent](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/gameevent/) · [VehicleState](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/vehiclestate/)

SDK-Hinweis: `mobiglas` erscheint als Mock-Aktion in einem SDK-Test, nicht als eingehende Zustandsmeldung. Ob das echte Spiel diese Aktion anbietet, zeigt nur seine aktuelle Aktionsliste.

## 0.8.5-beta

- „Overlay reaktivieren“ im Systemtray und unter 04 / Dashboard. Der Mouseover erklärt die Wiederherstellung des Vollbild-Menüs; der Fenster-Overlay-Dialog nennt beide Wege. Auch manuell oder durch Aktoren verborgene Fenster werden wieder sichtbar und bedienbar.
- Erfolgreiche, über SCDDB ausgelöste mobiGlas-/Starmap-Aktionen schalten die Sichtbarkeit konfigurierter Dashboard-Overlays um. Abgelehnte Aktionen verändern sie nicht. Dies ist eine sitzungsbezogene Kopplung an externe Aktoren, kein ausgelesener Spielzustand. Ingame-Tasten bleiben unbeobachtet; OBS-Quellen und gewöhnliche interaktive Dashboards werden nicht automatisch verborgen.
- Kachelauswahl mit Volltextsuche ab zwei Zeichen, auch mitten im Wort (z. B. „freq“ → Herzfrequenz), in Datenpfaden, Beschreibungen und Aktornamen.
- Dreifach-Schieber Alles / Sensoren / Aktoren direkt unter Kategorien. Kategorie- und Elementlisten werden gemeinsam gefiltert; die bisherige Checkbox für reine Aktoren entfällt. Sensoren behalten passende optionale Aktoren, eigenständige Aktoren lassen sich direkt auswählen.
- Design direkt unter Titel: Automatik / manuelle Auswahl. Herstellerliste und eigene Farben erscheinen nur bei manueller Auswahl. Beide Rahmen-Schalter stehen gemeinsam in einer Zeile.
- DE/EN/FR aktualisiert. Die neue Ordnerstruktur und die angepasste SDK-Pfadkonfiguration bleiben erhalten; persönliche Einstellungen bleiben unter %LOCALAPPDATA%\SCDDB.
