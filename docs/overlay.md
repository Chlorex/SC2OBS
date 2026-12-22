# OBS-Overlay – 0.5.0-alpha

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

Jedes Instrument bleibt eine eigenständige OBS-Browserquelle mit **480 × 180**. Titel und Messwert sind zentriert, der Titel ist größer. Projektzeile und SC/LIVE-Kennung erscheinen im Overlay nicht mehr. Die Kennzeichnung für Demo- und Vorschauwerte bleibt sichtbar.

## Anordnung

Nach **02 / Instrumentenkatalog** folgt **03 / OBS-Link & Vorschau**. **04 / Overlay-Farben** steht darunter. Änderungen am Instrument aktualisieren Link und Vorschau.

## Verlaufskurve

Bei geeigneten numerischen Einzelwerten ist **Verlaufskurve anzeigen · letzte 60 Sekunden** verfügbar. Beispiele: Herzfrequenz, Geschwindigkeit, Schilde, Gesundheit, Temperaturen, FPS und Ping. Für Texte, Statusschalter, Listen, Zeitstempel und Auswahlnummern gibt es keine Kurve. Die [vollständige Instrumentenliste](datenkatalog.md) zeigt die Eignung pro Feld.

**Herzfrequenz (`actor.vitals.heartRate`) hat die Kurve standardmäßig eingeschaltet.** Sie lässt sich ebenfalls deaktivieren. Die Einstellung wird pro Instrument lokal gespeichert. Jeder kopierte Link enthält seine eigene Kurvenwahl.

Der Verlauf zeigt bis zu 60 Sekunden und baut sich mit den eintreffenden Messwerten auf. Kleine Skalenwerte links geben Minimum und Maximum der dargestellten Achse an. Prozentwerte nutzen mindestens 0–100 %, andere Werte eine automatisch angepasste Skala. Die Einheit entspricht dem Zahlenwert des Instruments.

Die Quelle hält maximal 122 Messpunkte im Arbeitsspeicher und übernimmt bis zu zwei Punkte pro Sekunde. Zwischenzeitliche Messspitzen können dadurch verloren gehen. Wiederholte SSE-Ausgaben desselben Spiel-Frames erzeugen keine zusätzlichen Messpunkte. Bei Neuladen, neuer Verbindung, Respawn, Wechsel von Spieler/Schiff oder mindestens zwei Sekunden ohne frische Messwerte beginnt eine neue Kurve. Reines Gehen/Laufen setzt sie nicht zurück.

Die gekennzeichnete Beispielvorschau kann bereits eine künstliche Kurve zeigen. Der kopierte OBS-Link enthält keinen Vorschauparameter und erzeugt keine künstlichen Spielwerte. Eine echte Quelle zeigt bei fehlenden Werten weiterhin kein Instrument.

## Hintergrundtransparenz

Unter **04 / Overlay-Farben**:

- **0 %:** Hintergrund deckend.
- **50 %:** Standard, halbtransparenter Hintergrund.
- **100 %:** Hintergrund vollständig transparent.

Text, Rahmen, Balken und Kurve bleiben sichtbar. Auch die Hintergrundfläche eines Schadensimpulses berücksichtigt den Regler. Farbprofil und manuelle Farbanpassung bleiben unabhängig davon nutzbar.

## OBS-Link aktualisieren

Beispiel für Herzfrequenz mit Kurve und 50 % Hintergrundtransparenz:

`http://127.0.0.1:29420/overlay?field=actor.vitals.heartRate&theme=rsi&transparency=50&history=1`

Nach Änderungen **Link kopieren** wählen und die URL der betreffenden OBS-Browserquelle ersetzen. Bestehende Quellen ändern ihre Einstellungen erst mit einer neuen URL. Ältere Links ohne Transparenzparameter verwenden 50 %; Herzfrequenz ohne Kurvenparameter verwendet ihre eingeschaltete Standardeinstellung.

## Datenschutz

Es ist keine Tracking-Funktion eingebaut. Die Kurvenmesswerte bleiben im Speicher der jeweiligen lokalen Browserquelle und werden weder dauerhaft gespeichert noch an externe Server übermittelt. Nur Instrumentauswahl, Farb- und Darstellungspräferenzen werden lokal gespeichert.
