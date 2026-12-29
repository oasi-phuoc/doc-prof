import { AnswerBox } from '@/fle/AnswerBox'
import { Lines, Prompts, Task } from './Exercises'
import { achats } from './achats'

export function ShopActivity({activity,correction}:{
  activity:'defects'|'receipt'|'conditions'|'returnForm', correction:boolean
}) {
  switch (activity) {
    case 'defects': return <>
      <Task n={1} title="Quel est le problème ?">
        <p>Observez les objets. Écrivez la lettre du problème sous chaque image.</p>
        <div className="fd-trio">{[
          ['vetements/baskets','Les baskets','B'],
          ['accessoires/sac-a-dos','Le sac','C'],
          ['technologie/casque-audio','Le casque','A'],
        ].map(([src,name,key])=><figure key={src}>
          <img src={'/lib/images/vocabulaire/'+src+'.webp'} alt={name}/>
          <figcaption>{name}　<b className={correction?'fd-key':undefined}>{correction?key:'…'}</b></figcaption>
        </figure>)}</div>
        <p>A　Je le mets sur mes oreilles. Je n’entends rien.</p>
        <p>B　La semelle se décolle. Elle ne tient plus.</p>
        <p>C　La fermeture est cassée. Le sac reste ouvert.</p>
      </Task>
      <Task n={2} title="Notion de grammaire · Décrire avec « être »">
        <p className="fd-note">Le bouton est cassé. La fermeture est cassée.<br/>
          Les boutons sont cassés. Les fermetures sont cassées.</p>
        <p>Utilisez « il », « elle », « ils » ou « elles » avec le verbe « être ». Accordez « cassé ».</p>
        <Prompts letters correction={correction} rows={[
          ['Le casque est en deux morceaux.','Il est cassé.'],
          ['La fermeture ne tient plus.','Elle est cassée.'],
          ['Les écouteurs ne fonctionnent plus.','Ils sont cassés.'],
          ['Les lunettes sont en deux morceaux.','Elles sont cassées.'],
        ]}/>
      </Task>
      <Task n={3} title="Faites deviner l’objet.">
        <p>Décrivez une panne sans nommer l’objet. Votre partenaire montre l’image. Puis changez de rôle.</p>
        <Lines answer={correction && 'Exemple · Je ne peux plus le fermer. Mes affaires tombent.'}/>
      </Task>
    </>
    case 'receipt': return <>
      <p><b>Lisez</b> le ticket d’Aya. Entourez le montant qu’elle a payé.</p>
      <div className="fide-receipt">
        <b>Boutique du Pont · Sion</b>
        <p>12 mai　·　14 h 30</p>
        <div><span>Baskets rouges · Réf. R38</span><span>Pointure 38</span></div>
        <div><span>Prix</span><span>60 CHF</span></div>
        <div><span>Rabais</span><span>−10 CHF</span></div>
        <div><b>Payé</b><b>{correction?<u className="fd-key">50 CHF</u>:'50 CHF'}</b></div>
      </div>
      <Prompts rows={achats.reading} correction={correction}/>
      <Task n={5} title="Le magasin trouve un deuxième ticket.">
        <div className="fd-note">Boutique du Pont · 12 mai · Baskets rouges<br/>Réf. R39　·　Pointure 39　·　Payé 50 CHF</div>
        <p>Pourquoi ce ticket ne convient-il pas à Aya ? Citez deux indices.</p>
        <Lines count={2} answer={correction && 'La référence R39 et la pointure 39 ne correspondent pas à la paire d’Aya.'}/>
      </Task>
    </>
    case 'conditions': return <>
      <p><b>Lisez</b> l’avis du magasin. Soulignez le lieu et les objets à apporter.</p>
      <section className="fd-note"><h3>Boutique du Pont · Service clientèle</h3>
        <p>Un défaut ? Présentez les chaussures et le ticket au service clientèle. Nous vérifions le produit et proposons une solution.</p>
      </section>
      <small>Exemple fictif. Vérifiez les conditions auprès du magasin concerné.</small>
      <Task n={1} title="Que dit vraiment l’avis ?">
        <p>Cochez « Oui », « Non » ou « Non précisé ».</p>
        <table><thead><tr><th>Affirmation</th><th>Oui</th><th>Non</th><th>Non précisé</th></tr></thead>
          <tbody>{([
            ['Il faut aller au service clientèle.',0],['Il suffit de montrer le ticket seul.',1],
            ['Il faut revenir dans les dix jours.',2],['Le magasin vérifie les chaussures.',0],
            ['Le magasin rembourse toujours.',2],
          ] as const).map(([q,k])=><tr key={q}><td>{q}</td>{[0,1,2].map(i=>
            <td key={i}><AnswerBox checked={correction && i===k}/></td>)}</tr>)}</tbody></table>
      </Task>
      <Task n={2} title="Posez les questions qui manquent.">
        <Prompts letters rows={[
          ['Vous voulez connaître le délai.','Exemple · J’ai combien de jours pour revenir ?'],
          ['Vous avez perdu le ticket. Vous avez une facture.','Exemple · Est-ce que la facture suffit ?'],
          ['Vous voulez savoir ce que le magasin peut faire.','Exemple · Que pouvez-vous me proposer ?'],
        ]} correction={correction}/>
      </Task>
      <p><b>À deux.</b> Posez une question. Si l’avis ne donne pas la réponse, dites « Je vais vérifier ». Inversez les rôles.</p>
    </>
    case 'returnForm': return <>
      <Task n={1} title="Quelle solution souhaitez-vous ?">
        <p>Complétez avec « un échange » ou « un remboursement ».</p>
        <Prompts letters rows={[
          ['Je veux récupérer mon argent. Je demande…','un remboursement.'],
          ['Je souhaite une autre paire. Je demande…','un échange.'],
        ]} correction={correction}/>
      </Task>
      <Task n={2} title="Service clientèle · Formulaire de retour">
        <p>Reprenez le ticket de la feuille 4. Complétez pour Aya. Cochez son choix dans le dialogue.</p>
        <div className="fide-fields">{[
          ['Article et référence','Baskets rouges, R38'],['Date d’achat','12 mai'],['Montant payé','50 CHF'],
        ].map(([field,value])=><div key={field}><b>{field}</b><Lines answer={correction && value}/></div>)}</div>
        <p>Je souhaite　{correction?'☒':'☐'} un échange　　 ☐ un remboursement</p>
      </Task>
      <Task n={3} title="Votre message au magasin">
        <p>Saluez, rappelez l’achat, décrivez le défaut et demandez une solution. Terminez par une formule de politesse.</p>
        <Lines count={5} answer={correction && 'Exemple · Bonjour, j’ai acheté ces baskets le 12 mai. La semelle se décolle. Je voudrais une autre paire en 38. Merci, Aya.'}/>
      </Task>
      <Task n={4} title="Relisez à deux.">
        <p>Retrouvez l’article, la date, le défaut et la solution. Demandez à votre partenaire de préciser ce qui manque.</p>
      </Task>
    </>
  }
}
