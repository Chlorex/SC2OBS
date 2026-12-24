# SCDDB – Star Citizen Data DashBoard

[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md)

<img src="assets/scddb-logo.png" alt="Logo SCDDB" width="240">

**0.8.5-beta · Windows 10 version 1903 ou ultérieure / Windows 11 x64**

<a href="https://www.Projekt1492.de"><img src="assets/projekt1492.jpeg" alt="Projekt1492 Logo" width="32" height="32"> www.Projekt1492.de</a>

[Discord – communauté et assistance](http://discord.projekt1492.de/)

SCDDB transforme votre télémétrie Star Citizen en tableau de bord personnel. Composez l’affichage des instruments que vous souhaitez garder à l’œil en jouant : sur un second écran, en superposition transparente au-dessus du jeu ou sur un autre appareil de votre réseau privé.

Les tuiles personnalisables, les différentes vues et les fenêtres indépendantes sont au cœur de l’application. Pour les streamers, **les sources navigateur OBS constituent un complément pratique** : affichez aussi des instruments individuels dans votre diffusion et adaptez leur présentation à votre scène.

SCDDB fonctionne localement. Il s’agit d’un projet indépendant et non officiel.

## Votre tableau de bord, vos instruments

Ouvrez le tableau de bord dans un navigateur ou dans sa propre fenêtre Windows. Créez des onglets nommés pour le vol, les missions, le minage ou la récupération, et ajoutez les données disponibles dans chaque situation.

- **Disposez librement les tuiles :** déplacez-les avec la poignée en croix, redimensionnez leurs bords ou leurs coins et alignez-les sur la grille de points. Les chevauchements sont empêchés.
- **Organisez vos vues :** créez, renommez, dupliquez et réordonnez les onglets. Chaque fenêtre ou appareil peut afficher un onglet différent.
- **Personnalisez chaque tuile :** choisissez son instrument, son titre, ses couleurs, sa transparence et les courbes d’historique adaptées.
- **Protégez la disposition :** verrouillez une tuile ou tout un onglet. Les points de la grille disparaissent lorsque l’onglet est verrouillé.
- **Utilisez l’espace disponible :** réglez la grille de 10 à 100 px. Les nouveaux onglets démarrent avec une grille vide. La position et la taille des tuiles s’adaptent proportionnellement à la fenêtre.
- **Conservez vos réglages :** onglets, dispositions et profils d’instruments sont préservés au redémarrage.

Vous disposez de **210 instruments dans 16 catégories**. Les données réellement disponibles dépendent de l’état du jeu et des options de télémétrie activées. Les mesures individuelles adaptées proposent un historique de 60 secondes ; la courbe de fréquence cardiaque est activée par défaut.

## En superposition au-dessus du jeu

Dans l’en-tête de chaque tableau de bord, **Superposition de la fenêtre** ouvre les options propres à cette fenêtre :

- **Transparence du fond :** activez l’interrupteur, puis réglez la valeur de 0 à 100 % avec le curseur qui apparaît. Les tuiles conservent leur propre apparence.
- **Garder le tableau de bord au premier plan :** affichez la fenêtre Windows au-dessus des fenêtres ordinaires.
- **Laisser passer les clics :** utilisez le tableau de bord comme affichage passif. Les clics atteignent l’application derrière, même sous une tuile visible. L’en-tête et les commandes d’édition sont alors masqués.

Vous pouvez utiliser deux fenêtres configurées différemment en même temps :

1. **Au-dessus du jeu :** activez la transparence, le premier plan et le passage des clics.
2. **Sur le second écran :** ouvrez un autre tableau de bord et laissez le passage des clics désactivé. Ses menus, ses tuiles et ses boutons d’action restent interactifs.

Les deux fenêtres partagent les mêmes onglets et tuiles, mais disposent de réglages de superposition et d’un onglet actif indépendants. Le premier plan et le passage des clics nécessitent une fenêtre d’application Windows. Utilisez le jeu en mode fenêtré ou sans bordure ; le plein écran exclusif peut masquer les superpositions du bureau.

Dans **04 / Tableau de bord**, définissez la transparence initiale des fenêtres sans réglages propres. **Rétablir l’interaction des fenêtres** permet de modifier de nouveau les fenêtres passives. La fenêtre principale reste accessible via **Ouvrir dans la zone de notification**.

[Guide de superposition du jeu et du second écran](docs/dashboard-overlay.fr.md)

## Voir l’état et déclencher les actions correspondantes

Une tuile peut associer un capteur à une action documentée et compatible. Par exemple, **Éclairage extérieur** affiche l’état signalé des feux du vaisseau et propose un bouton **v_lights** pour les allumer ou les éteindre. Des tuiles affichant uniquement une action sont également possibles.

Activez **Game Telemetry Actions** dans le jeu, puis reconnectez SCDDB. Les actions disponibles sont fournies par le jeu ; chacune nécessite un clic volontaire. Ces boutons ne sont pas utilisables dans une superposition passive, mais restent accessibles dans un second tableau de bord interactif.

[Pas à pas : actions et tuile d’éclairage du vaisseau](docs/dashboard-overlay.fr.md)

## Votre tableau de bord sur d’autres appareils

Après autorisation explicite dans **02 / LAN / DASHBOARD**, ouvrez le tableau de bord sur un autre appareil du réseau privé. SCDDB affiche un lien d’accès et un code QR généré localement.

Les appareils disposant du lien peuvent consulter la télémétrie, modifier les onglets partagés et déclencher les actions de jeu autorisées. L’accès peut être révoqué et prend fin à la fermeture de SCDDB. Les échanges utilisent HTTP sans chiffrement ; utilisez un réseau privé de confiance et gardez le lien confidentiel.

[Configurer l’accès réseau](docs/netzwerk.md) (en allemand)

## Un complément pratique pour les streamers : les sources navigateur OBS

En complément du tableau de bord, utilisez des instruments individuels comme sources navigateur OBS, positionnables librement. Ajoutez par exemple la vitesse, les boucliers ou les signes vitaux à votre scène de diffusion.

Sélectionnez un instrument, copiez son lien fixe et ajoutez-le une seule fois comme source navigateur OBS de **480 × 180**. Les modifications de couleurs, de transparence et de courbes sont ensuite appliquées automatiquement, sans remplacer le lien.

Chaque tuile possède son propre profil d’instrument et peut fournir son lien OBS fixe via le menu contextuel. Vous pouvez ainsi créer plusieurs présentations indépendantes d’un même instrument. Les sources OBS restent des affichages sans commande ; utilisez le tableau de bord interactif pour les actions du jeu.

[Configurer les sources navigateur OBS et les courbes](docs/overlay.md) (en allemand)

## Téléchargement et premier démarrage

**[Télécharger la version Windows 0.8.5-beta](https://github.com/Chlorex/SCDDB/releases/tag/v0.8.5-beta)**

1. Fermez complètement toute ancienne version, y compris dans la zone de notification.
2. Extrayez tout le ZIP et lancez **SCDDB.exe**. Gardez tous les fichiers ensemble.
3. Dans Star Citizen, ouvrez **Options → Comms, FOIP, VR & Head Tracking**, activez **Game Telemetry** et copiez la phrase secrète.
4. Connectez-vous dans **01 / CONNEXION à Star Citizen** de SCDDB, puis choisissez **Ouvrir le tableau de bord**.

Windows 10 version 1903 ou ultérieure / Windows 11 x64, .NET Framework 4.8 et Microsoft Edge WebView2 Runtime sont requis. Node.js et le descripteur du SDK sont intégrés ; le paquet Windows ne nécessite pas d’installation séparée du SDK. L’application n’est pas signée.

Choisissez **DE / EN / FR** près du numéro de version. La palette globale du fabricant ou de la faction habille l’application ; chaque tuile peut utiliser sa propre palette ou des couleurs choisies manuellement.

À la fermeture de la fenêtre principale, vous pouvez quitter SCDDB ou le laisser fonctionner dans la zone de notification. Fermer uniquement une fenêtre du tableau de bord n’arrête pas le service de télémétrie.

## Réglages, confidentialité et code source

Les réglages se trouvent dans **%LOCALAPPDATA%\\SCDDB**. Conservez ce dossier lors des mises à jour pour garder les profils et les liens OBS fixes. Les phrases secrètes protégées et les réglages d’affichage de l’ancien dossier CitizenHUD sont repris si nécessaire.

Aucun suivi ni envoi de valeurs de jeu. Les courbes restent dans la mémoire de la vue concernée. Assistance et contact pour la confidentialité : [GitHub Issues](https://github.com/Chlorex/SCDDB/issues). Ne publiez ni phrase secrète, ni jeton d’administration, ni donnée personnelle de télémétrie.

Le code de l’application, les tests et les scripts de compilation sont dans [app](app). **Les fichiers du SDK Cloud Imperium, les schémas Protobuf et les catalogues générés ne font pas partie de ce dépôt.** Pour compiler vous-même l’application, fournissez le SDK séparément via SCDDB_SDK_DIR. Les archives « Source code » de GitHub ne sont pas des applications Windows directement exécutables.

[Instructions de développement et de compilation](docs/entwicklung.md) (en allemand)

## Documentation complémentaire

- [Installation et mise à niveau](docs/installation.md) (en allemand)
- [Utilisation](docs/bedienung.md) (en allemand)
- [Tableau de bord et onglets](docs/dashboard.md) (en allemand)
- [Palettes de couleurs](docs/farben.md) (en allemand)
- [API officielle de télémétrie](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
- [Vérifications et limites](docs/pruefstand.fr.md)
- [Historique des modifications](CHANGELOG.fr.md)

## Mentions de marque

Star Citizen® est une marque de Cloud Imperium Rights LLC. Les noms et désignations du jeu sont des marques ou des dénominations protégées de Cloud Imperium et/ou de leurs titulaires respectifs. SCDDB est un projet indépendant et non officiel, ni soutenu ni recommandé par Cloud Imperium Games / Roberts Space Industries. [Informations juridiques officielles](https://robertsspaceindustries.com/en/legal).


## Commandes des onglets et superpositions en 0.8.3-beta

- Les nouveaux onglets démarrent avec une grille de points discrète et vide, sans emplacements 4 × 4. Ajoutez des tuiles avec + ou le clic droit ; les onglets déverrouillés affichent leurs dimensions en unités de grille.
- Interrupteur par tuile pour masquer les valeurs absentes dans la superposition. Le mode de passage des clics masque les boutons d’action.
- Superposition : raccourci Windows global modifiable, Ctrl + Maj + # par défaut. Seules les fenêtres de superposition basculent ; un même raccourci bascule plusieurs superpositions ensemble.
- Menu des onglets : activation automatique pour FPS, pilote, tourelle, équipage, passager, extraction minière, récupération, scan et navigation quantique. Sélection automatique activable par fenêtre. Les modes spécialisés sont prioritaires ; sans correspondance, l’onglet actuel est conservé.
- Le menu pause signalé masque temporairement les superpositions et laisse passer les entrées. Le SDK actuel ne fournit pas l’état d’ouverture de mobiGlas ; utilisez le raccourci.
- Onglets, tuiles et profils existants conservés. Documentation et paquet Windows comprennent README et historiques DE/EN/FR.

## 0.8.4-beta

- Réglages des tuiles : interrupteurs « Afficher le cadre » indépendants pour tableau de bord/superposition et OBS. Sans cadre, fond, bordure, jauge et courbe disparaissent ; nom et valeur restent visibles. Les liens des sources existantes restent valides.
- « Utiliser le style du fabricant » applique la palette inspirée du fabricant actuellement signalé. Fabricant absent ou inconnu : couleurs choisies conservées. Pris en charge : RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader et ARGO.
- Texte et contenu s’adaptent aux dimensions et à la longueur du texte, y compris dans les sources OBS redimensionnées ; suppression de l’ancienne taille de police maximale.
- Passage involontaire des clics corrigé : les fenêtres interactives gardent une surface de saisie pratiquement invisible (alpha 1/255), même à 100 % de transparence. Déplacements terminés proprement lors d’une perte de focus/capture ; styles natifs inchangés non réécrits en boucle.
- Lien Discord et petit logo Projekt1492 lié au site dans SCDDB et les README. Ancienne attribution « by » remplacée dans les fichiers maintenus ; logo inclus localement.
- Schéma actuel du SDK, événements et API d’actions revérifiés : aucun état d’ouverture de mobiGlas transmis. Masquage par menu et raccourci manuel conservés.

## 0.8.5-beta

- « Réactiver la superposition » dans la zone de notification et 04 / Tableau de bord. Infobulle expliquant le rétablissement du menu plein écran ; aide de la fenêtre indiquant les deux chemins. Les fenêtres masquées manuellement ou par une action redeviennent visibles et interactives.
- Les actions mobiGlas/carte stellaire réussies depuis SCDDB basculent les superpositions configurées. Les actions refusées ne les modifient pas. Couplage de session avec les actions externes, pas un état du jeu lu par télémétrie. Touches dans le jeu non observées ; sources OBS et tableaux de bord ordinaires restent visibles.
- Recherche dans le texte dès deux caractères, même au milieu d’un mot, dans les chemins de données, descriptions et noms d’actions.
- Curseur Tout / Capteurs / Actions sous les catégories. Catégories et éléments filtrés ensemble ; ancienne case des actions seules supprimée. Capteurs avec actions compatibles facultatives ; actions seules sélectionnables directement.
- Style juste sous le titre : automatique / manuel. Fabricants et couleurs personnalisées visibles uniquement en sélection manuelle. Les deux interrupteurs de cadre sur une ligne.
- DE/EN/FR actualisés. Nouvelle arborescence et chemin SDK conservés ; réglages personnels sous %LOCALAPPDATA%\SCDDB.
