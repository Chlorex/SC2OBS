# Bedienung – 0.1.0-alpha

Zuerst das [Windows-ZIP entpacken und CitizenHUD.exe starten](installation.md). Der gemeinsame Start öffnet das Einrichtungsfenster und den mitgelieferten Viewer.

## Spiel verbinden

1. Star Citizen starten und ins Spiel laden.
2. Unter **Options → Comms, FOIP, VR & Head Tracking** ganz nach unten scrollen und **Game Telemetry → Yes** einstellen.
3. **Game Telemetry Passphrase** kopieren und im Einrichtungsfenster einfügen. Game Telemetry Actions wird nicht benötigt.
4. Bei Bedarf die Passphrase für das eigene Windows-Konto geschützt speichern. Ohne Speicheroption bleibt sie nur während der Laufzeit erhalten; ein früher gespeicherter Wert wird entfernt.
5. Im Viewer separat dieselbe Passphrase hinterlegen; Spieladresse **127.0.0.1:2942**. Den Viewer auf den zweiten Bildschirm verschieben.

Eine abgelehnte Passphrase muss neu eingegeben werden. Bei normalen Verbindungsabbrüchen versucht Citizen HUD nach zwei Sekunden erneut zu verbinden. Das Verhalten des unveränderten CIG-Viewers kann abweichen; nach Spielstart dort bei Bedarf erneut verbinden.

## OBS einrichten

Je Instrument eine Browserquelle mit **Breite 480, Höhe 180** anlegen. Die passende Adresse lässt sich im Einrichtungsfenster kopieren. Jede Quelle ist unabhängig positionier- und skalierbar. In weiteren Szenen möglichst eine vorhandene Quelle wiederverwenden.

| Instrument | Adresse |
|---|---|
| Schilde | http://127.0.0.1:29420/overlay?widget=shields |
| Geschwindigkeit | http://127.0.0.1:29420/overlay?widget=speed |
| Gesundheit / Schiffszustand | http://127.0.0.1:29420/overlay?widget=health |
| Gegnerquelle, derzeit ausgeblendet | http://127.0.0.1:29420/overlay?widget=enemies |

Der Seitenhintergrund ist transparent. Ein dunkles durchscheinendes HUD-Panel hält die Zahlen vor hellem Spielbild lesbar.

## Anzeigeverhalten

- Pilotensitz eines Raumschiffs: Schiffszustand. Zu Fuß, in EVA, als Passagier und im Turm: Spielergesundheit.
- Schilde als Gesamtwert in Prozent; Geschwindigkeit in m/s. Nur vorhandene aktuelle Fahrzeugwerte erscheinen.
- Sinkende Schilde und Gesundheitswerte erzeugen einen kurzen roten Impuls. Beim Spieler gehören Stürze und Umgebungsschaden dazu. Schildumschaltungen können ebenfalls einen Rückgang auslösen. Dies ist kein Schusstrefferzähler.
- Impulsbeginn höchstens alle 350 ms. Kontextwechsel, Lebensereignisse und Wiederverbindungen setzen Vergleichswerte zurück.
- Nach zwei Sekunden ohne neue Frame-Sequenz verschwinden Werte. Null Prozent und 0 m/s sind gültige Werte.
- Die Gegnerquelle bleibt transparent, da noch keine zuverlässige Datenquelle bestätigt ist. Missionsziel-Zähler werden nicht als Gegnerzahl ausgegeben.

## Demo und Beenden

**Demodaten anzeigen** trennt die Spielverbindung, zeigt mit **DEMO** markierte Daten und wechselt alle zehn Sekunden zwischen Schiff und FPS. Die echte Verbindung erneut herstellen oder **Verbindung trennen** wählen, um die Demo zu beenden.

**Begleitprogramm beenden** stoppt Empfänger und OBS-Datenversorgung. Das Schließen des Fensters allein beendet den Hintergrunddienst nicht. Der Viewer wird separat geschlossen. CitizenHUD.exe erneut öffnen, um das Einrichtungsfenster wieder anzuzeigen.

## Lokale Daten und Hilfe

Spielverbindung und Webserver bleiben auf **127.0.0.1**, Ports **2942** und **29420**. Keine Firewallfreigabe erforderlich. Aktuelle Telemetrie bleibt im Arbeitsspeicher; es erfolgt keine Cloud-Übertragung. Mit OBS veröffentlichst du die von dir eingeblendeten Daten im Stream.

Einstellungen liegen unter **%LOCALAPPDATA%\CitizenHUD**. Die optionale Passphrase ist per Windows-DPAPI geschützt. Die lokale session.json enthält einen Verwaltungsschlüssel und gehört nicht in OBS oder einen Stream. Die Passphrase wird nicht an Instrumentseiten übertragen oder in Logs geschrieben.

Bei Startproblemen error.log im genannten Ordner prüfen und sicherstellen, dass Port 29420 frei ist. Support und Datenschutzkontakt: [GitHub Issues](https://github.com/Chlorex/SC-OBS-Plugin/issues). Keine Zugangsdaten oder persönlichen Telemetriedaten posten.
