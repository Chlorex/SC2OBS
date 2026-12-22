# SCDDB

[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md)

www.Projekt1492.de by Chlorex – https://www.Projekt1492.de

La version actuelle du code source est 0.7.4-beta. Le paquet Windows est [0.7.4-beta](https://github.com/Chlorex/SCDDB/releases/tag/v0.7.4-beta).

Pour ce paquet binaire, extrayez l’intégralité du ZIP et lancez SCDDB.exe. Gardez tous les fichiers ensemble.
Windows 10/11 x64, .NET Framework 4.8 et Microsoft Edge WebView2 Runtime sont requis.
Node.js et le descripteur du SDK sont inclus. L’application n’est pas signée.

Choisissez DE / EN / FR près du numéro de version. Ce choix concerne la
configuration, le tableau de bord, les libellés, les états et les dialogues Windows.
Le contenu du jeu et la documentation originale du SDK conservent leur langue.

Activez Game Telemetry dans Star Citizen et saisissez sa phrase secrète dans SCDDB.
Activez Game Telemetry Debug Info pour les performances et le réseau.
La phrase secrète peut être protégée par Windows DPAPI pour votre compte Windows.

OBS : choisissez un instrument et ajoutez une seule fois son lien fixe comme
source navigateur de 480 x 180. Les couleurs, la transparence et la courbe se
mettent ensuite à jour automatiquement. Les anciens liens suivent le profil
par défaut de l’instrument dès sa création. Plusieurs anciennes sources du même
instrument partagent donc ce profil.

Tableau de bord : cliquez sur Ouvrir le tableau de bord près de l’état de connexion,
puis choisissez le navigateur ou une fenêtre d’application. Ajoutez des tuiles ;
clic droit pour configurer, verrouiller ou supprimer. Glissez les tuiles non
verrouillées pour les déplacer ou les échanger. La grille de 5 x 5 par défaut
permet 1 à 10 lignes et colonnes indépendamment par onglet, adaptées à la fenêtre et au
plein écran. Chaque tuile a son propre profil. Son menu permet de copier un lien
OBS fixe ; les modifications de la tuile sont aussi appliquées à cette source.
Fermer le tableau de bord seul laisse le service actif.

Fermer la fenêtre principale propose Quitter, Continuer dans la zone de notification
ou Annuler. Menu de notification : Ouvrir, Tableau de bord, Faire un don, Fermer.
Réglages : %LOCALAPPDATA%\SCDDB. Les anciens fichiers d’affichage et la phrase
secrète protégée sont repris depuis CitizenHUD si nécessaire. L’ancien profil
WebView2 peut être réutilisé pour conserver les préférences locales. Quittez
l’ancienne version avant la mise à jour. Conservez le dossier des réglages pour
garder les identifiants des sources.

Aucun suivi ni envoi de données de jeu. Les courbes restent 60 secondes en mémoire.
PayPal ne s’ouvre qu’après un clic. Ne publiez ni phrase secrète ni session.json.
Le code source de l’application est disponible dans app/. Les fichiers du SDK Cloud Imperium et les catalogues générés sont exclus de Git. Fournissez le SDK séparément via SCDDB_SDK_DIR ; voir les [instructions de développement](docs/entwicklung.md). Les essais réels avec le jeu et OBS
restent nécessaires. Documentation : https://github.com/Chlorex/SCDDB

Star Citizen® est une marque de Cloud Imperium Rights LLC. Les noms du jeu
appartiennent à Cloud Imperium et/ou à leurs titulaires respectifs. SCDDB est
indépendant et non officiel, ni soutenu ni recommandé par CIG/RSI. Voir licenses.

## Tableau de bord en réseau

Dans LAN / DASHBOARD, sélectionnez **Autoriser l’accès réseau**, puis confirmez. Ouvrez le lien affiché sur l’autre appareil ou scannez son code QR. Si plusieurs interfaces IPv4 privées sont affichées, choisissez celle du réseau utilisé. Port par défaut : **29421/TCP** ; l’accès local reste sur 29420.

L’accès est désactivé au démarrage. Il prend fin à la fermeture de SCDDB ou via **Désactiver l’accès réseau**. Les connexions sont fermées et les anciens liens deviennent invalides. Chaque activation crée un nouveau lien. Les appareils autorisés peuvent consulter la télémétrie et modifier le tableau de bord partagé. Les identifiants du jeu et les commandes de l’application restent locaux. Tous les appareils partagent la même disposition.

HTTP n’est pas chiffré. Utilisez uniquement un réseau privé de confiance et protégez le lien comme un mot de passe. Si nécessaire, autorisez SCDDB.Telemetry.exe / TCP 29421 uniquement sur les réseaux privés dans le pare-feu Windows. Aucune règle de pare-feu ou de routeur n’est modifiée automatiquement. Ne configurez aucune redirection de port. L’isolation du Wi-Fi invité peut bloquer l’accès. IPv4 privé uniquement (10/8, 172.16/12, 192.168/16).

Onglets nommés avec grilles indépendantes de 1 à 10 lignes et colonnes, disponibles sur les appareils autorisés. Notification automatique des mises à jour GitHub au démarrage.
