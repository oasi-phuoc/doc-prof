import { Lines, Prompts, Task } from './Exercises'
import { transport } from './transport'

export function TravelActivity({activity,correction}:{
  activity:'ads'|'appointment'|'agenda'|'directions', correction:boolean
}) {
  switch (activity) {
    case 'ads': return <>
      <p><b>Comparez</b> les annonces. Soulignez les mots qui justifient votre choix.</p>
      <section className="fd-note"><h3>A · Optique de la Gare</h3>
        <p>Place de la Gare 2, Sion<br/>Lundi au samedi de 8 h à 18 h. Vente de lunettes uniquement. Pas de test pour le permis.</p>
      </section>
      <section className="fd-note"><h3>B · Optique du Parc</h3>
        <p>Rue du Lac 8, Sion<br/>Test de vue pour le permis sur rendez-vous. Mardi et jeudi de 9 h à 18 h. Prix du test · 20 CHF.</p>
        <p>Apportez votre formulaire et une pièce d’identité. Si vous portez des lunettes, prenez-les.</p>
      </section>
      <small>Annonces fictives. Les tarifs et conditions peuvent varier.</small>
      <Prompts rows={transport.reading} correction={correction}/>
      <Task n={5} title="À deux, comparez les sources.">
        <p>Relisez vos réponses de la feuille 3. Quel objet est indiqué dans l’annonce, mais pas dans l’appel ?</p>
        <Lines answer={correction && 'Les lunettes. L’annonce précise de les prendre.'}/>
      </Task>
    </>
    case 'appointment': return <>
      <Task n={1} title="Notion de grammaire · Chez ou au ?">
        <p className="fd-note">Je vais <b>chez</b> l’opticien. Je vais <b>au</b> magasin.<br/>Ici, « chez » va avec une personne. « Au » remplace « à le ».</p>
        <p>Réécrivez avec « chez » ou « au ».</p>
        <Prompts letters rows={[
          ['Je vais … cabinet.','Je vais au cabinet.'],
          ['J’ai rendez-vous … le dentiste.','J’ai rendez-vous chez le dentiste.'],
          ['Sami va … l’opticienne.','Sami va chez l’opticienne.'],
        ]} correction={correction}/>
      </Task>
      <Task n={2} title="Quel horaire convient pour le test ?">
        <p>Comparez son agenda aux horaires de la feuille 4.</p>
        <div className="fd-note">Mardi · Cours toute la journée<br/>Jeudi · Stage de 8 h à 16 h, à côté du magasin<br/>Vendredi · Journée libre</div>
        <p>Entourez le seul horaire possible. Expliquez votre choix.</p>
        <p>Mardi à 9 h　 /　 {correction?<u className="fd-key">Jeudi à 16 h 30</u>:'Jeudi à 16 h 30'}　 /　 Vendredi à 10 h</p>
        <Lines count={2} answer={correction && 'Exemple · Jeudi à 16 h 30, le stage est fini. Le magasin propose le test.'}/>
      </Task>
      <Task n={3} title="Refusez et proposez un autre moment.">
        <p>« Mardi à neuf heures, ça vous va ? » Répondez sans lire le dialogue.</p>
        <Lines count={2} answer={correction && 'Exemple · Mardi, je suis en cours. Vous avez une place jeudi après 16 h ?'}/>
      </Task>
    </>
    case 'agenda': return <>
      <Task n={1} title="Un message à corriger">
        <p>Sami a fait trois erreurs. Comparez avec l’appel et l’annonce B. Barrez les erreurs et réécrivez le message.</p>
        <p className="fd-note">Test de vue · Mardi à 16 h 13<br/>Optique du Parc · Rue du Lac 8, Sion · 30 CHF</p>
        <Lines count={2} answer={correction && 'Test de vue jeudi à 16 h 30, Optique du Parc, rue du Lac 8 à Sion. Prix · 20 CHF.'}/>
      </Task>
      <Task n={2} title="L’agenda de Sami">
        <p>Notez le rendez-vous accepté au téléphone. Sami porte des lunettes.</p>
        <div className="fide-fields">{[
          ['Jour et heure','Jeudi à 16 h 30'],['Motif','Test de vue pour le permis'],
          ['Lieu','Optique du Parc, rue du Lac 8, Sion'],['Prix','20 francs'],
          ['À prendre','Formulaire, pièce d’identité et lunettes'],
        ].map(([field,value])=><div key={field}><b>{field}</b><Lines answer={correction && value}/></div>)}</div>
      </Task>
      <Task n={3} title="Confirmez par écrit.">
        <p>Écrivez un court message à l’opticienne. Confirmez le jour et l’heure. Posez une question sur ce qu’il faut apporter.</p>
        <Lines count={4} answer={correction && 'Exemple · Bonjour, je confirme le rendez-vous de jeudi à 16 h 30. Je dois aussi prendre mes lunettes ? Merci, Sami.'}/>
      </Task>
      <Task n={4} title="À deux">
        <p>Lisez la note de votre partenaire. Pouvez-vous dire où aller, à quelle heure et quoi prendre ?</p>
      </Task>
    </>
    case 'directions': return <>
      <p className="fd-note">En classe, nous jouons une visite chez l’opticien. Nous travaillons le français. Ce jeu ne mesure pas la vue.</p>
      <Task n={1} title="Notion de grammaire · Donner une consigne">
        <p>« Vous regardez à droite » devient « Regardez à droite ! » Dans ces phrases, enlevez « vous ». Donnez les consignes.</p>
        <Prompts letters rows={[
          ['Vous cachez un œil.','Cachez un œil.'],
          ['Vous montrez le triangle.','Montrez le triangle.'],
          ['Vous tournez la tête à gauche.','Tournez la tête à gauche.'],
        ]} correction={correction}/>
      </Task>
      <Task n={2} title="Où est la forme ?">
        <div className="fide-shapes" aria-label="Deux lignes de formes">
          <span>1</span><span>○</span><span>□</span><span>△</span>
          <span>2</span><span>△</span><span>○</span><span>□</span>
        </div>
        <Prompts letters rows={[
          ['Quelle forme est à droite sur la première ligne ?','Le triangle.'],
          ['Où se trouve le cercle sur la deuxième ligne ?','Au milieu.'],
        ]} correction={correction}/>
      </Task>
      <Task n={3} title="À deux, donnez deux consignes à la suite.">
        <p>Utilisez « à gauche », « au milieu » ou « à droite ». Votre partenaire montre les formes, puis donne les consignes à son tour.</p>
        <p>Si besoin, dites « Je vois flou » ou « Pouvez-vous répéter ? ».</p>
        <Lines count={2} answer={correction && 'Exemple · Regardez la deuxième ligne. Montrez la forme à gauche.'}/>
      </Task>
    </>
  }
}
