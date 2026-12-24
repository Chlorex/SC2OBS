# Architektur – 0.8.4-beta

<a href="https://www.Projekt1492.de"><img src="../assets/projekt1492.jpeg" alt="Projekt1492 Logo" width="32" height="32"> www.Projekt1492.de</a>

SCDDB.exe verwaltet Windows-Fenster und Tray; SCDDB.Telemetry.exe stellt den lokalen gRPC-Empfänger und HTTP-Dienst bereit. Die Telemetrieverbindung bleibt auf 127.0.0.1:2942, die Ansichten auf 127.0.0.1:29420. Der Dienst enthält die offizielle Node.js-Laufzeit 24.24.0, gRPC/Protobuf, Weboberflächen, SDK-5.0.4-Deskriptor und Instrumentenkatalog. Windows-Fenster verwenden WinForms (.NET Framework 4.8) und WebView2 1.0.4402.50.

## Live-Profile und Dashboard

Darstellungsprofile, Standardzuordnungen, Sprache und Dashboard liegen in einer lokal atomar geschriebenen JSON-Datei. Validierte Einzeloperationen verhindern das Überschreiben paralleler Änderungen. Profile haben feste zufällige IDs. Gesperrte Kacheln können auch über die lokale API nicht verändert oder verschoben werden. Jeder der bis zu 32 Tabs besitzt ein freies, relatives Rechtecklayout mit 10–100 px Rasterweite und höchstens 100 Kacheln. Die Auswahl des aktiven Tabs bleibt im jeweiligen Browserfenster; Layout und Reihenfolge werden zentral gespeichert. Einstellungen im Format 1 werden mit Sicherung nach Format 2 übernommen.

Ein Revisionswert im bestehenden SSE-Strom kündigt Änderungen an. Betroffene Seiten laden die bereinigten Darstellungsdaten neu und aktualisieren ihre Renderer ohne Navigation. Dashboard und OBS verwenden denselben Instrument-Renderer. Das Dashboard hat einen gemeinsamen Telemetriestrom für alle Kacheln; es erzeugt keine separaten Spielverbindungen oder Browser-Frames je Kachel.

Ein benutzerspezifischer Windows-Mutex und getrennte Öffnen-/Dashboard-Ereignisse verhindern doppelte Anwendungsinstanzen. Der Dashboard-Button kann ein Standardbrowser-Fenster oder ein eigenständiges, von der Hauptanwendung verwaltetes WebView2-Fenster öffnen. Das Dashboard-Fenster hat eigenen Vollbildzustand und kann unabhängig geschlossen werden.

## Berechtigungen

Verbindungssteuerung, gespeicherte Passphrase und Beenden verlangen weiterhin den pro Start erzeugten Verwaltungsschlüssel. Die direkt aufrufbare Webansicht erhält nach einer Prüfung auf gleichen Ursprung einen separaten, beschränkten Schlüssel für Anzeigeeinstellungen, freigegebene Spielaktionen und das Öffnen des Dashboard-Fensters. Dieser Schlüssel erlaubt weder Passphrasenzugriff noch Verbindungssteuerung oder Beenden. Beide Schlüssel fehlen in OBS-Links und Darstellungsdaten. Host-, Origin- und Schema-Prüfungen schützen die lokalen Endpunkte.

## Lokalisierung

Ein gemeinsamer DE/EN/FR-Katalog liefert UI-Texte, Instrumentbezeichnungen, Enum-Zustände und Windows-Dialoge. Zahlen und Zeitstempel verwenden das gewählte Gebietsschema. Namen, Missionsinhalte und API-Pfade bleiben unverändert. Originale SDK-Kommentare sind separat aufklappbar.

## Datenverarbeitung

179 einfache bzw. wiederholte SDK-Datenpfade ergeben mit Zusatzanzeigen 210 Instrumente. Vertragsdetails werden revisionsabhängig gehalten, Ereignisse kurz angezeigt und veraltete Werte nach zwei Sekunden ausgeblendet. Gesundheits-/Schildverlust löst Wertverlustimpulse aus; er beweist keinen Schusstreffer.

Jede Instrumentinstanz hält höchstens 122 Kurvenpunkte für 60 Sekunden im Speicher. Empfangszeit und Kontextgeneration verhindern doppelte Samples und Verbindungen unterschiedlicher Spielkontexte. Keine dauerhafte Messwertaufzeichnung und kein Tracking. PayPal öffnet nur nach Nutzeraktion im Standardbrowser; das Buttonbild liegt lokal bei.

## Externes SDK im Quelltext-Build

SDK-Schemas und Feldkatalog bleiben außerhalb des Git-Repositorys. SCDDB_SDK_DIR gibt den lokalen SDK-Pfad an. app/catalog.json, SDK-Deskriptor und eine lokale Katalogdokumentation werden beim Start bzw. Build erzeugt und von Git ausgeschlossen. Der Anwendungsquelltext enthält die eigene Logik und die zur Integration notwendigen API-Bezeichner.

Der ausdrücklich freizugebende LAN-Dienst verwendet einen separaten IPv4-Listener auf TCP 29421. Zugriff erfordert einen zufälligen, pro Freigabe erneuerten Zugangslink. Nach Pairing dient ein HttpOnly-/SameSite=Lax-Cookie zur Anmeldung. Die Fernschnittstelle erlaubt nur Dashboard-Anzeige und Anzeigeeinstellungen; Verwaltungsaktionen bleiben lokal. Widerruf schließt auch aktive Verbindungen. Keine automatische Firewall-Regel.

## Fensterweise Overlays ab 0.8.3-beta

Das Hauptfenster verwendet weiterhin WinForms. Native Dashboards verwenden WPF mit WebView2CompositionControl aus derselben WebView2-SDK-Version. Eine einzelne Oberfläche zeichnet Hintergrund-Alpha und Webinhalt; die frühere Farbausblendung und das separate Hintergrundfenster entfallen. Unabhängige native Fenster besitzen keine versteckte WinForms-Besitzerbindung. Vordergrund wird je Fenster über Topmost und SetWindowPos ohne Aktivierung gesetzt.

Dashboard-Optionen liegen unter dashboardWindowPreferences mit begrenzten Fensterplätzen window-1 bis window-32. Die Webansicht verwendet die eigene Fensterkennung; Browser-Tabs speichern ihre eigenen Optionen in sessionStorage. dashboardAppearance ist nur noch der Standard für Fenster ohne eigene Werte. Globale Altwerte für Durchklicken/Vordergrund werden beim Lesen neuer Fenster ignoriert. window-recover schaltet die Durchklick-Einstellung aller bekannten nativen Fenster aus, ohne Layout oder Farben zu verändern.
