# Architektur – 0.5.0-alpha

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

SC2OBS verbindet sich mit dem dokumentierten lokalen gRPC-Telemetriedienst von Star Citizen. Eine gemeinsame Zustandsverwaltung bereitet aktuelle Werte auf und liefert diese über HTTP und Server-Sent Events an Einrichtung und OBS-Browserquellen. SC2OBS.exe ist das native Windows-Fenster mit Tray-Symbol; SC2OBS.Telemetry.exe ist der automatisch gestartete lokale Telemetriedienst.

Der Telemetriedienst enthält die offizielle Node.js-Laufzeit 24.24.0, gRPC-/Protobuf-Abhängigkeiten, eigene Weboberflächen, den SDK-5.0.4-Deskriptor und den daraus abgeleiteten Instrumentenkatalog. Installation von Node.js oder SDK ist nicht erforderlich. Das Einrichtungsfenster verwendet WinForms (.NET Framework 4.8) und WebView2 1.0.4402.50. Ein benutzerspezifischer Mutex und ein lokales Windows-Ereignis verhindern doppelte Fenster und öffnen eine ausgeblendete Instanz erneut. Die Schließen-Auswahl blendet das Fenster aus oder beendet den authentifizierten lokalen Dienst und das Tray-Symbol.

Der Katalog deckt jeden der 179 einfachen oder wiederholten SDK-Datenpfade ab und ergänzt strukturierte Anzeigen für Messwertpaare, Verfügbarkeitszustände und nachvollziehbare Zusammenfassungen. Insgesamt sind es 210 Instrumente. Kategorien, Datenpfade, Typen und Einheiten stehen in der [Liste](datenkatalog.md).

Die Verwaltung ist durch einen pro Start erzeugten lokalen Schlüssel und Host-/Origin-Prüfungen geschützt. Die Passphrase bleibt im Empfänger und wird nicht an Instrumentseiten oder Logs übertragen. Optional ist sie per Windows-DPAPI für das aktuelle Windows-Konto gespeichert.

Verbindungsabbrüche führen nach zwei Sekunden zum nächsten Versuch; eine abgelehnte Passphrase muss neu eingegeben werden. Neue Verbindungen, Kontextwechsel und Lebensereignisse setzen Vergleichswerte zurück. Vertragsdetails werden nur innerhalb derselben Revision zwischengespeichert. Wiederholte Frame-Sequenzen gelten nicht als neue Daten.

Die markierte Beispielvorschau wird ausschließlich über einen gesonderten Vorschauparameter erzeugt. Kopierte OBS-Adressen enthalten diesen Parameter nicht. Farben werden über ein validiertes Profil oder vier sechsstellige RGB-Hex-Werte in der URL bestimmt.

Es gibt keine Spielsteuerung, Cloud-Anbindung oder Sitzungsaufzeichnung. Der Anwendungscode bleibt derzeit lokal; das Repository enthält Dokumentation und Release-Verweise.

## Spenden

Der PayPal-Button nutzt die von Chlorex vorgegebene hosted_button_id UEJWNQLDVGCX2. Buttonbild und Anwendung werden lokal ausgeliefert; es wird kein Tracking-Pixel eingebunden. Erst nach Klick öffnet sich die HTTPS-Spendenseite im Standardbrowser. Es werden weder Passphrase noch Telemetrie an PayPal übergeben. Die Anwendung verarbeitet keine Zahlungsdaten. Externe Navigation im eingebetteten Fenster wird blockiert bzw. für freigegebene HTTPS-Seiten an den Standardbrowser weitergereicht.

## Verlaufskurven und Transparenz

Ein gemeinsames Browsermodul klassifiziert geeignete numerische Einzelwerte und wandelt die Rohzahl in die angezeigte Einheit um. Jede OBS-Browserquelle hält höchstens 122 Punkte für 60 Sekunden im Arbeitsspeicher (bis zu zwei Punkte pro Sekunde). Vom lokalen Dienst gelieferte Empfangszeit und Kontextgeneration verhindern doppelte Samples durch wiederholte SSE-Snapshots und verbinden keine unterschiedlichen Spielkontexte. Für reine Fortbewegungswechsel bleibt der Verlauf erhalten.

Transparenz und Kurvenwahl werden als URL-Parameter übertragen. Die Beispielvorschau enthält separat gekennzeichnete künstliche Daten; Live-Links erzeugen keine Beispiele. Die Messreihen werden nicht auf Festplatte gespeichert und nicht an externe Server übertragen.
