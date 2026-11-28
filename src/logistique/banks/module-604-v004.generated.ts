import type { LogistiqueUnit } from '../approved-banks'

export const module604 = [
  {
    "id": "log-604-theorie-source",
    "kind": "theorie",
    "blocks": [
      {
        "kind": "heading",
        "text": "4. Les systèmes de distribution",
        "sub": false
      },
      {
        "kind": "heading",
        "text": "4.1 Canaux de vente",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-canal-de-vente-photo-v010.webp",
        "alt": "À la torréfaction, l’équipe prépare le paquet demandé par une commande passée en ligne.",
        "caption": "Cette torréfaction utilise sa boutique en ligne pour recevoir des commandes."
      },
      {
        "kind": "heading",
        "text": "4.1.1 Vente directe",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-canal-direct-photo-v010.webp",
        "alt": "Le torréfacteur remet son propre café à un client au comptoir de l’atelier.",
        "caption": "Le producteur vend son café à la personne qui va le consommer."
      },
      {
        "kind": "paragraph",
        "text": "Dans un {g}canal direct{/g}, la torréfaction prend elle-même la commande et remet le produit au client. Ce circuit peut passer par le comptoir de l’atelier ou par la boutique en ligne du producteur."
      },
      {
        "kind": "paragraph",
        "text": "Producteur → client final ({g}B2C{/g}) · livraison ou retrait chez le producteur · pas d'intermédiaire → prix souvent plus avantageux · trajets parfois plus longs pour le client."
      },
      {
        "kind": "heading",
        "text": "4.1.2 Vente indirecte",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-canal-indirect-photo-v010.webp",
        "alt": "Une employée du magasin met en rayon du café reçu du producteur et une cliente prend un paquet.",
        "caption": "Le magasin reçoit le café et le revend ensuite à sa cliente."
      },
      {
        "kind": "paragraph",
        "text": "Dans un {g}canal indirect{/g}, le café passe par un {g}intermédiaire{/g}. Le torréfacteur vend au commerce, puis le commerce vend au client. Un grossiste peut ajouter une étape entre le torréfacteur et le magasin."
      },
      {
        "kind": "paragraph",
        "text": "Producteur → {g}intermédiaire{/g} (ex. Coop, Migros) → autre distributeur ou client · {g}B2B{/g} entre producteurs / commerçants."
      },
      {
        "kind": "heading",
        "text": "4.2 Distribution (répartition)",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/612/cfc/log-612-cross-dock-photo-v002.webp",
        "alt": "Des unités sont regroupées à deux quais de départ et d’arrivée.",
        "caption": "Une plateforme répartit les flux de plusieurs origines vers différents destinataires."
      },
      {
        "kind": "heading",
        "text": "4.2.1 À un niveau",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Client chez le producteur {g}ou{/g} producteur sur un point de vente (ferme, marché, magasin d'usine / outlet)."
      },
      {
        "kind": "heading",
        "text": "4.2.2 À plusieurs niveaux",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-reseau-de-distribution-photo-v010.webp",
        "alt": "Des camionnettes relient le dépôt régional aux commerces des environs.",
        "caption": "Les tournées relient le dépôt régional aux points de vente des environs."
      },
      {
        "kind": "paragraph",
        "text": "Le {g}réseau de distribution{/g} relie les sites de production, les lieux de stockage et les clients. Un dépôt régional rapproche le stock des magasins et permet de regrouper des livraisons sur une tournée."
      },
      {
        "kind": "paragraph",
        "text": "Passage par intermédiaire et/ou entrepôt d'un grand distributeur."
      },
      {
        "kind": "paragraph",
        "text": "{g}Centralisé vs décentralisé{/g} Un niveau supplémentaire se justifie si coûts d'entreposage ≤ économies de transport. Infra transport développée → tendance {g}centralisée{/g}."
      },
      {
        "kind": "paragraph",
        "text": "Critères de décision : importance de la région · type de marchandise (périssable ?) · structure clientèle · proximité client · écologie · sites (prod., entrepôt central/régional, dépôt)."
      },
      {
        "kind": "heading",
        "text": "Grande distribution — concept classique",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Réseau multiniveaux · centres d'achat + points de vente · large assortiment · défi logistique d'approvisionnement des magasins."
      },
      {
        "kind": "heading",
        "text": "Concept décentralisé",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Centres spécialisés par type (non-food, DIY, coloniales…) · commandes des magasins · préparation « pour magasins » · pas de stock régional : {g}transit{/g} / regroupement = {g}Cross Docking{/g}."
      },
      {
        "kind": "paragraph",
        "text": "{g}Cross Docking :{/g} marchandises déjà pré-commissionnées par le fournisseur · pas (ou peu) de stockage · réexpédition rapide · picking reporté chez le fournisseur. Prérequis : commandes clients déjà passées · délais fournisseurs courts. 👉 Objectif : stocks ↓ · vitesse ↑ · coûts de stockage ↓."
      },
      {
        "kind": "paragraph",
        "text": "Entrepôts régionaux → souvent {g}plateformes frais{/g} · gros points de vente parfois livrés directement depuis production / distribution centrale → réseau complexe."
      },
      {
        "kind": "heading",
        "text": "Vente par correspondance / e-commerce",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Commande en ligne · livraison domicile · ex. Galaxus, Coop, Migros, Lindt… · EnterSite AG a aussi sa boutique."
      },
      {
        "kind": "heading",
        "text": "4.3 Marché postal",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Plusieurs opérateurs proposent des services postaux. Les obligations de service universel, limites et tarifs applicables se vérifient dans les documents en vigueur."
      },
      {
        "kind": "heading",
        "text": "4.3.1 Réservé / non réservé / concurrentiel",
        "sub": true
      },
      {
        "kind": "table",
        "headers": [
          "Type",
          "Contenu"
        ],
        "rows": [
          [
            "{g}Réservé{/g} (monopole)",
            "Lettres ≤ {g}50 g{/g} · exclusivité Poste (sauf étranger) · finance le service universel"
          ],
          [
            "{g}Non réservé{/g}",
            "Lettres > 50 g + colis · Poste {g}en concurrence{/g}"
          ],
          [
            "{g}Concurrentiel{/g}",
            "Services que la Poste {g}peut{/g} offrir (ex. express) · pas d'obligation"
          ]
        ]
      },
      {
        "kind": "paragraph",
        "text": "👉 Mission service public ↔ exclusivité < 50 g."
      },
      {
        "kind": "heading",
        "text": "4.3.2 Transport Poste",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Dépôt → camion → centre de tri lettres/colis · même zone → district · sinon train vers autre centre → camion vers régions / bases colis → remise (scooter DXP, voiture, camionnette)."
      },
      {
        "kind": "heading",
        "text": "4.4 Secteur des transports",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/607/commun/log-607-rail-photo-v002.webp",
        "alt": "Un train de fret transporte des conteneurs sur des wagons plats.",
        "caption": "Plusieurs modes peuvent servir le même canal de vente. Le trajet direct et la solution combinée demandent des moyens différents."
      },
      {
        "kind": "heading",
        "text": "4.4.1 DEC (documents, express, colis)",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Principaux : {g}Poste{/g}, {g}DPD{/g}, {g}DHL{/g} · + messagers / coursiers vélo (villes)."
      },
      {
        "kind": "heading",
        "text": "4.5 Exemples",
        "sub": true
      },
      {
        "kind": "heading",
        "text": "4.5.1 Diverses marchandises",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Colis > {g}30 kg{/g} souvent sur palette = transport de {g}colis unitaires{/g} · ramassage → plateforme → tri régional → livraison camion."
      },
      {
        "kind": "paragraph",
        "text": "👉 Stratégie de distribution adaptée = succès entreprise."
      },
      {
        "kind": "heading",
        "text": "4.5.2 Étranger",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Emballage spécial · {g}dédouanement{/g} · assurance · spécialistes / transitaires."
      },
      {
        "kind": "heading",
        "text": "Incoterms 2020",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-incoterms-photo-v010.webp",
        "alt": "Deux partenaires examinent les conditions de livraison d’un envoi avant son transport.",
        "caption": "Les partenaires précisent les coûts et le moment où le risque change de responsable."
      },
      {
        "kind": "paragraph",
        "text": "Les {g}Incoterms 2020{/g} précisent qui organise et paie certaines étapes et à quel moment le risque passe du vendeur à l’acheteur. Le contrat indique la règle Incoterms et le lieu convenu."
      },
      {
        "kind": "paragraph",
        "text": "*International Commercial Terms* — répartissent entre vendeur et acheteur : - coûts (conditionnement, fret, assurances) - documents import / export - droits de douane / taxes - {g}transfert des risques{/g}"
      },
      {
        "kind": "paragraph",
        "text": "Familles usuelles (tout mode vs mer/fluvial) : {g}EXW{/g} · {g}FCA{/g} · {g}CPT{/g} · {g}CIP{/g} · {g}DAP{/g} · {g}DPU{/g} · {g}DDP{/g} (tout mode) · {g}FAS{/g} · {g}FOB{/g} · {g}CFR{/g} · {g}CIF{/g} (mer / fluvial)."
      },
      {
        "kind": "paragraph",
        "text": "De EXW (quasi tout à charge acheteur) à {g}DDP{/g} (vendeur jusqu'au lieu de destination dédouané)."
      }
    ],
    "summaryBlocks": [
      {
        "kind": "heading",
        "text": "4. Les systèmes de distribution",
        "sub": false
      },
      {
        "kind": "heading",
        "text": "4.1 Canaux de vente",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-canal-direct-photo-v010.webp",
        "alt": "Le torréfacteur remet son propre café à un client au comptoir de l’atelier.",
        "caption": "Le producteur vend son café à la personne qui va le consommer."
      },
      {
        "kind": "paragraph",
        "text": "Dans un {g}canal direct{/g}, la torréfaction prend elle-même la commande et remet le produit au client. Ce circuit peut passer par le comptoir de l’atelier ou par la boutique en ligne du producteur."
      },
      {
        "kind": "paragraph",
        "text": "La {g}vente directe{/g} relie le producteur au client. Un canal {g}indirect{/g} passe par un grossiste, un commerçant ou un autre intermédiaire. Une même entreprise peut utiliser plusieurs canaux, dont le commerce en ligne. Chaque canal impose des conditions de disponibilité et de remise."
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-canal-indirect-photo-v010.webp",
        "alt": "Une employée du magasin met en rayon du café reçu du producteur et une cliente prend un paquet.",
        "caption": "Le magasin reçoit le café et le revend ensuite à sa cliente."
      },
      {
        "kind": "paragraph",
        "text": "Le même café peut aussi passer par un {g}intermédiaire{/g}. Le client achète alors au magasin, qui avait commandé le café au producteur ou à un grossiste."
      },
      {
        "kind": "heading",
        "text": "4.2 Distribution (répartition)",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-reseau-de-distribution-photo-v010.webp",
        "alt": "Des camionnettes relient le dépôt régional aux commerces des environs.",
        "caption": "Les tournées relient le dépôt régional aux points de vente des environs."
      },
      {
        "kind": "paragraph",
        "text": "Le {g}réseau de distribution{/g} relie les sites de production, les lieux de stockage et les clients. Un dépôt régional rapproche le stock des magasins et permet de regrouper des livraisons sur une tournée."
      },
      {
        "kind": "paragraph",
        "text": "La {g}distribution{/g} organise la circulation des biens vers le destinataire. On décide où placer le stock, s’il faut livrer directement ou passer par une plateforme, et comment sélectionner les prestataires. Comparez délais, volumes, coût et qualité pour chaque parcours."
      },
      {
        "kind": "heading",
        "text": "4.3 et 4.4 Marché postal et transports",
        "sub": true
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/607/commun/log-607-rail-photo-v002.webp",
        "alt": "Un train de fret transporte des conteneurs sur des wagons plats.",
        "caption": "Plusieurs modes peuvent servir le même canal de vente. Le trajet direct et la solution combinée demandent des moyens différents."
      },
      {
        "kind": "paragraph",
        "text": "Les services postaux transportent des lettres et colis selon des prestations différentes. Les transporteurs immatriculés et organisateurs de transport travaillent avec d’autres règles selon le mode et le périmètre. Vérifiez le {g}délai{/g}, la {g}preuve de dépôt{/g}, la traçabilité et les conditions de transport, plutôt que de comparer uniquement le prix."
      },
      {
        "kind": "heading",
        "text": "4.5 Exemple",
        "sub": true
      },
      {
        "kind": "paragraph",
        "text": "Une commande de bacs pour plusieurs magasins peut passer par un dépôt central. Une commande urgente peut être livrée directement si les conditions permettent d’assurer le délai."
      },
      {
        "kind": "image",
        "src": "/assets/logistique/600/604/cfc/log-604-incoterms-photo-v010.webp",
        "alt": "Deux partenaires examinent les conditions de livraison d’un envoi avant son transport.",
        "caption": "Les partenaires précisent les coûts et le moment où le risque change de responsable."
      },
      {
        "kind": "paragraph",
        "text": "Pour un envoi à l’étranger, les {g}Incoterms 2020{/g} définissent les coûts de livraison et le transfert des risques. Avec {g}EXW{/g}, le vendeur met la marchandise à disposition au lieu convenu. Avec {g}DDP{/g}, il l’achemine au lieu convenu et prend en charge le dédouanement à l’importation."
      }
    ],
    "module": "604",
    "revision": "604-v004",
    "approvedFor": [
      "CFC"
    ]
  }
] satisfies readonly LogistiqueUnit[]
