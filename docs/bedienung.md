# Bedienung – 0.5.0-alpha

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

## Daten auswählen

Unter **Instrumentenkatalog** eine Kategorie anklicken. Der aktive Button hebt sich farblich ab. Das Dropdown enthält ausschließlich Instrumente dieser Kategorie; **Alle** zeigt den vollständigen Katalog. Das Suchfeld filtert innerhalb der Kategorie nach Name, Datenpfad und Beschreibung.

Die Auswahl aktualisiert Beschreibung, Verfügbarkeit, OBS-Link und Vorschau. Die [vollständige Liste](datenkatalog.md) enthält 210 Instrumente. Spielzustand und Telemetrieoptionen bestimmen, welche Werte tatsächlich vorliegen. Debugwerte benötigen „Game Telemetry Debug Info“.

Wiederholte Daten wie Waffen, Gegenmaßnahmen oder Ortsnamen werden als indizierte Textlisten dargestellt. Schildseiten sind zusätzlich einzeln auswählbar. Missionsziel-Zähler zählen Aufgaben, keine Gegner. Die SDK-Schnittstelle enthält keinen verlässlichen Zähler verbleibender Gegner; dafür wird kein erfundener Wert angeboten.

## OBS-Link und Vorschau

Nach Instrument- und Farbauswahl **Link kopieren** wählen. In OBS eine Browserquelle mit **480 × 180** anlegen und den Link einfügen. Instrument und Farben sind Teil der Adresse. Jede Quelle ist unabhängig positionier- und skalierbar.

Die eingebettete Vorschau zeigt bei fehlenden Live-Daten ein ausdrücklich als **VORSCHAU / BEISPIELDATEN** markiertes Beispiel. Dieser Vorschauparameter ist nicht im kopierten OBS-Link enthalten. Der Stream zeigt nur aktuelle Live-Daten oder ausdrücklich aktivierte **DEMO**-Daten. Ohne Wert bleibt das Instrument transparent.

Textlisten und längere Texte werden im kompakten Instrument umgebrochen und bei Bedarf auf zwei Zeilen begrenzt. Der vollständige formatierte Wert ist als Titel hinterlegt; in der Einrichtung stehen Datenpfad und SDK-Beschreibung zusätzlich zur Verfügung.

## Farben

Im Dropdown **Hersteller / Fraktion** ein Profil wählen oder **Manuelle Farbanpassung**. In der manuellen Auswahl erscheinen vier rechteckige Farbfelder. Ein Klick öffnet Farbrad, Helligkeit, System-Farbwähler sowie RGB- und Hex-Eingabe. **Farbe übernehmen** aktualisiert Vorschau und Link. Details: [Farben](farben.md).

## Vorschau, Verlauf und Hintergrund

Direkt nach der Instrumentauswahl folgt **03 / OBS-Link & Vorschau**, danach **04 / Overlay-Farben**. Bei geeigneten Zahlenwerten erscheint der Haken **Verlaufskurve anzeigen · letzte 60 Sekunden**. Bei Herzfrequenz ist er standardmäßig gesetzt; die Wahl wird pro Instrument gespeichert. Namen, Statusschalter, Auswahlnummern und Listen bieten keine Kurve.

Unter den Farben steht **Hintergrundtransparenz**, Standard 50 %. 0 % bedeutet deckend, 100 % vollständig transparent. Text, Rahmen und Kurve behalten ihre Farbe. Transparenz und Kurvenwahl stehen im kopierten OBS-Link. Nach Änderungen den Link in OBS ersetzen.

Details und Grenzen stehen unter [Overlay](overlay.md).

## Schaden, Kontext und Datenlücken

Die automatische Gesundheitsanzeige wechselt zwischen Schiffszustand im Pilotensitz und Spielergesundheit in FPS, EVA, Passagiersitz und Turm. Die separat auswählbaren Spieler- und Schiffswerte behalten ihre eigene Bedeutung.

Sinkende Gesundheits- und Schildwerte lösen einen kurzen Impuls am betroffenen Instrument aus. Beim Spieler gehören Stürze und Umgebungsschaden dazu. Schildumschaltungen können ebenfalls Wertverluste erzeugen. Das ist kein Schusstrefferzähler. Sitzwechsel, Lebensereignisse und Wiederverbindungen setzen Vergleichswerte zurück.

Nach zwei Sekunden ohne neue Frame-Sequenz verschwinden veraltete Werte. Fehlende optionale Werte bleiben fehlend; Null Prozent und 0 m/s sind gültig. Vertragsdetails werden revisionsabhängig gehalten; die letzte Ereignisliste wird für drei Sekunden angezeigt.

## Lokale Daten

Verarbeitung und Dienste bleiben auf 127.0.0.1, Ports 2942 und 29420. Es gibt keine Cloud-Übertragung. Mit OBS veröffentlichst du die von dir ausgewählten Instrumentwerte. Die optionale Passphrase wird per Windows-DPAPI für dein Windows-Konto gespeichert und nicht an OBS übertragen.

Verbindungseinstellungen liegen unter **%LOCALAPPDATA%\CitizenHUD**. Die Auswahl des Designers wird im lokalen Browserspeicher behalten. Jeder kopierte Link enthält seine eigene Farbkonfiguration. session.json enthält einen lokalen Verwaltungsschlüssel und gehört nicht in einen Stream.

Zum Beenden **Begleitprogramm beenden** wählen. Nach dem Beenden lässt sich der Einstellungsordner zum Löschen gespeicherter Verbindungsdaten entfernen. Support und Datenschutzkontakt: [GitHub Issues](https://github.com/Chlorex/SC2OBS/issues).

## Fenster schließen und Systemtray

Beim Klick auf das Fenster-X oder Alt+F4 erscheint eine Auswahl:

- **Beenden:** schließt Fenster, Tray-Symbol und Telemetriedienst. OBS erhält anschließend keine aktuellen Werte mehr.
- **Im Tray weiterlaufen:** blendet nur das Fenster aus; die Telemetrie bleibt aktiv.
- **Abbrechen:** lässt das Fenster geöffnet.

Rechtsklick auf das SC2OBS-Symbol: **Öffnen**, **Spenden**, **Schließen**. Öffnen und Doppelklick stellen das Fenster wieder her. Schließen beendet das Programm vollständig. Ein erneuter Start von SC2OBS.exe öffnet die laufende Instanz erneut. Windows kann das Symbol unter „Ausgeblendete Symbole“ einsortieren.

## Freiwillige Spende

Unter der Versionsnummer befindet sich der PayPal-Button. Er und der Tray-Menüpunkt Spenden öffnen dieselbe Spendenseite im Standardbrowser. Die Zahlung erfolgt ausschließlich bei PayPal; ein Klick löst keine Zahlung aus.
