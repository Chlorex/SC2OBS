# Prüfstand – 0.7.0-beta

**www.Projekt1492.de by Chlorex**

## Automatisierte Prüfung

20 Tests prüfen Schemaabdeckung, Formate, Vertragsrevisionen, Farben, Kurven, Einheiten, Datenlücken, Lokalisierungsabdeckung, lokale Einstellungen, Quellen-IDs, Sperren, Rasterwechsel, Validierung und Wiederherstellung sowie die gRPC-/HTTP-/SSE-/DPAPI-Integration einschließlich Neustart.

Der Integrationstest prüft zusätzlich: eingeschränkter Einstellungsschlüssel kann nicht beenden; Ursprungskontrolle für dessen Ausgabe; Quellen-ID bleibt bei Änderungen gleich; Darstellungsdatei bleibt über Neustarts erhalten; Revisionswert im SSE-Strom. Native Prüfungen kontrollieren lokale Sitzung, externe Navigation, PayPal-ID und Sprachressourcen.

## Browserprüfung

- Einrichtung in DE, EN und FR, einschließlich Katalog, Status und Dashboard-Abfrage.
- Farben, Transparenz und Verlauf ändern die Darstellung bei identischer OBS- und Vorschau-Adresse.
- Kachel hinzugefügt, per Rechtsklick gesperrt/entsperrt und per Drag-and-drop verschoben.
- Raster von 5 × 5 auf 6 × 4 geändert; Layout und Sperren nach Neuladen erhalten.
- Vollbild ein-/ausgeschaltet.

## Windows

Eigenes Dashboard-Fenster über die Auswahl im Hauptfenster geöffnet, Vollbild ein-/ausgeschaltet und per Escape verlassen. Das unabhängige Schließen ließ den lokalen Dienst erreichbar. Die französische Oberfläche und die französische native Schließen-Rückfrage wurden sichtbar geprüft. Der bisherige Tray-Mechanismus bleibt erhalten. Das ZIP enthält eine eigenständige Telemetrie-Laufzeit und die WebView2-Anbindung; Installation von Node.js oder SDK ist nicht erforderlich.

## Grenzen

Die Live-Prüfung mit laufendem Star Citizen und OBS bleibt erforderlich. SDK-Werte sind kontextabhängig; Debugwerte benötigen die Spieloption für Debug-Telemetrie. Eine verlässliche verbleibende Gegnerzahl sowie detaillierte Mining-/Salvage-Werte wie Erzgehalt oder RMC-Menge fehlen im untersuchten Schema. Gesundheits-/Schildverlust beweist keinen Schusstreffer. Die EXE ist nicht digital signiert.

## Quelltextveröffentlichung 0.7.0-beta

Abhängigkeiten wurden anhand der Lockdateien im vorbereiteten Quelltext-Checkout installiert. Alle 20 Tests bestanden. Katalog und Tests verwenden ein separat bereitgestelltes SDK über SCDDB_SDK_DIR. Auch Windows-Build, Integrationstest mit der gebauten 0.7.0-beta-Laufzeit und native Prüfungen waren erfolgreich. SDK-Dateien und generierte Kataloge werden nicht veröffentlicht.

## 0.7.1-beta

22 automatisierte Tests einschließlich echtem HTTP-LAN-Zugriff, Zustimmungspflicht, Cookie-Pairing, Origin-Prüfung, gesperrten Fernsteuerungs-Endpunkten, Widerruf und Linkrotation. Native Windows-Policy-Prüfung bestanden. Kein Test mit einem physisch separaten Netzwerkgerät oder dem laufenden Spiel.

## 0.7.2-beta

QR-Anmeldung ohne Redirect: Direkte HTML-Antwort, HttpOnly-/SameSite=Lax-Cookie und ungültige Zugangslinks automatisiert geprüft. Physischer Mobilgerätetest steht aus.

## 0.7.3-beta

Alle 22 automatisierten Tests und die native Windows-Policy-Prüfung bestanden. Browserprüfung: Haupt- und Unterbereiche initial eingeklappt, Aufklappen, Vorschau und Sprachwechsel DE/EN/FR erfolgreich. Windows-Dashboard sichtbar geprüft: F11 blendet Menü aus, obere Kante blendet es ein, Wegbewegen blendet es aus; Escape stellt die normale Ansicht mit sichtbarem Menü wieder her. Der eingebettete Testbrowser unterstützt keinen echten Vollbildwechsel; der Vollbildtest erfolgte daher im nativen Windows-Fenster.

## 0.7.4-beta

27 automatisierte Tests einschließlich unveränderter v1-Sicherung und Migration von Layout, Quellen-IDs, Farben, Sperren und Sprache; Tab-Neustart, unabhängige Duplikate, 100 Zellen, Lösch- und Sperrschutz, semantischer Versionsvergleich sowie Netzwerkbearbeitung von Tabs bestanden. GitHub-Prüfung mit echter öffentlicher API erfolgreich; Fehlerfälle werden isoliert simuliert.

Browserprüfung: Anlegen, Benennen, Duplizieren, Umordnen, direkte Tab-Links, unabhängige Fenster, Raster 1 × 10 und automatischer Wechsel zu Dropdown bei 320 Pixel Breite erfolgreich. Update-Dialog mit simuliertem neuerem Release geprüft: direkter Windows-Download-Link, Später und bleibender Link hinter der Versionsnummer. Keine Fehler in der Browserkonsole. Es wurde kein Testdownload einer simulierten Version ausgelöst.

Windows-Paket zusätzlich sichtbar geprüft: bestehende drei Tabs geladen, Vollbild blendet das Menü aus, obere Kante blendet es samt Tabs ein. Tab-Wechsel im Vollbild lädt dessen unabhängiges 1 × 10-Raster.
