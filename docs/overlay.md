# Live-OBS-Quellen – 0.8.5-beta

<a href="https://www.Projekt1492.de"><img src="../assets/projekt1492.jpeg" alt="Projekt1492 Logo" width="32" height="32"> www.Projekt1492.de</a>

Jedes Instrument ist eine eigenständige OBS-Browserquelle mit **480 × 180**. Titel und Messwerte sind zentriert; Projektzeile und SC/LIVE-Kennung sind entfernt. Demo- und Vorschauwerte bleiben gekennzeichnet.

## Feste Quellen-ID

Instrument auswählen und den Link einmal in OBS einfügen. Der Link hat die Form:

    http://127.0.0.1:29420/overlay?source=<Quellen-ID>

Farben, Transparenz, Verlauf und Sprache kommen aus den lokal gespeicherten Einstellungen und werden bei Änderungen automatisch aktualisiert. Die Quellen-ID und die URL bleiben gleich; ein Neuladen in OBS ist nicht nötig. Jede Instrumentauswahl hat ein eigenes Standardprofil. Beim Wechsel zu einem anderen Instrument werden dessen Einstellungen geladen.

Dashboard-Kacheln besitzen unabhängige Profile und können über ihr Kontextmenü eigene feste OBS-Links liefern. So sind auch unterschiedliche Varianten desselben Instruments möglich.

## Ältere Links

Links mit field= oder den früheren widget-Namen funktionieren weiter. Sobald für das Instrument ein Standardprofil gespeichert ist, folgen diese Links dessen Einstellungen. Ihre alten Farbparameter werden dann durch das Live-Profil ersetzt. Mehrere alte Links desselben Instruments teilen dieses Profil. Ohne vorhandenes Standardprofil gelten die ursprünglichen URL-Einstellungen, mit 50 % Transparenz als Standard.

Quellen-IDs bleiben beim Update erhalten, solange der Datenordner beibehalten wird. Wird er gelöscht oder eine einzelne Browserquelle auf einen anderen PC ohne Einstellungsdatei übertragen, fehlt das zugehörige Profil und die Quelle bleibt leer.

## Vorschau und Verlauf

Direkt nach der Instrumentauswahl folgt **03.1 / OBS-Link & Vorschau**, darunter **03.2 / Overlay-Farben**. Geeignete Einzelmesswerte bieten einen Haken für die letzten 60 Sekunden. Bei Herzfrequenz ist er standardmäßig gesetzt. Für Namen, Listen, Statusschalter, Auswahlnummern und Zeitstempel gibt es keine Kurve. Die [Instrumentenliste](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/) zeigt die Eignung.

Live-Verläufe bauen sich mit eintreffenden Messwerten auf. Es bleiben höchstens 122 Punkte bzw. 60 Sekunden im Speicher. Fehlende Werte, Verbindungswechsel, Respawn und Spieler-/Schiffswechsel beginnen eine neue Kurve. Reines Gehen/Laufen setzt sie nicht zurück. Zwischenzeitliche Messspitzen können bei der Begrenzung auf zwei Punkte je Sekunde verloren gehen.

Die Achsenwerte stehen links; Prozentwerte verwenden mindestens 0–100 %, andere Werte eine angepasste Skala. Zahlenformat und Titel folgen der gewählten Sprache. Die Kennzeichnung Vorschau erlaubt künstliche Beispielwerte und Beispielkurven nur im Einrichtungsfenster. Der kopierte OBS-Link enthält keinen Vorschauparameter.

## Transparenz

0 % bedeutet deckender Hintergrund, 50 % ist Standard und 100 % vollständig transparent. Text, Rahmen, Balken und Kurve bleiben sichtbar. Die Hintergrundfläche eines Schadensimpulses berücksichtigt den Regler ebenfalls.

## Datenschutz

Keine Tracking-Funktion. Messwertverläufe bleiben im Speicher der lokalen Browserquelle. Nur Darstellungspräferenzen und Dashboard-Layout werden lokal gespeichert. Die Übernahme der Einstellungen verwendet ausschließlich den lokalen SCDDB-Dienst.
