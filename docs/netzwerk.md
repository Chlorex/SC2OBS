# Netzwerkzugriff – 0.8.3-beta

## Dashboard im Netzwerk

Unter **LAN / DASHBOARD** auf **Netzwerkzugriff erlauben** klicken und die Freigabe bestätigen. Danach den angezeigten Zugangslink öffnen oder den QR-Code mit dem anderen Gerät scannen. Bei mehreren privaten IPv4-Adressen die passende Netzwerkkarte wählen. Standardport: **29421/TCP**; der lokale Zugang auf 29420 bleibt erhalten.

Die Freigabe gilt bis zum Beenden von SCDDB oder bis **Netzwerkzugriff beenden** gewählt wird. Dann werden bestehende Verbindungen getrennt und alte Links ungültig. Beim nächsten Freigeben entsteht ein neuer Link. Es gibt keine automatische Freigabe beim Programmstart.

Geräte mit dem Link dürfen Telemetrie ansehen, das gemeinsame Dashboard bearbeiten und freigegebene Spielaktionen bewusst auslösen. Passphrase, Spielverbindung, Programmende und Start weiterer Anwendungsfenster bleiben lokal. Alle Geräte verwenden denselben Dashboard-Aufbau.

HTTP ist unverschlüsselt. Nur in einem vertrauenswürdigen privaten Netzwerk verwenden und den Zugangslink wie ein Passwort behandeln. Bei einer Windows-Firewall-Abfrage ausschließlich private Netzwerke erlauben. Keine Router-Portfreigabe einrichten. Bei ausbleibender Windows-Abfrage gegebenenfalls SCDDB.Telemetry.exe in der Windows-Firewall für private Netzwerke und TCP 29421 zulassen. Gäste-WLAN/Client-Isolation kann den Zugriff verhindern. Keine automatische Firewall- oder Routeränderung. Unterstützt werden private IPv4-Netze (10/8, 172.16/12, 192.168/16).
