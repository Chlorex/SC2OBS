# Verfügbare Instrumente – 0.5.0-alpha

Automatisch aus allen darstellbaren Datenfeldern des SDK 5.0.4 erstellt. Die Verfügbarkeit hängt vom Spielzustand und den aktivierten Telemetrieoptionen ab. Wiederholte Daten werden als beschriftete Listen dargestellt. Debugdaten benötigen „Game Telemetry Debug Info“. Keine Gegnerzahl ist im Schema enthalten.

**210 Instrumente in 16 Kategorien.**

Verlaufskurven sind für quantitative Einzelmesswerte zuschaltbar. Bei Herzfrequenz ist die Kurve standardmäßig aktiv. Zeitraum: letzte 60 Sekunden; ausschließlich im Arbeitsspeicher der Browserquelle.

## Übersicht

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Gesundheit automatisch: Spieler / Schiff | `adaptive.health` | adaptive · % | Optional |

## Flug & Navigation

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Flug · Gelandet | `vehicle.state.flight.state.isLanded` | bool | – |
| Flug · Fahrwerk | `vehicle.state.flight.state.gear` | enum | – |
| Flug · VTOL | `vehicle.state.flight.state.vtol` | enum | – |
| Flug · Schiffsverwandlung | `vehicle.state.flight.state.transformation` | enum | – |
| Flug · Gekoppelter Flug | `vehicle.state.flight.settings.ifcsCoupled` | availability | – |
| Flug · Gekoppelter Flug · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsCoupled.enabled` | bool | – |
| Flug · Gekoppelter Flug · Aktiv | `vehicle.state.flight.settings.ifcsCoupled.active` | bool | – |
| Flug · ESP | `vehicle.state.flight.settings.ifcsEsp` | availability | – |
| Flug · ESP · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsEsp.enabled` | bool | – |
| Flug · ESP · Aktiv | `vehicle.state.flight.settings.ifcsEsp.active` | bool | – |
| Flug · Schwerkraftausgleich | `vehicle.state.flight.settings.ifcsGravityCompensation` | availability | – |
| Flug · Schwerkraftausgleich · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsGravityCompensation.enabled` | bool | – |
| Flug · Schwerkraftausgleich · Aktiv | `vehicle.state.flight.settings.ifcsGravityCompensation.active` | bool | – |
| Flug · G-Safe | `vehicle.state.flight.settings.ifcsGSafe` | availability | – |
| Flug · G-Safe · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsGSafe.enabled` | bool | – |
| Flug · G-Safe · Aktiv | `vehicle.state.flight.settings.ifcsGSafe.active` | bool | – |
| Flug · Tempomat | `vehicle.state.flight.settings.ifcsCruiseMode` | availability | – |
| Flug · Tempomat · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsCruiseMode.enabled` | bool | – |
| Flug · Tempomat · Aktiv | `vehicle.state.flight.settings.ifcsCruiseMode.active` | bool | – |
| Flug · Bremsen aktiviert Boost | `vehicle.state.flight.settings.ifcsSpacebreakEnablesBoost` | bool | – |
| Flug · Geschwindigkeitsbegrenzer | `vehicle.state.flight.settings.ifcsSpeedLimiter` | availability | – |
| Flug · Geschwindigkeitsbegrenzer · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsSpeedLimiter.enabled` | bool | – |
| Flug · Geschwindigkeitsbegrenzer · Aktiv | `vehicle.state.flight.settings.ifcsSpeedLimiter.active` | bool | – |
| Flug · Abstandsassistenz | `vehicle.state.flight.settings.ifcsProximityAssist` | availability | – |
| Flug · Abstandsassistenz · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsProximityAssist.enabled` | bool | – |
| Flug · Abstandsassistenz · Aktiv | `vehicle.state.flight.settings.ifcsProximityAssist.active` | bool | – |
| Flug · Landeassistenz | `vehicle.state.flight.settings.ifcsProximityAssistLanding` | availability | – |
| Flug · Landeassistenz · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsProximityAssistLanding.enabled` | bool | – |
| Flug · Landeassistenz · Aktiv | `vehicle.state.flight.settings.ifcsProximityAssistLanding.active` | bool | – |
| Flug · Stabilitätsassistenz | `vehicle.state.flight.settings.ifcsStability` | availability | – |
| Flug · Stabilitätsassistenz · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsStability.enabled` | bool | – |
| Flug · Stabilitätsassistenz · Aktiv | `vehicle.state.flight.settings.ifcsStability.active` | bool | – |
| Flug · IFCS-Kern | `vehicle.state.flight.settings.ifcsCore` | availability | – |
| Flug · IFCS-Kern · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsCore.enabled` | bool | – |
| Flug · IFCS-Kern · Aktiv | `vehicle.state.flight.settings.ifcsCore.active` | bool | – |
| Flug · Erweitertes HUD SCM | `vehicle.state.flight.settings.advancedHudEnabledScm` | bool | – |
| Flug · Erweitertes HUD NAV | `vehicle.state.flight.settings.advancedHudEnabledNav` | bool | – |
| Flug · Zusätzliche HUD-Beschriftung | `vehicle.state.flight.settings.advancedHudLabels` | bool | – |
| Flug · Kursvorhersage | `vehicle.state.flight.settings.coursePrediction` | bool | – |
| Flug · Windausgleich | `vehicle.state.flight.settings.ifcsWindCompensation` | availability | – |
| Flug · Windausgleich · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsWindCompensation.enabled` | bool | – |
| Flug · Windausgleich · Aktiv | `vehicle.state.flight.settings.ifcsWindCompensation.active` | bool | – |
| Flug · G-Safe bei Boost deaktiviert | `vehicle.state.flight.settings.ifcsGSafeDisabledByBoost` | bool | – |
| Flug · Steuerflächenregelung | `vehicle.state.flight.settings.ifcsCommandBehaviour` | availability | – |
| Flug · Steuerflächenregelung · Vorhanden / verfügbar | `vehicle.state.flight.settings.ifcsCommandBehaviour.enabled` | bool | – |
| Flug · Steuerflächenregelung · Aktiv | `vehicle.state.flight.settings.ifcsCommandBehaviour.active` | bool | – |
| Flug · Cockpit-Lichtverstärkung | `vehicle.state.flight.settings.flightLightAmplification` | bool | – |
| Geschwindigkeit | `vehicle.state.flight.instruments.speed` | float · m/s | Optional |
| Flug · Wasserstoff | `vehicle.state.flight.instruments.hydrogenFuel` | float · % | Optional |
| Flug · Quantumtreibstoff | `vehicle.state.flight.instruments.quantumFuel` | float · % | Optional |
| Flug · G-Belastung | `vehicle.state.flight.instruments.gMeter` | gauge · G | Optional |
| Flug · G-Belastung · Aktuell | `vehicle.state.flight.instruments.gMeter.current` | float · G | Optional |
| Flug · G-Belastung · Maximum | `vehicle.state.flight.instruments.gMeter.max` | float · G | Optional |
| Flug · Boost · Aktiv | `vehicle.state.flight.instruments.boost.engaged` | bool | – |
| Flug · Boost · Boostleistung | `vehicle.state.flight.instruments.boost.output` | float | Optional |
| Flug · Boost · Boostreserve | `vehicle.state.flight.instruments.boost.reserves` | float | Optional |
| Flug · Boost · Kritischer Zustand | `vehicle.state.flight.instruments.boost.critical` | bool | – |
| Flug · Höhe über Meeresspiegel | `vehicle.state.flight.instruments.altitude` | float · m | Optional |
| Flug · Radarhöhe | `vehicle.state.flight.instruments.radarAltitude` | float · m | Optional |
| Flug · Vertikalgeschwindigkeit | `vehicle.state.flight.instruments.verticalSpeedIndicator` | float · m/s | Optional |
| Flug · Atmosphärendichte | `vehicle.state.flight.instruments.atmosphericDensity` | float · kg/m³ | Optional |
| Flug · Kurs | `vehicle.state.flight.instruments.heading` | float · ° | Optional |

## Schiff & Systeme

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Name | `vehicle.state.name` | string | – |
| Interne Klasse | `vehicle.state.className` | string | – |
| Hersteller | `vehicle.state.manufacturer` | string | – |
| Typ | `vehicle.state.type` | enum | – |
| Außenbeleuchtung | `vehicle.state.lightsEnabled` | bool | – |
| Türen · Öffnung | `vehicle.state.doors.openState` | enum | – |
| Türen · Verriegelung | `vehicle.state.doors.lockState` | enum | – |
| Warnanzeigen · Energiewarnung | `vehicle.state.annunciators.pwr` | enum | – |
| Warnanzeigen · Waffenwarnung | `vehicle.state.annunciators.wpn` | enum | – |
| Warnanzeigen · Triebwerkswarnung | `vehicle.state.annunciators.thr` | enum | – |
| Warnanzeigen · Schildwarnung | `vehicle.state.annunciators.shld` | enum | – |
| Warnanzeigen · Kühlungswarnung | `vehicle.state.annunciators.cool` | enum | – |
| Warnanzeigen · Quantumwarnung | `vehicle.state.annunciators.qdrv` | enum | – |
| Warnanzeigen · Radarwarnung | `vehicle.state.annunciators.radr` | enum | – |
| Warnanzeigen · Abstandswarnung | `vehicle.state.annunciators.prox` | enum | – |
| Warnanzeigen · Projektiltreffersignal | `vehicle.state.annunciators.hit` | enum | – |
| Warnanzeigen · Raketenwarnung | `vehicle.state.annunciators.misl` | enum | – |
| Energie · Reaktoren | `vehicle.state.power.powerplants` | bool | – |
| Energie · Triebwerke | `vehicle.state.power.engines` | bool | – |
| Energie · Waffen | `vehicle.state.power.weapons` | bool | – |
| Energie · Kühler | `vehicle.state.power.coolers` | bool | – |
| Energie · Lebenserhaltung | `vehicle.state.power.lifeSupport` | bool | – |
| Energie · Gravitationsgeneratoren | `vehicle.state.power.gravityGenerators` | bool | – |
| Energie · Sensoren | `vehicle.state.power.sensors` | bool | – |
| Energie · Schildgeneratoren | `vehicle.state.power.shieldGenerators` | bool | – |
| Energie · Schildemitter | `vehicle.state.power.shieldEmitters` | bool | – |
| Mastermodus · Modus | `vehicle.state.masterMode.mode` | enum | – |
| Mastermodus · Modus bereit | `vehicle.state.masterMode.spooled` | bool | – |
| Alle Energiesysteme aktiv | `derived.power.all` | bool | – |

## Schilde & Zustand

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Schilde gesamt | `vehicle.state.shields.level` | float · % | Optional |
| Schilde · Schildseiten | `vehicle.state.shields.faces` | float · Liste | – |
| Schiffszustand | `vehicle.state.health` | float · % | Optional |
| Schilde vorne | `derived.shield.front` | float · % | Optional |
| Schilde hinten | `derived.shield.back` | float · % | Optional |
| Schilde links | `derived.shield.left` | float · % | Optional |
| Schilde rechts | `derived.shield.right` | float · % | Optional |

## Quantumreise

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Quantum | `vehicle.state.quantumTravel.state` | enum | – |
| Quantum · Spulfortschritt | `vehicle.state.quantumTravel.spoolRatio` | float · % | Optional |
| Quantum · Kalibrierfortschritt | `vehicle.state.quantumTravel.calibrationRatio` | float · % | Optional |
| Quantum · Ziel · ID | `vehicle.state.quantumTravel.destination.id` | string | – |
| Quantum · Ziel · Anzeigename | `vehicle.state.quantumTravel.destination.displayName` | string | – |
| Quantum · Ankunft in | `vehicle.state.quantumTravel.etaSeconds` | float · s | Optional |
| Quantum · Reststrecke | `vehicle.state.quantumTravel.remainingDistanceM` | double · m | Optional |

## Waffen & Gegenmaßnahmen

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Waffen · Feste Konvergenzentfernung | `weapons.settings.fallbackConvergenceDistance` | bool | – |
| Waffen · Vergrößerte Waffenanzeige | `weapons.settings.magnifiedUi` | bool | – |
| Waffen · Präzisionslinien | `weapons.settings.precisionLines` | bool | – |
| Waffen · Versetztes Feuer | `weapons.settings.staggeredFire` | bool | – |
| Waffen · Lag-PIPs | `weapons.settings.useLagPips` | bool | – |
| Waffen · Einzel-PIP | `weapons.settings.useSinglePips` | bool | – |
| Waffen · Ausblendende PIPs | `weapons.settings.useFadingPips` | bool | – |
| Waffen · Gimbals verriegelt | `weapons.settings.gimbalsLocked` | bool | – |
| Waffen · Waffengruppenindex | `weapons.presetIndex` | uint32 | – |
| Waffen · Waffengruppe | `weapons.presetName` | string | – |
| Waffen · Waffen · Name | `weapons.weapons.*.name` | string · Liste | – |
| Waffen · Waffen · Waffe mit Energie | `weapons.weapons.*.isPowered` | bool · Liste | – |
| Waffen · Waffen · Feuerbereit | `weapons.weapons.*.readyToFire` | bool · Liste | – |
| Waffen · Waffen · In aktiver Waffengruppe | `weapons.weapons.*.containedInPreset` | bool · Liste | – |
| Waffen · Gegenmaßnahmen · Typ | `weapons.countermeasures.*.type` | enum · Liste | – |
| Waffen · Gegenmaßnahmen · Verbleibende Ladungen | `weapons.countermeasures.*.amount` | uint32 · Liste | – |
| Täuschkörper gesamt | `derived.countermeasures.decoy` | float | Optional |
| Störkörper gesamt | `derived.countermeasures.noise` | float | Optional |
| Feuerbereite Waffen | `derived.weapons.ready` | float | Optional |
| Waffenanzahl | `derived.weapons.total` | float | Optional |

## Spieler & Vitalwerte

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Gesundheit | `actor.vitals.health` | gauge · % | Optional |
| Gesundheit · Aktuell | `actor.vitals.health.current` | float | Optional |
| Gesundheit · Maximum | `actor.vitals.health.max` | float | Optional |
| Blutsauerstoff | `actor.vitals.oxygen` | gauge · % | Optional |
| Blutsauerstoff · Aktuell | `actor.vitals.oxygen.current` | float | Optional |
| Blutsauerstoff · Maximum | `actor.vitals.oxygen.max` | float | Optional |
| Nahrung | `actor.vitals.hunger` | gauge · % | Optional |
| Nahrung · Aktuell | `actor.vitals.hunger.current` | float | Optional |
| Nahrung · Maximum | `actor.vitals.hunger.max` | float | Optional |
| Flüssigkeit | `actor.vitals.thirst` | gauge · % | Optional |
| Flüssigkeit · Aktuell | `actor.vitals.thirst.current` | float | Optional |
| Flüssigkeit · Maximum | `actor.vitals.thirst.max` | float | Optional |
| Körpertemperatur | `actor.vitals.bodyTemperature` | gauge · °C | Optional |
| Körpertemperatur · Aktuell | `actor.vitals.bodyTemperature.current` | float · °C | Optional |
| Körpertemperatur · Maximum | `actor.vitals.bodyTemperature.max` | float · °C | Optional |
| Herzfrequenz | `actor.vitals.heartRate` | float · BPM | Standard an |
| Schwerkraft | `actor.vitals.gravity` | float · G | Optional |
| Luftdruck | `actor.vitals.pressure` | float · hPa | Optional |
| Vergiftung / Intoxikation | `actor.vitals.intoxicationLevel` | int32 | Optional |

## Umgebung

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Umgebung · Außentemperatur | `actor.environment.externalTemperature` | float · °C | Optional |
| Umgebung · Strahlungsrate | `actor.environment.ambientRadiationRate` | float | Optional |
| Umgebung · Atembare Atmosphäre | `actor.environment.breathableAtmosphere` | bool | – |

## Rolle & Bewegung

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Fortbewegung | `actor.state.locomotion` | enum | – |
| Besatzungsrolle | `actor.state.crewRole` | enum | – |
| Sitzplatz | `actor.state.seatName` | string | – |
| Bedienmodus | `actor.state.operatorMode` | enum | – |
| Spielername | `actor.state.playerName` | string | – |

## Ort & Recht

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Ort · Ortshierarchie · ID | `actor.state.location.hierarchy.*.id` | string · Liste | – |
| Ort · Ortshierarchie · Anzeigename | `actor.state.location.hierarchy.*.displayName` | string · Liste | – |
| Ort · Rechtsgebiet · ID | `actor.state.location.jurisdiction.id` | string | – |
| Ort · Rechtsgebiet · Anzeigename | `actor.state.location.jurisdiction.displayName` | string | – |
| Ort · Waffenruhezone | `actor.state.location.armisticeZone` | bool | – |
| CrimeStat | `actor.state.crimeStat` | uint32 | Optional |
| Aktueller Ort | `derived.location.local` | string | – |
| Sternensystem | `derived.location.system` | string | – |
| Rechtsgebiet | `derived.location.jurisdiction` | string | – |

## Mission & Wirtschaft

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Kontostand | `actor.state.uecBalance` | int64 · UEC | – |
| Vertrag · Revision | `actor.state.trackedContract.revision` | uint32 | – |
| Vertrag · Details · Vertrags-ID | `actor.state.trackedContract.details.contractId` | string | – |
| Vertrag · Details · Missionstitel | `actor.state.trackedContract.details.title` | string | – |
| Vertrag · Details · Auftraggeber | `actor.state.trackedContract.details.giverName` | string | – |
| Details · Aktuelles Missionsziel · Text | `actor.state.trackedContract.details.currentObjective.text` | string | – |
| Vertrag · Details · Abgeschlossene Missionsziele | `actor.state.trackedContract.details.objectivesCompleted` | uint32 | Optional |
| Vertrag · Details · Sichtbare Missionsziele | `actor.state.trackedContract.details.objectivesTotal` | uint32 | Optional |
| Vertrag · Details · Ablaufzeitpunkt | `actor.state.trackedContract.details.endsAtUnixMs` | int64 | – |

## Leistung & Netzwerk

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| FPS | `game.debug.fps` | float · fps | Optional |
| Framezeit | `game.debug.frameTimeMs` | float · ms | Optional |
| Hauptthreadzeit | `game.debug.mainThreadMs` | float · ms | Optional |
| Renderthreadzeit | `game.debug.renderThreadMs` | float · ms | Optional |
| GPU-Zeit | `game.debug.gpuMs` | float · ms | Optional |
| Videospeicher · Belegter Videospeicher | `game.debug.vram.usedMb` | uint32 · MB | Optional |
| Videospeicher · Videospeicherbudget | `game.debug.vram.budgetMb` | uint32 · MB | Optional |
| Netzwerk · Ping | `game.debug.network.pingMs` | float · ms | Optional |
| Netzwerk · Paketverlust | `game.debug.network.packetLossPercent` | float · % | Optional |
| Netzwerk · Datenrate eingehend | `game.debug.network.bitsPerSecondIn` | uint32 · bit/s | Optional |
| Netzwerk · Datenrate ausgehend | `game.debug.network.bitsPerSecondOut` | uint32 · bit/s | Optional |
| Server · FPS | `game.debug.server.fps` | float · fps | Optional |
| Server · Kürzeste Framezeit | `game.debug.server.minFrameTimeMs` | float · ms | Optional |
| Server · Längste Framezeit | `game.debug.server.maxFrameTimeMs` | float · ms | Optional |
| Server · Ruckler | `game.debug.server.hitchCount` | uint32 | Optional |
| Universumszeit UTC | `game.debug.universeTimeUnixMs` | int64 | – |
| Shard-ID | `game.debug.shardId` | string | – |
| Shard-Name | `game.debug.shardName` | string | – |

## Haptik

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Rotation · X · Widerstand | `forceFeedback.angular.x.resistance` | float | Optional |
| Rotation · X · Dämpfung | `forceFeedback.angular.x.damping` | float | Optional |
| Rotation · Y · Widerstand | `forceFeedback.angular.y.resistance` | float | Optional |
| Rotation · Y · Dämpfung | `forceFeedback.angular.y.damping` | float | Optional |
| Rotation · Z · Widerstand | `forceFeedback.angular.z.resistance` | float | Optional |
| Rotation · Z · Dämpfung | `forceFeedback.angular.z.damping` | float | Optional |
| Translation · X · Widerstand | `forceFeedback.linear.x.resistance` | float | Optional |
| Translation · X · Dämpfung | `forceFeedback.linear.x.damping` | float | Optional |
| Translation · Y · Widerstand | `forceFeedback.linear.y.resistance` | float | Optional |
| Translation · Y · Dämpfung | `forceFeedback.linear.y.damping` | float | Optional |
| Translation · Z · Widerstand | `forceFeedback.linear.z.resistance` | float | Optional |
| Translation · Z · Dämpfung | `forceFeedback.linear.z.damping` | float | Optional |
| Waffenrückstoß | `forceFeedback.gunfire` | float | Optional |
| Stick-Shaker | `forceFeedback.stickShaker` | float | Optional |

## Turm

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Turm · Lichtverstärkung | `turret.lightAmplification` | bool | – |

## Ereignisse

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Ereignisse · Ereignisse · Typ | `events.events.*.type` | enum · Liste | – |

## Spiel & Sitzung

| Instrument | Datenfeld | Format | Verlauf |
|---|---|---|---|
| Rahmen · Frame-Sequenz | `header.sequence` | uint64 | – |
| Rahmen · Spielzeit UTC | `header.gameTimeUnixMs` | int64 | – |
| Spielzustand | `game.state` | enum | – |
| Menü geöffnet | `game.menuOpen` | bool | – |
| Spielmodus | `game.gameMode` | string | – |
