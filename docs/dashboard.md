# Dashboard – 0.7.4-beta

**www.Projekt1492.de by Chlorex**

## Öffnen

In der Einrichtung neben dem Verbindungsstatus **Dashboard öffnen** anklicken. Die Abfrage bietet Browser, Anwendungsfenster und Abbrechen. Im Windows-Paket funktioniert das Anwendungsfenster auch dann, wenn die Einrichtung gerade im Browser geöffnet ist. Das Fenster wird von der laufenden SCDDB-Instanz verwaltet. Das Tray-Menü bietet ebenfalls Dashboard. Direktaufruf: http://127.0.0.1:29420/dashboard.

## Kacheln

**Kachel hinzufügen** oder einen freien Rasterplatz anklicken. Kategorie und Instrument wählen. Optional Titel, Palette, manuelle Farben, Hintergrundtransparenz, Verlauf und Sperrstatus einstellen. Speichern übernimmt das Profil. Im Dashboard werden keine künstlichen Spielwerte erzeugt; ohne aktuelle Daten zeigt eine Kachel ihren Titel und einen entsprechenden Hinweis.

Rechtsklick oder die Schaltfläche **⋯** einer Kachel öffnet Einstellungen, OBS-Link kopieren, Sperren/Entsperren und Entfernen. Eine gesperrte Kachel muss vor dem Ändern, Entfernen oder Verschieben entsperrt werden. **Alle sperren/entsperren** wirkt auf das gesamte Raster. Tastatur: Kachel fokussieren und die Kontextmenütaste bzw. Umschalt+F10 drücken.

## Verschieben und Größe

Ungesperrte Kacheln ziehen und auf einem freien Platz oder einer anderen ungesperrten Kachel ablegen. Bei einem belegten Ziel werden die Plätze getauscht. Ein gesperrtes Ziel kann nicht überschrieben werden.

Standard sind 5 Spalten und 5 Zeilen. Beide Richtungen lassen sich pro Tab unabhängig auf 1 bis 10 einstellen. Das Raster füllt den verfügbaren Fensterbereich; jede Kachel erhält denselben Anteil an Breite und Höhe. Das gilt auch im Vollbild. Verkleinern wird abgelehnt, wenn Kacheln nicht hineinpassen oder eine gesperrte Kachel außerhalb des neuen Rasters läge. Dabei werden keine Kacheln gelöscht.

**Vollbild** schaltet die Ansicht um. Im Anwendungsfenster funktionieren außerdem F11 und Escape zum Zurückkehren. Das Schließen des Dashboard-Fensters allein lässt SCDDB und die OBS-Quellen weiterlaufen. Beenden der Hauptanwendung schließt auch das Dashboard.

## Eigene OBS-Quelle pro Kachel

Jede Dashboard-Kachel hat ein unabhängiges Darstellungsprofil. **OBS-Link kopieren** im Kontextmenü liefert ihre feste Quellen-ID. Nach einmaligem Einfügen in OBS erscheinen spätere Änderungen an dieser Kachel automatisch in derselben Browserquelle. Das Standardprofil desselben Instruments in der Einrichtung bleibt davon unabhängig.

## Sprache und Speicherung

DE / EN / FR gilt für alle Ansichten gemeinsam und bleibt gespeichert. Layout, Profile und Sperren liegen lokal in display-settings.json im Datenordner. Die Messwertkurven werden dort nicht gespeichert. Das Dashboard verteilt einen gemeinsamen lokalen Telemetriestrom an alle Kacheln und öffnet keine eigene Spielverbindung je Kachel.

Im Vollbild ist die obere Menüleiste ausgeblendet; das Raster nutzt die gesamte Fensterhöhe. Den Cursor ganz an den oberen Rand bewegen, um die Leiste über den Kacheln einzublenden. Beim Verlassen der Leiste wird sie wieder ausgeblendet. Die obere Kante lässt sich auch antippen oder per Tastatur fokussieren. Außerhalb des Vollbilds bleibt das Menü sichtbar.

## Tabs

Mit **+** einen Tab anlegen und benennen. Alle Ansichten sind zentral gespeichert und nach Netzwerkfreigabe auch auf anderen Geräten auswählbar. Jede geöffnete Ansicht wählt ihren Tab unabhängig; ein Wechsel schaltet andere Geräte nicht um. Direkte Links enthalten `?tab=<ID>`. Ein erstmaliger Netzwerkzugriff benötigt weiterhin den aktuellen QR-Zugangslink.

Bei ausreichend Platz erscheinen Tab-Schaltflächen, sonst ein Dropdown. Rechtsklick auf einen Namen oder die Schaltfläche **⋯** öffnet das Menü: Umbenennen, Löschen, Duplizieren, Nach vorne/hinten verschieben und Link kopieren. Der letzte Tab kann nicht gelöscht werden. Löschen fragt nach und entfernt auch die zugehörigen Kacheln. Duplikate erhalten unabhängige Quellen-IDs; Änderungen beeinflussen das Original nicht. Bis zu 32 Tabs mit jeweils höchstens 100 Kacheln sind möglich.

Zeilen und Spalten gelten ausschließlich für den aktuellen Tab und erlauben jeweils 1–10. Beim Verkleinern gelten die bisherigen Schutzregeln für belegte und gesperrte Kacheln.

Beim Update von 0.7.3 oder älter wird das bisherige Dashboard als **Dashboard 1** übernommen. Die alte Datei wird unverändert als `display-settings.json.v1-backup` neben den Einstellungen gesichert. Quellen-IDs für OBS bleiben erhalten. Die neue Datei verwendet Formatversion 2; bei einem Downgrade auf ältere Programme vorher die Sicherung wiederherstellen.
