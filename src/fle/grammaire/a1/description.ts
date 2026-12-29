import { cap, lines, series, task } from './support'

// Le premier élément se lit avec son article. Le deuxième situe ce même objet.
export const places=lines(`
la cage;sur la table|le sac;sous le banc|la tasse;à droite de la théière|le vélo;devant la gare|les bottes;dans le placard
le canari;entre les deux plantes|les clés;au fond du panier|la photo;au-dessus du lit|la valise;derrière la porte|les livres;près du canapé
le ballon;à gauche du but|la lampe;sur le bureau|le savon;à côté du lavabo|les ciseaux;au fond du tiroir vert|la poubelle;sous l’évier
le bus;près du kiosque bleu|la pharmacie;en face de la poste|les toilettes;au bout du couloir|la caisse;près de la sortie|le chat;derrière le rideau
le manteau;sur la chaise|les verres;à droite des assiettes|la souris;à gauche du clavier|le miroir;au-dessus de la commode|la couverture;au pied du lit
les fleurs;sur le rebord de la fenêtre|la voiture;entre les deux arbres|le coffre;sous l’escalier|les serviettes;à côté de la douche|le passeport;dans la poche
la boulangerie;à droite du cinéma|le chien;sous la fenêtre|la bouteille;derrière la boîte|les pommes;sur le comptoir|le guichet;près du quai
la cour;derrière le bâtiment|les affiches;au-dessus du tableau|le tapis;devant le fauteuil|la lettre;dans la boîte aux lettres|le téléphone;au milieu des journaux
la fontaine;au milieu de la place|le colis;devant le garage|les chaussures;sous le radiateur|la poussette;près de la terrasse|le pain;à gauche du fromage
les vélos;derrière le portail|le bateau;sur le lac|la balle;entre deux chaises|les carottes;dans le frigo|la sortie;à droite des ascenseurs
`).map(s=>s.split(';'))

// Chaque portrait relie une qualité à un geste observable.
export const traits=lines(`
Lina;patiente;attend son tour|Amir;du courage;parle devant la classe|Nora;polie;dit merci au serveur|Marc;de la patience;répète la consigne|Inès;timide;parle peu en groupe
Nadia;de l’humour;fait rire ses amis|Hugo;gentil;porte les courses de son voisin|Zoé;du sang-froid;respire avant de répondre|Sami;joyeux;chante en arrivant|Léo;de la mémoire;retient tous les prénoms
Sara;impatiente;regarde sa montre sans arrêt|Noé;de bonnes idées;propose un jeu|Ali;travailleur;prépare ses leçons chaque soir|Eva;un esprit pratique;répare les objets cassés|Tom;curieux;pose beaucoup de questions
Mei;du talent;dessine de beaux portraits|Luc;calme;parle sans crier|Maya;du caractère;défend ses choix|Paul;impoli;coupe la parole|Idris;de la volonté;essaie encore après une erreur
Aïcha;généreuse;partage son repas|Jules;de l’énergie;organise toutes les sorties|Ingrid;souriante;accueille chacun avec le sourire|Moussa;du respect pour les autres;écoute sans interrompre|Mia;prudente;vérifie les freins du vélo
Léa;du mal à attendre;soupire dans la file|Omar;discret;garde les secrets|Ana;de la douceur;console un enfant|Karim;serviable;aide les nouveaux arrivants|Félix;de l’imagination;invente des histoires
Fatou;organisée;classe ses factures|Alba;une grande patience;laisse son fils finir sa phrase|Alex;bavard;raconte sa journée à tous|Emma;beaucoup de courage;ose demander de l’aide|Malik;ponctuel;arrive toujours à l’heure
Yara;le sens de l’humour;raconte des histoires drôles|Ivan;honnête;rapporte un portefeuille trouvé|Awa;de la créativité;trouve des activités pour tous|David;patient;reprend la lecture lentement|Sofia;un grand cœur;accueille les personnes seules
Rita;attentive;remarque les petits détails|Bilal;le sens du partage;prête ses outils|Alice;gentille;offre des fleurs à sa voisine|Mehdi;le sourire facile;sourit aux passants|Hélène;courageuse;affronte sa peur du vide
Rami;une grande curiosité;visite un musée chaque semaine|Jade;calme;reste tranquille dans le bruit|Lou;le sens de l’organisation;prépare une liste précise|Rose;respectueuse;demande avant de prendre un objet|Enzo;beaucoup de patience;montre le geste plusieurs fois
`).map(s=>s.split(';'))

export const descriptions=[
  series('descriptionLieu','C’est pour nommer. Il y a pour dire ce que je vois. Il est ou elle est pour situer.',
    'Situez un autre objet.',places.map(p=>p[0]),(noun,i)=>{
      const where=places[i][1]
      const plural=noun.startsWith('les ')
      const female=noun.startsWith('la ') || ['les bottes','les clés','les toilettes','les serviettes','les pommes','les affiches','les chaussures','les carottes'].includes(noun)
      const subject=(female?'Elle':'Il')+(plural?'s sont':' est')
      const source=cap(noun)+' '+(plural?'sont':'est')+' '+where+'.'
      if(i%3===0)return task('['+subject+'] '+where+'.',[plural?'Il est':'Ils sont',plural?'Elle est':female?'Il est':'Elle est'],source,
        'Remplacez le nom par un pronom.', 'Où '+(plural?'sont':'est')+' '+noun+' ?',noun,'Le pronom reprend « '+noun+' ».')
      if(i%3===1){
        const name=noun.replace(/^le /,'un ').replace(/^la /,'une ').replace(/^les /,'des ')
        return task(cap(where)+', [il y a] '+name+'.',['il est','ils sont'],source,'Commencez par le lieu. Utilisez « il y a ».','Que vois-tu '+where+' ?',undefined,'« Il y a » reste pareil au singulier et au pluriel.')
      }
      return task('['+(plural?'Ce sont':'C’est')+'] '+noun+' '+where+'.',[plural?'C’est':'Ce sont',subject],source,
        'Présentez avec « c’est » ou « ce sont ».','Tu me montres '+noun+' ?',undefined,'Je nomme '+(plural?'plusieurs choses avec « ce sont ».':'une chose avec « c’est ».'))
    }),
  series('caractere','Dites « elle est patiente » avec un adjectif. Dites « elle a de la patience » avec un nom.',
    'Décrivez une autre personne.',traits.map(p=>p[0]),(name,i)=>{
      const [,quality,action]=traits[i]
      const have=i%2===1
      return task(name+' ['+(have?'a':'est')+'] '+quality+'.',[have?'est':'a',have?'ont':'sont'],
        name+' '+action+'.','Décrivez '+name+' avec « '+quality+' ».',name+' '+action+'. Quel mot convient ?',undefined,
        have?'Avec « '+quality+' », je choisis avoir.':'« '+quality+' » décrit la personne. Je choisis être.')
    }),
]
