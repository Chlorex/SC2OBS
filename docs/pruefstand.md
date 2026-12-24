# Prüfstand 0.8.4-beta

38 automatisierte Anwendungstests einschließlich Herstellerzuordnung, manueller Rückfallfarben, unabhängiger Dashboard-/OBS-Rahmen, dynamischer Schriftgrößen, Persistenz und strikter Optionsvalidierung. Native Prüfungen umfassen Eingabefläche bei 100 % Transparenz und die eng begrenzte Freigabe des Discord-Links.

Mit separatem Testprofil und simuliertem gRPC-Spielserver unter Windows geprüft: Klick auf leeren Dashboardbereich bei 100 % Transparenz, Vordergrund an und Durchklicken aus. Der Zähler der darunterliegenden Testanwendung blieb bei 0. Danach Kachel verschoben und vergrößert; Änderungen wurden gespeichert und die Schrift wuchs mit. Mit Durchklicken an erreichte derselbe Test einen Klick durch eine sichtbare Kachel (Zähler 1).

Browserprüfung: ausgelesener Drake-Hersteller aktiviert dessen Palette; manuelle Vergleichskachel bleibt cyan. Namen und Werte passen nach Berücksichtigung der Rahmenbreite in die Kachel. OBS-Quelle bei 480 × 180 und 960 × 360 geprüft; Schriftgröße wächst von rund 51 auf 103 px. Dashboard- und OBS-Rahmen im Kachelmenü gegensinnig geschaltet und ohne Änderung der OBS-URL live übernommen. Projektlogo wird lokal ausgeliefert; Discord und Website sind verlinkt.

Kein laufendes Star Citizen und keine zwei physischen Monitore getestet. Native Eingaberegression anhand einer eigenen Testanwendung geprüft; Spiele-Vollbild und globale Hotkeys bei aktivem Star Citizen wurden damit nicht verifiziert.

mobiGlas: Im aktuellen SDK-Test unter crates/sc-telemetry-client/tests/integration.rs gibt es eine Mock-Aktion mobiglas. Sie belegt keinen empfangbaren Öffnungs-/Schließzustand und keine Verfügbarkeit im laufenden Spiel. Das Telemetrieschema und seine Ereignisse bieten dafür weiterhin kein Feld. Keine erfundene Erkennung durch Tastenzählen oder fehlende Werte.
