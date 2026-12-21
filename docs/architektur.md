# Architektur – 0.2.0-alpha

**[www.Projekt1492.de by Chlorex](https://www.Projekt1492.de)**

Citizen HUD verbindet sich mit dem dokumentierten lokalen gRPC-Telemetriedienst von Star Citizen. Eine gemeinsame Zustandsverwaltung bereitet aktuelle Werte auf und liefert diese über HTTP und Server-Sent Events an Einrichtung und OBS-Browserquellen. Die einzige Anwendung im Windows-Paket ist CitizenHUD.exe.

Die EXE enthält die offizielle Node.js-Laufzeit 24.24.0, gRPC-/Protobuf-Abhängigkeiten, eigene Weboberflächen, den SDK-5.0.4-Deskriptor und den daraus abgeleiteten Instrumentenkatalog. Installation von Node.js oder SDK ist nicht erforderlich. Das Einrichtungsfenster öffnet als Edge-Appfenster oder im Standardbrowser.

Der Katalog deckt jeden der 179 einfachen oder wiederholten SDK-Datenpfade ab und ergänzt strukturierte Anzeigen für Messwertpaare, Verfügbarkeitszustände und nachvollziehbare Zusammenfassungen. Insgesamt sind es 210 Instrumente. Kategorien, Datenpfade, Typen und Einheiten stehen in der [Liste](datenkatalog.md).

Die Verwaltung ist durch einen pro Start erzeugten lokalen Schlüssel und Host-/Origin-Prüfungen geschützt. Die Passphrase bleibt im Empfänger und wird nicht an Instrumentseiten oder Logs übertragen. Optional ist sie per Windows-DPAPI für das aktuelle Windows-Konto gespeichert.

Verbindungsabbrüche führen nach zwei Sekunden zum nächsten Versuch; eine abgelehnte Passphrase muss neu eingegeben werden. Neue Verbindungen, Kontextwechsel und Lebensereignisse setzen Vergleichswerte zurück. Vertragsdetails werden nur innerhalb derselben Revision zwischengespeichert. Wiederholte Frame-Sequenzen gelten nicht als neue Daten.

Die markierte Beispielvorschau wird ausschließlich über einen gesonderten Vorschauparameter erzeugt. Kopierte OBS-Adressen enthalten diesen Parameter nicht. Farben werden über ein validiertes Profil oder vier sechsstellige RGB-Hex-Werte in der URL bestimmt.

Es gibt keine Spielsteuerung, Cloud-Anbindung oder Sitzungsaufzeichnung. Der Anwendungscode bleibt derzeit lokal; das Repository enthält Dokumentation und Release-Verweise.
