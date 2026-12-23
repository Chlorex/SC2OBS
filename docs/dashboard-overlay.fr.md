# Superposition et tuile d’éclairage du vaisseau – 0.8.2-beta

[Deutsch](dashboard-overlay.md) · [English](dashboard-overlay.en.md) · [Français](dashboard-overlay.fr.md)

## Activer les actions du jeu

1. Dans Star Citizen, ouvrez **Options → Comms, FOIP, VR & Head Tracking** puis descendez jusqu’à Game Telemetry.
2. Réglez **Game Telemetry = Yes** et **Game Telemetry Actions = Yes**. Local Services Access peut rester sur Local Only.
3. Copiez **Game Telemetry Passphrase**.
4. Dans SCDDB, ouvrez **01 / CONNEXION à Star Citizen**, collez la phrase secrète et connectez-vous. Reconnectez SCDDB si les actions ont été activées après la connexion.

SCDDB lit les actions autorisées via **ListTriggerableActions** lors de la connexion. Le siège, le véhicule, les menus et le contexte du jeu déterminent si une action peut être exécutée.

## Afficher et commander les feux du vaisseau

1. Choisissez **Ouvrir le tableau de bord → Ouvrir dans une fenêtre d’application** ou **Ouvrir dans le navigateur**.
2. Choisissez **Ajouter une tuile** ou **+**. Déverrouillez l’onglet pour le modifier.
3. Sélectionnez **Vaisseau et systèmes → Éclairage extérieur**, champ `vehicle.state.lightsEnabled`.
4. Sélectionnez l’action **`v_lights`**. Laissez **Afficher uniquement l’action** décoché afin de conserver le capteur. Si l’action manque, vérifiez les options du jeu puis reconnectez SCDDB.
5. Choisissez le titre et les couleurs, puis enregistrez.
6. Dans le véhicule concerné, la tuile indique **Oui / Non**. Cliquez sur **Déclencher** pour basculer l’éclairage. Le nouvel état est confirmé par la télémétrie du jeu.

Pour une tuile existante : **Clic droit → Réglages**. Les sources OBS restent des affichages sans commande.

## 04 / Tableau de bord et superposition par fenêtre

La transparence du fond possède désormais un **interrupteur** ; le curseur apparaît seulement lorsqu’il est activé. La fenêtre principale définit les valeurs initiales des fenêtres sans réglages propres. **Rétablir l’interaction des fenêtres** rend de nouveau les fenêtres passives interactives.

Chaque en-tête propose **Superposition de la fenêtre**, concernant **uniquement cette fenêtre** : transparence activée ou désactivée, valeur de 0 à 100 %, premier plan et passage des clics. Cliquez sur **Enregistrer**. Sans réglages propres, les nouvelles fenêtres sont interactives ; les anciens réglages globaux de premier plan et de passage des clics sont ignorés.

### Superposition du jeu et second écran

1. Activez **Autoriser plusieurs fenêtres du tableau de bord** dans 04 / Tableau de bord.
2. Ouvrez un tableau de bord dans une fenêtre d’application. Dans son en-tête, choisissez **Superposition de la fenêtre**, réglez la transparence puis activez le premier plan et le passage des clics. Enregistrez.
3. Demandez un autre tableau de bord depuis la fenêtre principale et choisissez **Oui** pour créer une nouvelle fenêtre.
4. Laissez le passage des clics désactivé dans la seconde fenêtre, réglez les autres options indépendamment et déplacez-la sur le second écran.

Les fenêtres partagent les mêmes onglets et tuiles ; l’onglet actif et les réglages de superposition restent indépendants. Les fenêtres natives sont numérotées #1, #2, etc., avec des paramètres conservés par emplacement de fenêtre. Les onglets du navigateur conservent leurs options pour la session ; les interrupteurs propres à Windows y sont désactivés.

Une fenêtre passive masque en-tête, grille et poignées. Les clics, même sous une tuile visible, atteignent l’application derrière. Les tuiles d’action de l’autre fenêtre interactive restent utilisables.

Pour modifier une fenêtre passive, choisissez **fenêtre principale → 04 / Tableau de bord → Rétablir l’interaction des fenêtres**. Rouvrir une fenêtre existante depuis la boîte de choix la rend également interactive. La fenêtre principale reste accessible via **Ouvrir dans la zone de notification**.

Le tableau de bord natif utilise désormais une surface WebView2 composée, sans couleur de transparence ni fenêtre de fond distincte. Les menus redeviennent cliquables avec un fond transparent et chaque fenêtre gère son premier plan et ses clics. Windows 10 version 1903 ou ultérieure / Windows 11, .NET Framework 4.8 et WebView2 Runtime requis. Utilisez Star Citizen en mode fenêtré ou sans bordure ; le plein écran exclusif peut masquer les superpositions.

[Guide officiel de télémétrie](https://github.com/cig-oss/starcitizen-sdk/blob/main/docs/telemetry-service.md) · [API RSI](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
