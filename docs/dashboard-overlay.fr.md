# Superposition et tuile d’éclairage du vaisseau – 0.8.5-beta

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

## 0.8.3-beta

- Les nouveaux onglets démarrent avec une grille de points discrète et vide, sans emplacements 4 × 4. Ajoutez des tuiles avec + ou le clic droit ; les onglets déverrouillés affichent leurs dimensions en unités de grille.
- Interrupteur par tuile pour masquer les valeurs absentes dans la superposition. Le mode de passage des clics masque les boutons d’action.
- Superposition : raccourci Windows global modifiable, Ctrl + Maj + # par défaut. Seules les fenêtres de superposition basculent ; un même raccourci bascule plusieurs superpositions ensemble.
- Menu des onglets : activation automatique pour FPS, pilote, tourelle, équipage, passager, extraction minière, récupération, scan et navigation quantique. Sélection automatique activable par fenêtre. Les modes spécialisés sont prioritaires ; sans correspondance, l’onglet actuel est conservé.
- Le menu pause signalé masque temporairement les superpositions et laisse passer les entrées. Le SDK actuel ne fournit pas l’état d’ouverture de mobiGlas ; utilisez le raccourci.
- Onglets, tuiles et profils existants conservés. Documentation et paquet Windows comprennent README et historiques DE/EN/FR.

Clic droit sur le nom de l’onglet → Activation automatique → choisir une situation. Activez la sélection automatique dans Superposition de la fenêtre. Si plusieurs onglets correspondent, le premier est utilisé. Dans le champ du raccourci, appuyez sur la combinaison (Ctrl ou Alt requis), puis enregistrez. Les valeurs absentes ne sont masquées que dans les fenêtres de superposition ; elles restent configurables dans un tableau de bord ordinaire. Les tuiles d’action seules n’ont pas de capteur et ne sont pas considérées comme des valeurs absentes.

## 0.8.4-beta

- Réglages des tuiles : interrupteurs « Afficher le cadre » indépendants pour tableau de bord/superposition et OBS. Sans cadre, fond, bordure, jauge et courbe disparaissent ; nom et valeur restent visibles. Les liens des sources existantes restent valides.
- « Utiliser le style du fabricant » applique la palette inspirée du fabricant actuellement signalé. Fabricant absent ou inconnu : couleurs choisies conservées. Pris en charge : RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader et ARGO.
- Texte et contenu s’adaptent aux dimensions et à la longueur du texte, y compris dans les sources OBS redimensionnées ; suppression de l’ancienne taille de police maximale.
- Passage involontaire des clics corrigé : les fenêtres interactives gardent une surface de saisie pratiquement invisible (alpha 1/255), même à 100 % de transparence. Déplacements terminés proprement lors d’une perte de focus/capture ; styles natifs inchangés non réécrits en boucle.
- Lien Discord et petit logo Projekt1492 lié au site dans SCDDB et les README. Ancienne attribution « by » remplacée dans les fichiers maintenus ; logo inclus localement.
- Schéma actuel du SDK, événements et API d’actions revérifiés : aucun état d’ouverture de mobiGlas transmis. Masquage par menu et raccourci manuel conservés.

[GameFrame](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/gameframe/) · [GameEvent](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/gameevent/) · [VehicleState](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/vehiclestate/)

SDK : `mobiglas` apparaît comme action simulée dans un test, pas comme notification d’état entrante. Seule la liste d’actions du jeu confirme la disponibilité de cette commande.

## 0.8.5-beta

- « Réactiver la superposition » dans la zone de notification et 04 / Tableau de bord. Infobulle expliquant le rétablissement du menu plein écran ; aide de la fenêtre indiquant les deux chemins. Les fenêtres masquées manuellement ou par une action redeviennent visibles et interactives.
- Les actions mobiGlas/carte stellaire réussies depuis SCDDB basculent les superpositions configurées. Les actions refusées ne les modifient pas. Couplage de session avec les actions externes, pas un état du jeu lu par télémétrie. Touches dans le jeu non observées ; sources OBS et tableaux de bord ordinaires restent visibles.
- Recherche dans le texte dès deux caractères, même au milieu d’un mot, dans les chemins de données, descriptions et noms d’actions.
- Curseur Tout / Capteurs / Actions sous les catégories. Catégories et éléments filtrés ensemble ; ancienne case des actions seules supprimée. Capteurs avec actions compatibles facultatives ; actions seules sélectionnables directement.
- Style juste sous le titre : automatique / manuel. Fabricants et couleurs personnalisées visibles uniquement en sélection manuelle. Les deux interrupteurs de cadre sur une ligne.
- DE/EN/FR actualisés. Nouvelle arborescence et chemin SDK conservés ; réglages personnels sous %LOCALAPPDATA%\SCDDB.
