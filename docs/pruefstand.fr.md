# Vérifications 0.8.3-beta

35 tests automatisés couvrent sérialisation gRPC, persistance et migration, sélection des onglets avec priorité aux modes spécialisés, données absentes, masquage par menu, validation des raccourcis et DE/EN/FR. Vérifications natives comprenant le raccourci par défaut et les touches de fonction.

Interface Windows vérifiée avec un profil distinct et un serveur gRPC simulé : menu des onglets, grille discrète, dimensions des tuiles, onglets pilote/extraction vides, sélection automatique FPS → pilote → extraction et retour après le menu pause. Un raccourci personnalisé a été capturé, enregistré puis utilisé pour masquer et réafficher la superposition depuis la fenêtre principale. La tuile de vitesse absente a été masquée ; boutons d’action visibles en mode interactif et masqués avec passage des clics. Compilation Windows et démarrage autonome sans SDK installé vérifiés séparément.

Pas de test avec Star Citizen en cours, deux moniteurs physiques ou plein écran exclusif. Le SDK ne fournit pas l’état d’ouverture de mobiGlas ; son masquage automatique n’est pas annoncé. Ctrl + Maj + # vérifié dans l’analyseur natif ; l’essai clavier a utilisé un raccourci personnalisé avec une lettre.
