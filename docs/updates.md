# Update-Prüfung – 0.8.3-beta

SCDDB fragt einmal je Programmstart die öffentliche GitHub-Releases-API für Chlorex/SCDDB ab. Beta-Versionen erhalten auch neuere Vorabversionen; stabile Versionen berücksichtigen nur stabile Releases. Entwürfe und ungültige Versionsnummern werden ignoriert. Verglichen wird nach semantischer Versionsreihenfolge, nicht nach lexikografischer Sortierung oder Uploaddatum.

Bei einer neueren Version erscheint ein Hinweis mit einem Link zum Windows-ZIP, falls vorhanden, sonst zur Release-Seite. **Später** schließt den Hinweis. **Update verfügbar** bleibt unmittelbar hinter der Versionsnummer als Link zur Release-Seite sichtbar. Herunterladen, Entpacken und Starten der neuen Version erfolgen manuell. Vorher SCDDB einschließlich Tray beenden.

Die Abfrage überträgt keine Spielwerte, Passphrasen, gespeicherten Einstellungen oder Nutzerkennung. GitHub erhält die üblichen Verbindungsdaten eines HTTPS-Aufrufs. Es werden weder eingebettete GitHub-Zugangsdaten noch eine Anmeldung benötigt. Die Weboberfläche fragt nur das lokal zwischengespeicherte Prüfergebnis ab. Nach spätestens sechs Sekunden wird ein fehlgeschlagener Abruf abgebrochen; das Programm bleibt unabhängig davon nutzbar. Es gibt keine automatische Installation und keinen Download ohne Klick.

Technische Grundlage: [GitHub Releases API](https://docs.github.com/en/rest/releases/releases).
