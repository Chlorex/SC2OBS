# Vérifications 0.8.4-beta

38 tests applicatifs automatisés couvrent fabricants, couleurs de secours, cadres indépendants tableau de bord/OBS, tailles de police dynamiques, persistance et validation stricte. Vérifications natives : surface de saisie à 100 % de transparence et autorisation limitée du lien Discord.

Essai Windows avec profil distinct et serveur gRPC simulé : clic dans l’espace vide, transparence 100 %, premier plan actif, passage des clics désactivé. Compteur de l’application sous-jacente resté à 0. Déplacement et agrandissement d’une tuile possibles ensuite, géométrie enregistrée et texte agrandi. Avec passage des clics, un clic traverse une tuile visible (compteur 1).

Navigateur : fabricant Drake signalé appliquant sa palette, tuile manuelle témoin restant cyan. Noms et valeurs adaptés en tenant compte des bordures. Sources OBS 480 × 180 et 960 × 360 : police passant d’environ 51 à 103 px. Cadres tableau de bord/OBS inversés puis enregistrés dans le menu, mise à jour immédiate sans nouveau lien. Logo local ; liens Discord et site présents.

Pas de Star Citizen en cours ni de deux moniteurs physiques. Régression d’entrée vérifiée avec une application de test ; plein écran du jeu et raccourcis globaux lorsque Star Citizen est actif non vérifiés.

mobiGlas : une action simulée mobiglas existe dans crates/sc-telemetry-client/tests/integration.rs. Elle ne prouve ni état ouvert/fermé reçu ni disponibilité dans le jeu. Aucun champ correspondant dans le schéma/les événements actuels. Aucune déduction à partir des touches ou des valeurs absentes.
