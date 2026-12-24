# Historique des modifications

[Deutsch](CHANGELOG.md) · [English](CHANGELOG.en.md) · [Français](CHANGELOG.fr.md)

## À venir

## 0.8.5-beta

- « Réactiver la superposition » dans la zone de notification et 04 / Tableau de bord. Infobulle expliquant le rétablissement du menu plein écran ; aide de la fenêtre indiquant les deux chemins. Les fenêtres masquées manuellement ou par une action redeviennent visibles et interactives.
- Les actions mobiGlas/carte stellaire réussies depuis SCDDB basculent les superpositions configurées. Les actions refusées ne les modifient pas. Couplage de session avec les actions externes, pas un état du jeu lu par télémétrie. Touches dans le jeu non observées ; sources OBS et tableaux de bord ordinaires restent visibles.
- Recherche dans le texte dès deux caractères, même au milieu d’un mot, dans les chemins de données, descriptions et noms d’actions.
- Curseur Tout / Capteurs / Actions sous les catégories. Catégories et éléments filtrés ensemble ; ancienne case des actions seules supprimée. Capteurs avec actions compatibles facultatives ; actions seules sélectionnables directement.
- Style juste sous le titre : automatique / manuel. Fabricants et couleurs personnalisées visibles uniquement en sélection manuelle. Les deux interrupteurs de cadre sur une ligne.
- DE/EN/FR actualisés. Nouvelle arborescence et chemin SDK conservés ; réglages personnels sous %LOCALAPPDATA%\SCDDB.

## 0.8.4-beta

- Réglages des tuiles : interrupteurs « Afficher le cadre » indépendants pour tableau de bord/superposition et OBS. Sans cadre, fond, bordure, jauge et courbe disparaissent ; nom et valeur restent visibles. Les liens des sources existantes restent valides.
- « Utiliser le style du fabricant » applique la palette inspirée du fabricant actuellement signalé. Fabricant absent ou inconnu : couleurs choisies conservées. Pris en charge : RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader et ARGO.
- Texte et contenu s’adaptent aux dimensions et à la longueur du texte, y compris dans les sources OBS redimensionnées ; suppression de l’ancienne taille de police maximale.
- Passage involontaire des clics corrigé : les fenêtres interactives gardent une surface de saisie pratiquement invisible (alpha 1/255), même à 100 % de transparence. Déplacements terminés proprement lors d’une perte de focus/capture ; styles natifs inchangés non réécrits en boucle.
- Lien Discord et petit logo Projekt1492 lié au site dans SCDDB et les README. Ancienne attribution « by » remplacée dans les fichiers maintenus ; logo inclus localement.
- Schéma actuel du SDK, événements et API d’actions revérifiés : aucun état d’ouverture de mobiGlas transmis. Masquage par menu et raccourci manuel conservés.

## 0.8.3-beta

- Les nouveaux onglets démarrent avec une grille de points discrète et vide, sans emplacements 4 × 4. Ajoutez des tuiles avec + ou le clic droit ; les onglets déverrouillés affichent leurs dimensions en unités de grille.
- Interrupteur par tuile pour masquer les valeurs absentes dans la superposition. Le mode de passage des clics masque les boutons d’action.
- Superposition : raccourci Windows global modifiable, Ctrl + Maj + # par défaut. Seules les fenêtres de superposition basculent ; un même raccourci bascule plusieurs superpositions ensemble.
- Menu des onglets : activation automatique pour FPS, pilote, tourelle, équipage, passager, extraction minière, récupération, scan et navigation quantique. Sélection automatique activable par fenêtre. Les modes spécialisés sont prioritaires ; sans correspondance, l’onglet actuel est conservé.
- Le menu pause signalé masque temporairement les superpositions et laisse passer les entrées. Le SDK actuel ne fournit pas l’état d’ouverture de mobiGlas ; utilisez le raccourci.
- Onglets, tuiles et profils existants conservés. Documentation et paquet Windows comprennent README et historiques DE/EN/FR.

- README allemand, anglais et français réorganisés autour du tableau de bord, des superpositions et des fenêtres multiples ; sources navigateur OBS présentées comme un complément pratique pour les streamers.
- Anciennes descriptions de grille et résumés en double supprimés ; instructions, prérequis et liens documentaires harmonisés entre les langues.

- Le ZIP Windows 0.8.2-beta existant a également reçu les README et historiques actualisés, sans modification de ses exécutables.

## 0.8.2-beta

- Clics du tableau de bord réparés avec une surface WebView2 composée au lieu de la transparence globale par couleur.
- Menu de superposition dans chaque en-tête : transparence, premier plan et passage des clics conservés indépendamment.
- Transparence par interrupteur ; curseur affiché seulement si elle est activée, y compris dans 04 / Tableau de bord.
- Valeurs initiales et bouton de rétablissement de l’interaction dans la fenêtre principale.
- Les anciens réglages globaux de premier plan et de clics ne s’appliquent plus à toutes les fenêtres. Onglets, profils et liens OBS conservés.
- Premier plan géré par une seule fenêtre native indépendante, sans fenêtre de fond distincte.
- Windows 10 version 1903 ou ultérieure / Windows 11 ; DLL WPF WebView2 incluse dans le ZIP.
- 31 tests automatisés et vérifications natives ; deux tableaux de bord Windows simultanés testés avec de vrais clics.

## 0.8.1-beta

- Curseur de transparence du fond de 0 à 100 % dans 04 / Tableau de bord ; le texte et les tuiles conservent leur propre apparence.
- Maintien facultatif des fenêtres Windows du tableau de bord au premier plan.
- Superposition passive : sans cadre ni prise de focus, les clics atteignent la fenêtre située derrière, même sous les tuiles visibles.
- Menus, grille et poignées masqués en mode passif. Retour à l’édition depuis la fenêtre principale ou Ouvrir dans la zone de notification.
- Paramètres centralisés, conservés et appliqués en direct à toutes les fenêtres ; onglets, profils et liens OBS préservés.
- Guide en trois langues pour activer Game Telemetry Actions et associer vehicle.state.lightsEnabled à v_lights.
- README, historique et nouvelle documentation de superposition actualisés en allemand, anglais et français.

## 0.8.0-rc1

- Disposition libre avec grille de points de 10 à 100 px, déplacement, redimensionnement, alignement, prévention des chevauchements et verrouillage des onglets.
- Actions fournies par le jeu utilisables en tuiles et associations capteur/action compatibles issues du SDK externe.
- Palette globale par fabricant ou faction, couleurs propres à chaque tuile.
- Plusieurs fenêtres d’application partageant les mêmes onglets.
- Conservation des paramètres et identifiants de sources avec sauvegarde.

## Versions antérieures (résumé)

- **0.7.4-beta :** recherche de mises à jour GitHub, lien de téléchargement, onglets partagés nommés, menus contextuels, sélection adaptative et grilles par onglet avec migration.
- **0.7.3-beta :** menu plein écran masqué automatiquement, sections repliées et réglages de streaming réorganisés, suppression du bouton Quitter du Web.
- **0.7.2-beta :** ouverture directe du tableau de bord par QR, amélioration du cookie d’accès et nettoyage du paramètre d’accès.
- **0.7.1-beta :** accès LAN privé sur autorisation explicite, QR local et révocation, édition partagée, gRPC 1.14.7.
- **0.7.0-beta :** ZIP Windows bêta et sources/outils de compilation publiés ; SDK externe et catalogues générés exclus de Git.
- **0.6.0-alpha :** nouveau nom SCDDB, sources OBS fixes et mises à jour en direct, DE/EN/FR, tableau de bord Web ou natif, tuiles adaptatives et migration.
- **0.5.0-alpha :** valeurs centrées, titres agrandis, historique facultatif de 60 secondes et transparence ; retrait des mentions de projet des instruments OBS.
- **0.4.0-alpha :** bouton PayPal, fenêtre WebView2, zone de notification et choix à la fermeture.
- **0.3.0-alpha :** nom SC2OBS, logo, icônes et mentions de marque.
- **0.2.0-alpha :** application autonome, catalogue complet, catégories/recherche, aperçu et liens OBS, palettes et couleurs manuelles.
- **0.1.0-alpha :** premiers instruments, télémétrie locale, phrase secrète protégée et ZIP Windows.

Les entrées historiques détaillées avant la version 0.8.0 figurent dans [l’historique allemand](CHANGELOG.md).
