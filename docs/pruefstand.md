# Prüfstand – 0.4.0-alpha

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

## Automatisierte Prüfung

Elf Tests prüfen vollständige Schemaabdeckung, eindeutige Katalogeinträge, Typformatierung, Listen, G-Belastung, fehlende Werte, Vertragsrevisionen, vier Farbrollen, Farbkonvertierung, URL-Validierung, entfernte Integration, Authentifizierung, Protobuf-Übertragung, HTTP/SSE, Logo-/Icon-Routen, Markenhinweis, DPAPI-Speicherung, Programmneustart, Datenlücken und Schadenserkennung.

Die vollständige Abdeckung wurde gegen die TelemetryStreamResponse-Struktur der SDK-Protobuf-Schemas geprüft: **179 Datenpfade**, zusammen mit strukturierten und abgeleiteten Anzeigen **210 Instrumente in 16 Kategorien**.

## Windows-Fenster und Tray

- Eigene Windows-Oberfläche mit eingebettetem WebView2 und lokalem PayPal-Button unter der Versionsnummer geprüft.
- Schließen-Rückfrage mit Beenden / Im Tray weiterlaufen / Abbrechen sichtbar geprüft.
- Fenster in den Tray ausgeblendet: lokaler Dienst, SSE-Demodaten und Overlay-Adresse blieben verfügbar.
- Zweiter Start öffnete das vorhandene Fenster mit unverändert aktiver Demo erneut.
- Beenden im Dialog schloss Oberfläche und lokalen Dienst.
- Native Prüfungen validieren Sitzung, lokale Herkunft, erlaubte externe HTTPS-Adressen und die PayPal-Button-ID.
- Die neue Zahlungsfunktion wurde ohne Durchführung einer Zahlung geprüft.

## Browserprüfung

- Kategorienwahl reduziert den Inhalt des Dropdowns und markiert den aktiven Button.
- Instrumentauswahl aktualisiert Link und gekennzeichnete Vorschau.
- Manuelle Farbanpassung zeigt vier Farbfelder und öffnet einen Dialog mit Farbrad, RGB und Hex.
- Die geprüfte Eingabe #FF5500 wird zu RGB 255 / 85 / 0 und erscheint korrekt in Link und Vorschau.

## Grenzen

Die Live-Prüfung mit Star Citizen und OBS bleibt erforderlich. SDK-Werte sind kontextabhängig; Debugwerte benötigen die Spieloption für Debug-Telemetrie. Nicht jedes Instrument hat in jeder Spielsituation Daten. Im SDK ist keine verlässliche verbleibende Gegnerzahl enthalten. Mining- und Salvage-Detailwerte wie Erzgehalt oder RMC-Menge fehlen im untersuchten Schema.

Gesundheits- und Schildverlust beweisen keinen Schusstreffer. Mehrere Treffer zwischen Frames sind nicht einzeln rekonstruierbar. Der Schiffszustand ist ein optionaler Gesamtwert, keine Komponentenkarte. Die eigene EXE ist nicht digital signiert und wird als Alpha-Version bereitgestellt.
