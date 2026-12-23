# Dashboard-Overlay und Beleuchtungs-Kachel – 0.8.1-beta

[Deutsch](dashboard-overlay.md) · [English](dashboard-overlay.en.md) · [Français](dashboard-overlay.fr.md)

## Aktoren im Spiel aktivieren

1. Star Citizen öffnen: **Options → Comms, FOIP, VR & Head Tracking**, zum Bereich Game Telemetry am Ende scrollen.
2. **Game Telemetry = Yes** und **Game Telemetry Actions = Yes** einstellen. Local Services Access kann auf Local Only bleiben.
3. Über **Game Telemetry Passphrase** die Passphrase kopieren.
4. In SCDDB **01 / VERBINDUNG zu Star Citizen** öffnen, Passphrase einfügen und **Verbinden** wählen. War SCDDB bereits verbunden, nach dem Aktivieren der Aktionen neu verbinden.

Die Aktionen werden beim Verbinden aus **ListTriggerableActions** eingelesen. Nur dort vom Spiel gelistete Aktionen werden gesendet. Die Wirkung hängt von Sitzplatz, Fahrzeug und Spielzustand ab; Menüs und andere Spielsituationen können Aktionen blockieren.

## Schiffsbeleuchtung anzeigen und schalten

1. **Dashboard öffnen → Als Anwendungsfenster öffnen** oder **Im Browser öffnen** wählen.
2. **Kachel hinzufügen** beziehungsweise **+** wählen. Zum Bearbeiten muss der Tab entsperrt sein.
3. Kategorie **Schiff & Systeme**, Instrument **Außenbeleuchtung** wählen. Datenpfad: `vehicle.state.lightsEnabled`.
4. Unter **Aktor / Spielaktion** die passende Aktion **`v_lights`** auswählen. **Nur Aktor anzeigen** bleibt aus, damit der Sensor sichtbar bleibt. Ist keine Aktion verfügbar, Spieloptionen prüfen und SCDDB neu verbinden.
5. Titel und Farben wählen, anschließend **Hinzufügen** beziehungsweise **Speichern**.
6. Im passenden Fahrzeugkontext zeigt die Kachel **Ja / Nein**. Der Button **Auslösen** schaltet die Beleuchtung um. Der neue Status kommt vom Spiel und wird nicht vorweggenommen.

Eine vorhandene Kachel lässt sich über **Rechtsklick → Einstellungen** ergänzen. OBS-Quellen bleiben reine Anzeigen.

## 04 / Dashboard

**Dashboard-Hintergrundtransparenz**: 0 % ist deckend, 100 % vollständig transparent. Im Windows-Anwendungsfenster scheint der Desktop beziehungsweise das darunterliegende Programm durch. Schrift und Kacheln behalten ihre eigenen Farben und ihre separat eingestellte Kacheltransparenz. Im normalen Browser gilt die Transparenz innerhalb der Webseite; der Browser selbst wird dadurch nicht zum Desktop-Overlay.

**Dashboard im Vordergrund halten**: Alle Windows-Dashboardfenster bleiben über normalen Anwendungsfenstern sichtbar. Für Star Citizen ist Fenster- oder randloser Fenstermodus vorgesehen; exklusives Vollbild kann Desktop-Overlays verdecken.

**Dashboard nur darstellen – Mausklicks durchreichen**: Windows-Dashboardfenster werden rahmenlos und nehmen weder Mausklicks noch den Fokus durch solche Klicks an. Klicks treffen das darunterliegende Fenster, auch unter sichtbaren Kacheln. Menüs, Raster und Bearbeitungsanfasser werden ausgeblendet. In diesem Modus lassen sich auch Aktoren im Dashboard nicht anklicken.

Zum Zurückwechseln im **SCDDB-Hauptfenster → 04 / Dashboard** den Durchklick-Schalter ausschalten. Falls das Hauptfenster verborgen ist, **Systemtray → Öffnen** verwenden. Das Hauptfenster selbst bleibt bedienbar.

Empfehlung als passives Overlay: Dashboard zunächst einrichten, bei Bedarf Tab sperren, Hintergrundtransparenz einstellen und anschließend Vordergrund sowie Durchklicken aktivieren. Alle Dashboard-Fenster übernehmen die Einstellungen live. Die Einstellungen bleiben nach Neustarts erhalten. Standardwerte bei älteren Konfigurationen: 0 % Hintergrundtransparenz, Vordergrund aus, Durchklicken aus.

## Quellen

[Offizielle Telemetrie-Anleitung](https://github.com/cig-oss/starcitizen-sdk/blob/main/docs/telemetry-service.md) · [RSI API](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
