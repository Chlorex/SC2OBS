# Superposition et tuile d’éclairage du vaisseau – 0.8.1-beta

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

## 04 / Tableau de bord

La **transparence de l’arrière-plan** va de 0 % opaque à 100 % transparent. Les fenêtres Windows laissent voir le bureau ou l’application derrière elles. Le texte et les tuiles conservent leurs couleurs et leur transparence propre. Dans un navigateur classique, la transparence concerne la page ; elle ne transforme pas le navigateur en superposition du bureau.

**Garder le tableau de bord au premier plan** maintient toutes les fenêtres natives au-dessus des fenêtres ordinaires. Utilisez Star Citizen en mode fenêtré ou fenêtré sans bordure ; le plein écran exclusif peut masquer les superpositions du bureau.

**Afficher uniquement le tableau de bord – laisser passer les clics** supprime le cadre et transmet les clics à la fenêtre située derrière, même sous une tuile visible, sans prendre le focus. Les menus, la grille et les poignées sont masqués. Les boutons d’action du tableau de bord ne sont alors plus cliquables.

Pour modifier de nouveau le tableau de bord, désactivez cette option dans la **fenêtre principale SCDDB → 04 / Tableau de bord**. Si elle est masquée, choisissez **Ouvrir dans la zone de notification**. La fenêtre principale reste interactive.

Configurez d’abord le tableau de bord, verrouillez éventuellement l’onglet, choisissez la transparence puis activez le premier plan et le passage des clics. Ces réglages s’appliquent en direct à toutes les fenêtres et sont conservés au redémarrage. Valeurs initiales pour les anciennes configurations : 0 % de transparence, premier plan désactivé et passage des clics désactivé.

[Guide officiel de télémétrie](https://github.com/cig-oss/starcitizen-sdk/blob/main/docs/telemetry-service.md) · [API RSI](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
