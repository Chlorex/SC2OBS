# Farbprofile – 0.8.5-beta

<a href="https://www.Projekt1492.de"><img src="../assets/projekt1492.jpeg" alt="Projekt1492 Logo" width="32" height="32"> www.Projekt1492.de</a>

Die Profile orientieren sich an typischen Auftritten von Herstellern und Fraktionen. Es sind eigene inspirierte Paletten, keine offiziellen Farbstandards, und es werden keine Logos oder Spielgrafiken kopiert.

| Profil | Akzent | Text | Hintergrund | Schaden |
|---|---|---|---|---|
| RSI | #75E9F1 | #E3F8FC | #081920 | #FF6278 |
| Drake Interplanetary | #D9B653 | #F2ECD8 | #1A2119 | #E55D49 |
| Aegis Dynamics | #D95760 | #EAECEF | #171C23 | #FFAC68 |
| Anvil Aerospace | #A7BF77 | #EDF0DF | #18201A | #E96854 |
| Origin Jumpworks | #D6BA77 | #FBF6E8 | #182027 | #ED7865 |
| MISC | #E9A15B | #F4EEE4 | #18232A | #F36774 |
| Crusader Industries | #78B8E8 | #EFF8FF | #11213B | #F2767B |
| ARGO Astronautics | #F38D43 | #FFF0E1 | #201B18 | #FF5C67 |
| UEE | #DCC477 | #E8F0FA | #101C35 | #ED6C6C |
| Nine Tails | #C189F5 | #F4E9FF | #201329 | #FF6E9C |

Das Overlay verwendet vier Farbrollen und transparente Abstufungen derselben Rollen. Bei **Manuelle Farbanpassung** erscheinen vier rechteckige Felder. Im Dialog können Farbton und Sättigung über das Farbrad, Helligkeit über einen Regler sowie RGB-Kanäle von 0 bis 255 oder ein sechsstelliger Hex-Wert gewählt werden. Die Felder werden miteinander synchronisiert. Die nativen System-Farbwähler stehen ebenfalls zur Verfügung.

Profil und manuelle Farben werden im OBS-Link hinterlegt. Zwei OBS-Quellen können deshalb unterschiedliche Farbstile verwenden. Die Auswahl der Einrichtungsseite wird im lokalen Browserspeicher behalten.

Hintergrundquellen zu Herstellern und Fraktionen: [RSI Ship Matrix](https://robertsspaceindustries.com/en/ship-matrix), [Writer’s Guide](https://robertsspaceindustries.com/en/comm-link/spectrum-dispatch/12972-Writers-Guide-Part-Four), [UEE-Logogestaltung](https://robertsspaceindustries.com/en/comm-link/transmission/12928-Engineering-Designing-The-UEE-Logos), [Nine Tails](https://robertsspaceindustries.com/en/comm-link/spectrum-dispatch/18768-Portfolio-Nine-Tails).

## Hintergrundtransparenz

Unter **03.2 / Overlay-Farben** ist der Hintergrund zwischen 0 % (deckend) und 100 % (transparent) einstellbar. Standard: 50 %. Die Einstellung betrifft die Fläche des Instruments, einschließlich der Fläche während eines Schadensimpulses. Text, Rahmen, Fortschrittsbalken und Verlaufskurve bleiben sichtbar. Die Wahl ist unabhängig von Herstellerprofil und manuellen Farben. Vorschau und OBS-Link übernehmen sie.
