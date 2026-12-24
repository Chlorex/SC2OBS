# Änderungsprotokoll

[Deutsch](CHANGELOG.md) · [English](CHANGELOG.en.md) · [Français](CHANGELOG.fr.md)

## Noch nicht veröffentlicht

## 0.8.5-beta

- „Overlay reaktivieren“ im Systemtray und unter 04 / Dashboard. Der Mouseover erklärt die Wiederherstellung des Vollbild-Menüs; der Fenster-Overlay-Dialog nennt beide Wege. Auch manuell oder durch Aktoren verborgene Fenster werden wieder sichtbar und bedienbar.
- Erfolgreiche, über SCDDB ausgelöste mobiGlas-/Starmap-Aktionen schalten die Sichtbarkeit konfigurierter Dashboard-Overlays um. Abgelehnte Aktionen verändern sie nicht. Dies ist eine sitzungsbezogene Kopplung an externe Aktoren, kein ausgelesener Spielzustand. Ingame-Tasten bleiben unbeobachtet; OBS-Quellen und gewöhnliche interaktive Dashboards werden nicht automatisch verborgen.
- Kachelauswahl mit Volltextsuche ab zwei Zeichen, auch mitten im Wort (z. B. „freq“ → Herzfrequenz), in Datenpfaden, Beschreibungen und Aktornamen.
- Dreifach-Schieber Alles / Sensoren / Aktoren direkt unter Kategorien. Kategorie- und Elementlisten werden gemeinsam gefiltert; die bisherige Checkbox für reine Aktoren entfällt. Sensoren behalten passende optionale Aktoren, eigenständige Aktoren lassen sich direkt auswählen.
- Design direkt unter Titel: Automatik / manuelle Auswahl. Herstellerliste und eigene Farben erscheinen nur bei manueller Auswahl. Beide Rahmen-Schalter stehen gemeinsam in einer Zeile.
- DE/EN/FR aktualisiert. Die neue Ordnerstruktur und die angepasste SDK-Pfadkonfiguration bleiben erhalten; persönliche Einstellungen bleiben unter %LOCALAPPDATA%\SCDDB.

## 0.8.4-beta

- Kachelmenü: „Rahmen anzeigen“ getrennt für Dashboard/Overlay und OBS. Ausgeschaltet werden Hintergrund, Umrandung, Balken und Verlauf ausgeblendet; Name und Wert bleiben sichtbar. Bestehende Quellen behalten ihren Link.
- „Hersteller-Design verwenden“ nutzt das inspirierte Farbprofil des aktuell gemeldeten Fahrzeugherstellers. Bei fehlendem oder unbekanntem Hersteller gilt die eigene Farbauswahl. Unterstützt: RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader und ARGO.
- Schrift und Kachelinhalt skalieren mit Größe und Textlänge, auch bei veränderten OBS-Quellabmessungen. Die frühere maximale Schriftgröße entfällt.
- Mausdurchgriff bei ausgeschaltetem Durchklickmodus korrigiert: Ein interaktives Fenster behält selbst bei 100 % gewählter Hintergrundtransparenz eine praktisch unsichtbare Eingabefläche (Alpha 1/255). Ziehaktionen werden bei Fokus- oder Capture-Verlust sauber beendet; unveränderte native Fensterstile werden nicht laufend neu gesetzt.
- Discord-Link sowie kleines Projekt1492-Logo mit Website-Link in SCDDB und den READMEs. Alte „by“-Zuordnung in gepflegten Dateien ersetzt; das Projektlogo wird lokal mitgeliefert.
- mobiGlas erneut in aktuellem SDK-Schema, Ereignissen und Aktionsschnittstelle geprüft: kein übertragener Öffnungszustand vorhanden. Menü-Ausblendung und manuelles Tastenkürzel bleiben verfügbar.

## 0.8.3-beta

- Neue Tabs starten mit einem leeren, dezenten Punktraster ohne 4 × 4 Platzhalter. Kacheln werden über + oder Rechtsklick hinzugefügt; entsperrte Tabs zeigen die Kachelgröße in Rastereinheiten.
- Pro Kachel: Schalter zum Ausblenden im Overlay bei fehlenden Daten. Im Durchklickmodus werden Aktor-Buttons ausgeblendet.
- Fenster-Overlay: änderbare globale Windows-Tastenkombination, standardmäßig Strg + Umschalt + #. Sie schaltet nur Overlay-Fenster; gleiche Kombinationen schalten mehrere Overlays gemeinsam.
- Tab-Menü: automatische Aktivierung für FPS, Pilot, Turm, Besatzungsstation, Passagier, Mining, Salvage, Scannen und Quantum-Navigation. Pro Fenster über „Automatische Tab-Auswahl“ aktivierbar. Spezialisierte Bedienmodi haben Vorrang; ohne passende Zuordnung bleibt der aktuelle Tab ausgewählt.
- Beim gemeldeten Pausenmenü wird das Overlay vorübergehend unsichtbar und lässt Eingaben durch. Der aktuelle SDK-Stand liefert keinen mobiGlas-Öffnungszustand; dafür die Tastenkombination verwenden.
- Bestehende Tabs, Kacheln und Profile bleiben erhalten. Dokumentation und Windows-Paket enthalten README und Changelog in DE/EN/FR.

- README auf Deutsch, Englisch und Französisch neu gegliedert: Dashboard, Spiel-Overlay und Mehrfenster-Nutzung stehen im Mittelpunkt; OBS-Browserquellen werden als praktischer Helfer für Streamer vorgestellt.
- Veraltete Rasterangaben und doppelte Funktionsbeschreibungen entfernt; Anleitungen, Systemvoraussetzungen und Dokumentationslinks sprachlich angeglichen.

- Das bestehende Windows-ZIP 0.8.2-beta erhielt zuvor aktualisierte READMEs und Changelogs bei unveränderten Programmdateien.

## 0.8.2-beta

- Dashboard-Mausbedienung repariert: zusammengesetzte native WebView2-Darstellung statt globaler Farbausblendung.
- Fenster-Overlay im Header: Hintergrundtransparenz, Vordergrund und Durchklicken unabhängig je Fenster gespeichert.
- Transparenz als Schalter; Regler nur bei eingeschalteter Option, auch unter 04 / Dashboard.
- Hauptfenster enthält Standards für neue Fenster und eine Schaltfläche zur Wiederherstellung der Interaktion.
- Alte globale Durchklick-/Vordergrundwerte wirken nicht mehr auf alle Fenster. Tabs, Profile und OBS-Links bleiben erhalten.
- Vordergrund mit einem eigenständigen nativen Fenster ohne separaten Hintergrund verwaltet.
- Windows 10 ab Version 1903 / Windows 11; neue WebView2-WPF-DLL im ZIP enthalten.
- 31 automatisierte Tests und native Prüfungen, zwei parallele Windows-Dashboards mit echten Mausaktionen geprüft.

## 0.8.1-beta

- Neuer Regler in 04 / Dashboard: 0–100 % Hintergrundtransparenz; Kacheln und Schrift behalten ihre eigene Darstellung.
- Windows-Dashboardfenster optional im Vordergrund halten.
- Passiver Overlay-Modus: rahmenlos, ohne Fokusübernahme, Mausklicks an darunterliegende Fenster durchreichen, auch unter sichtbaren Kacheln.
- Im passiven Modus Menüs, Raster und Bearbeitungsanfasser ausblenden; Rückkehr zur Bearbeitung über das Hauptfenster oder Systemtray → Öffnen.
- Einstellungen zentral speichern und live in allen Dashboardfenstern übernehmen. Bestehende Tabs, Profile und OBS-Links bleiben erhalten.
- Dreisprachige Anleitung für Game Telemetry Actions und eine kombinierte Beleuchtungs-Kachel mit vehicle.state.lightsEnabled / v_lights.
- README, Änderungsprotokoll und neue Overlay-Dokumentation auf Deutsch, Englisch und Französisch.

## 0.8.0-rc1

- Freies Kachellayout mit 10–100 px Punktraster, Verschieben, Skalieren, Andocken, Kollisionsschutz und Tab-Sperre.
- Vom Spiel gelistete Aktoren als Kacheln sowie passende Sensor-Aktor-Verbindungen aus dem externen SDK.
- Globale Hersteller-/Fraktions-Farbwahl; individuelle Kachelfarben bleiben unabhängig.
- Mehrere Dashboard-Anwendungsfenster mit gemeinsamen Tabs.
- Bestehende Einstellungen und Quellen-IDs mit Sicherung übernommen.

## 0.7.4-beta

- Update-Prüfung beim Start über die öffentliche GitHub-Releases-API, einschließlich Beta-Versionen.
- Update-Dialog mit Download-Link; nach Später bleibt Update verfügbar direkt hinter der Versionsnummer verlinkt. Keine automatische Installation.
- Mehrere benannte Dashboard-Tabs, geräteübergreifend gespeichert; Auswahl je geöffnetem Gerät unabhängig.
- Plus-Schaltfläche und Tab-Leiste, bei Platzmangel automatische Dropdown-Auswahl.
- Kontextmenü zum Umbenennen, Löschen, Duplizieren und Umordnen sowie Kopieren eines direkten Tab-Links.
- Pro Tab unabhängiges Raster mit 1–10 Zeilen und Spalten.
- Bestehendes Dashboard samt Quellen-IDs, Farben und Sperren wird mit Sicherung der alten Einstellungsdatei übernommen.

## 0.7.3-beta

- Dashboard-Menü im Vollbild automatisch ausgeblendet; am oberen Bildschirmrand per Cursor einblendbar, zusätzlich über Tastatur oder Antippen erreichbar. Funktioniert im Browser- und nativen Vollbildmodus.
- Einrichtung mit standardmäßig eingeklappten Bereichen: 01 / VERBINDUNG zu Star Citizen, 02 / LAN / DASHBOARD und 03 / Streaming Overlay.
- OBS-Link und Vorschau sowie Overlay-Farben als eigene einklappbare Unterpunkte 03.1 und 03.2.
- Beenden-Button aus der Weboberfläche entfernt; Beenden über Fenster oder Systemtray bleibt möglich.
- Neue Beschriftungen in Deutsch, Englisch und Französisch.

## 0.7.2-beta

- QR-Zugangslink öffnet das Dashboard unmittelbar, ohne vorgeschaltete HTTP-Weiterleitung.
- Sitzungscookie für den Einstieg aus QR-Scanner-Apps auf SameSite=Lax angepasst; Origin-Prüfung und lokale Verwaltungsbeschränkung bleiben erhalten.
- Zugangsparameter wird nach dem Laden aus der Browseradresszeile entfernt.
- Regressionstests prüfen die direkte Dashboard-Antwort und weiterhin abgewiesene ungültige Links.

## 0.7.1-beta

- Netzwerk-Dashboard nach ausdrücklicher Freigabe mit privater IPv4-Adresse, Zugangslink und lokal erzeugtem QR-Code.
- Freigabe jederzeit widerrufbar; Neustart deaktiviert den Netzwerkzugriff.
- Gemeinsame Dashboard-Bearbeitung auf anderen Geräten, lokale Spiel- und Programmsteuerung geschützt.
- Neue Oberfläche in Deutsch, Englisch und Französisch.
- gRPC-Abhängigkeit auf 1.14.7 aktualisiert.

## 0.7.0-beta

- Direkt startbares Windows-x64-ZIP samt Prüfsumme, Logo und Icon als Beta-Release veröffentlicht.
- Entpacktes Paket ohne separates SDK gestartet und mit gRPC-Integrationstest geprüft.

- Aktuellen eigenen Anwendungsquelltext einschließlich Weboberfläche, Dashboard, Windows-Fenstern, Sprachen und Tests veröffentlicht.
- Build-Skripte und festgelegte Abhängigkeiten für den Windows-Build ergänzt.
- Versionsangaben in Anwendung, API, Kataloggenerator und Windows-Metadaten aktualisiert.
- Cloud-Imperium-SDK, Protobuf-Schemas, Feldkataloge und erzeugte Katalogdaten vom Repository ausgeschlossen.
- SDK-Pfad wird extern über SCDDB_SDK_DIR bereitgestellt; Kataloge entstehen nur lokal.
- Bisherige generierte Katalogdokumentation aus dem aktuellen Git-Stand entfernt und durch Verweise auf die offizielle API-Dokumentation ersetzt.


## 0.6.0-alpha

- Projekt, Anwendung, Windows-Dateien und Repository in SCDDB – Star Citizen Data DashBoard umbenannt.
- Neues Logo und Windows-Icon; finale Abkürzung SC + DDB.
- Feste OBS-Quellen-IDs mit Live-Übernahme von Farben, Transparenz, Verlauf und Sprache.
- Bestehende feldbasierte Links können dem Standardprofil folgen.
- DE / EN / FR für Oberfläche, Instrumenttitel, Zustände, Zahlenformat, Tray und Windows-Dialoge.
- Dashboard im Browser oder separaten Anwendungsfenster über eine Auswahl am Dashboard-Button.
- Kacheln hinzufügen, konfigurieren, verschieben, sperren und als unabhängige OBS-Quelle verwenden.
- Responsives 4–6-Raster, Vollbild und lokale Speicherung des Layouts.
- Übernahme geschützter Passphrase und bestehender Darstellungsdaten; kein Tracking.


## 0.5.0-alpha

- Projektzeile und SC/LIVE-Beschriftung aus OBS-Overlays entfernt.
- Messwerte zentriert und Instrumenttitel vergrößert.
- Herzfrequenz mit standardmäßig aktivierter 60-Sekunden-Verlaufskurve.
- Kurven für geeignete numerische Einzelwerte per Haken zuschaltbar und pro Instrument gespeichert.
- Kurven mit begrenztem Speicher, korrekten Anzeigeeinheiten und Rücksetzen bei Datenlücken bzw. Kontextwechsel.
- OBS-Link und Vorschau vor die Overlay-Farben verschoben und Abschnitte neu nummeriert.
- Regler für Hintergrundtransparenz von 0 bis 100 %, Standard 50 %.
- Transparenz und Kurvenwahl in Vorschau und kopiertem OBS-Link berücksichtigt.
- Datenkatalog um Kurvenverfügbarkeit ergänzt. Keine Tracking-Funktion eingebaut.


## 0.4.0-alpha

- PayPal-Spendenbutton unter der Versionsnummer mit Button-ID UEJWNQLDVGCX2.
- Eigenes Windows-Fenster mit WebView2 und SC2OBS-Tray-Symbol.
- Beim Fenster-Schließen Auswahl zwischen Beenden, Weiterlaufen im Tray und Abbrechen.
- Tray-Menü Öffnen, Spenden, Schließen; Doppelklick und erneuter Programmstart öffnen das Fenster.
- Telemetrie und OBS-Quellen bleiben im Tray aktiv; Beenden räumt den lokalen Dienst auf.
- PayPal wird ausschließlich im Standardbrowser geöffnet; Buttonbild liegt lokal bei.
- WebView2- und .NET-Framework-Voraussetzungen dokumentiert.


## 0.3.0-alpha

- Projekt und Anwendung in SC2OBS umbenannt.
- Eigenes Logo: SC im oberen Bogen der 2, OBS im unteren Strich.
- Windows-Anwendungsicon und Browsericon ergänzt.
- Sichtbaren Markenhinweis in Anwendung und Dokumentation ergänzt.
- Telemetrieumfang und bestehende Einstellungen bleiben erhalten.


## 0.2.0-alpha

- Eigenständige Anwendung ohne zusätzlich gestartete oder mitgelieferte Programme.
- Vollständiger SDK-Instrumentenkatalog: 210 Instrumente in 16 Kategorien.
- Kategorienbuttons mit farbigem Aktivzustand, Suchfeld und gefiltertes Dropdown.
- Datenbeschreibung, Verfügbarkeitsanzeige, kopierbarer OBS-Link und direkte Vorschau.
- Vorschau-Beispieldaten strikt von kopierten OBS-Adressen getrennt.
- Zehn inspirierte Hersteller-/Fraktionsfarbprofile.
- Vier manuell einstellbare Farbrollen mit rechteckigen Farbfeldern, Farbrad, Helligkeit sowie RGB-/Hex-Eingabe.
- Vertragsdetails revisionsabhängig gehalten; Ereignisse kurzzeitig sichtbar; gezielte Schadensimpulse pro Instrument.
- Projektzuordnung <a href="https://www.Projekt1492.de"><img src="assets/projekt1492.jpeg" alt="Projekt1492 Logo" width="32" height="32"> www.Projekt1492.de</a> in Oberfläche, Overlays, Paket und Dokumentation.
- Quellcode weiterhin nicht im aktuellen Repository-Stand enthalten.

## 0.1.0-alpha

Erste Alpha-Version mit einzelnen Statusinstrumenten, lokaler Telemetrieverbindung, geschützter Passphrase-Speicherung und Windows-ZIP.
