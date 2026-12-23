# Vérifications 0.8.2-beta

31 tests automatisés et vérifications natives couvrent l’isolation des fenêtres, la conservation, la validation et la récupération des réglages ainsi que gRPC, disposition, langues et migration. Les anciens réglages globaux ne rendent pas les nouvelles fenêtres passives.

Avec de vrais clics Windows : menus d’en-tête, activation de la transparence, curseur à 50 %, enregistrement, ajout de tuile, clic droit et redimensionnement. Deux fenêtres simultanées : #1 transparente, au premier plan et passive ; #2 interactive avec ses propres options. Un clic sous une tuile visible a incrémenté le compteur d’une autre application alors que la superposition restait visible. Récupération et curseur conditionnel vérifiés dans le navigateur, avec les libellés français.

Aucune session réelle de Star Citizen ni deux moniteurs physiques n’ont été testés. Deux fenêtres ont été vérifiées sur un seul bureau ; le plein écran exclusif n’est pas garanti.
