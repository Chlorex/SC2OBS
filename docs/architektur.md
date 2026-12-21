# Technischer Aufbau – 0.1.0-alpha

## Datenwege

Star Citizen liefert lokale Telemetrie per gRPC und Protobuf. Zwei unabhängige Verbindungen versorgen den unveränderten CIG Telemetry Viewer und den Empfänger von Citizen HUD. Der Viewer zeigt sein Dashboard auf dem zweiten Bildschirm. Citizen HUD bereitet einen gemeinsamen Zustand für die OBS-Instrumente auf und überträgt ihn per Server-Sent Events an lokale Browserquellen.

Die OBS-Anzeigen benötigen kein geöffnetes Viewer-Fenster. Der gleichzeitige Datenempfang ist noch im laufenden Spiel zu prüfen; der gemeinsame Windows-Start beider Programme ist geprüft.

## Windows-Paket

CitizenHUD.exe ist eine Windows-x64-Anwendung mit eingebetteter offizieller Node.js-Laufzeit **24.24.0**. Anwendung, gRPC-/Protobuf-Abhängigkeiten, eigene HUD-Webseiten und ein aus den unveränderten SDK-5.0.4-Schemas erzeugter Deskriptor sind eingebettet. Eine separate Node.js- oder SDK-Installation ist nicht nötig.

Der vorhandene CIG-Viewer liegt unverändert unter viewer/telemetry-viewer.exe bei. Die zugehörigen Lizenztexte und Drittanbieterhinweise sind im Paket enthalten. Es werden keine extrahierten CIG-Spielgrafiken für die eigenen HUD-Anzeigen verwendet.

## Datenregeln

- Spieladresse: 127.0.0.1:2942. Authentifizierung über die vom Spieler hinterlegte Passphrase.
- Webserver: 127.0.0.1:29420. Die OBS-Seiten erhalten nur aufbereitete Werte, keine Passphrase.
- Der Empfänger verwendet ausschließlich den Telemetriestrom und löst keine Spielaktionen aus.
- Normale Verbindungsabbrüche führen nach zwei Sekunden zum nächsten Versuch. Eine abgelehnte Passphrase muss neu eingegeben werden.
- Wiederholte Frame-Sequenzen gelten nicht als neue Daten. Nach zwei Sekunden ohne neue Sequenz werden Instrumentwerte ausgeblendet.
- Fehlende optionale Werte bleiben fehlend. Null Prozent und 0 m/s sind gültige Werte.
- Beim Steuern eines Raumschiffs gilt der optionale Schiffszustand; in den übrigen vereinbarten Situationen die Spielergesundheit.

## Schadenserkennung

Sinkende Schilde erzeugen einen Impuls an der Schildanzeige. Ein Rückgang der jeweils angezeigten Gesundheit erzeugt einen Impuls an der Gesundheitsanzeige. Beim Spieler gehören Stürze und Umgebungsschaden dazu. Impulse beginnen höchstens alle 350 ms.

Sitz-/Kontextwechsel, Lebensereignisse, neue Verbindungen und längere Datenlücken setzen die Vergleichswerte zurück. Die SDK-Projektiltrefferanzeige ist noch nicht praktisch verifiziert und wird nicht als Filter verwendet. Schildrückgänge durch Systemumschaltungen können ebenfalls einen Impuls auslösen. Mehrere Treffer zwischen zwei Frames werden nicht einzeln rekonstruiert.

## Verwaltung und Speicherung

Optionale Speicherung der Passphrase erfolgt mit Windows-DPAPI für das aktuelle Windows-Konto. Die separate CIG-Anwendung verwaltet ihre Passphrase selbst. Verwaltungsaktionen in Citizen HUD benötigen einen pro Start neu erzeugten lokalen Schlüssel und werden auf passenden Host und Origin geprüft. Der Schlüssel gehört nicht in OBS-Adressen.

Eine Cloud-Anbindung, ein zweiter Streaming-PC, Spielsteuerung und Sitzungsaufzeichnung gehören nicht zu dieser Version.
