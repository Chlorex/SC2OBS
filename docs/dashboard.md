# Dashboard – 0.8.4-beta



- Freies Kachellayout: Raster mit 10–100 px Punktabstand, Verschieben am Pfeilkreuz, Größenänderung an Rändern und Ecken, Kollisionsschutz und Tab-Sperre. Neue Tabs zeigen nur das leere Punktraster. Positionen und Größen passen sich anteilig an andere Fenstergrößen an.
- Zentrale Hersteller-/Fraktions-Farbwahl neben DE / EN / FR; Kacheln behalten ihre eigenen Farben.
- 04 / Dashboard: Mehrere Anwendungsfenster erlauben; beim erneuten Öffnen zwischen neuem und vorhandenem Fenster wählen. Alle Fenster teilen dieselben Tabs.
- Aktor-Kacheln: Die vom Spiel gemeldeten Aktionen sind nach Spielkategorie gruppiert. Passende Sensoren lassen sich per Rechtsklick mit ihrem SDK-Aktor kombinieren. „Nur Aktor anzeigen“ bietet eigenständige Aktionstasten.
- Game Telemetry Actions muss im Spiel aktiviert sein. Jeder Tastendruck löst genau einen dokumentierten Aufruf aus; keine automatische Aktion aus Telemetrie. OBS-Quellen bleiben reine Anzeigen.
- Bestehende Quellen-IDs, Farben und Tabs bleiben erhalten; vor der Übernahme wird display-settings.json.pre-0.8-backup angelegt.

Die Integration wurde mit einem gRPC-Testserver und als Windows-Anwendung geprüft. Die praktische Freigabe und Wirkung einzelner Aktionen hängt vom laufenden Spiel und dessen Zustand ab.

## Bedienung

Mit „+“ unten rechts oder per Rechtsklick eine Kachel hinzufügen. Im Editor Sensor, passenden Aktor oder „Nur Aktor anzeigen“ auswählen. Die Aktorliste kommt nach dem Verbinden direkt aus dem Spiel. Sensor-Aktor-Verknüpfungen werden aus den SDK-Metadaten erzeugt. Die Liste zeigt keine erfundenen Aktionen.

Raster je Tab im Dashboard-Menü wählen. Das Pfeilkreuz verschiebt die Kachel, Rand- und Eckanfasser ändern ihre Größe. Sperren im Rechtsklick-Menü verhindert Änderungen an dieser Kachel. „Tab sperren“ verhindert Layoutbearbeitung und blendet die Punkte aus; Aktionstasten bleiben bedienbar.

Tabs werden zentral gespeichert. Jedes Fenster und Gerät wählt seinen aktiven Tab unabhängig. Die relativen Kachelrechtecke bleiben beim Wechsel der Fenstergröße erhalten; die Rasterweite gilt in lokalen CSS-Pixeln.

## Passives Desktop-Overlay

[Deutsch](dashboard-overlay.md) · [English](dashboard-overlay.en.md) · [Français](dashboard-overlay.fr.md)

Unter 04 / Dashboard stehen Transparenz-Standard und Wiederherstellung. Im Header unter Fenster-Overlay werden Transparenz, Vordergrund und Durchklicken pro Fenster eingestellt. Ein passives Overlay und ein bedienbares Dashboard können gleichzeitig laufen.

