# Barèmes des questions ouvertes de Service client

La révision `logistique-ancienne-banque-v120` complète 44 questions historiques en AFP et en CFC. Chaque question reçoit un niveau de Bloom, un barème par critère et un espace de réponse adapté. Les fiches enregistrées conservent leur révision de banque.

| Module | Questions reprises | Points contrôlés |
|---|---:|---|
| 204 | 7 | Offre et demande, acheteurs potentiels, périodicité des marchés, assortiment et prestataires. |
| 205 | 13 | Vente directe et indirecte, rôle du revendeur, comparaison des coûts et des marges, relation commerciale et trajet des marchandises. |
| 208 | 18 | Formes de l’accord, CGV, contrats, preuve de la réception, transfert des risques, enlèvement et solvabilité. |
| 209 | 6 | Défauts, résolution de la vente, moment de l’avis au vendeur, délai de prescription et suivi après-vente. |

Les deux formulations de la comparaison des canaux de vente demandent qui assure le service, comment l’intermédiaire se rémunère et si le prix direct est nécessairement plus bas. Pour le défaut caché, le corrigé note séparément l’avis à la découverte, le délai ordinaire de deux ans et son point de départ à la livraison.

Les contrôles de génération couvrent les 44 questions dans les deux formulations et les deux diplômes, soit 176 combinaisons. Ils vérifient le total des critères, les lignes de réponse, l’éligibilité des recettes et la conservation des identifiants. [Banque v120](../../../src/logistique/banks/ancienne-banque-service-client-evaluee-v120.ts) · [Tests de génération](../../../tests/logistique/generation.test.mjs)

Les huit exports Chromium couvrent les références 750, 721, 110, 582 et 78 en AFP et en CFC, en formulation normale et FALC, en A4 et en double A5. Ils vérifient les lignes sur la fiche élève et les critères sur le corrigé. La réserve minimale avant le pied de page est de 38,69 px, pour une cible de 25 px.

Il reste 430 questions historiques ouvertes à reprendre. Elles se répartissent entre Approvisionnement (145), Stockage et manutention (99), Distribution et transports (144), FICO (20) et ICT (22).
