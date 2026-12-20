import type { HomeUnit } from './logement'
import './habitat.css'

type TaskProps = { unit: HomeUnit, correction: boolean }

function Plan() {
  return <svg className="fd-plan" viewBox="0 0 540 325" role="img" aria-label="Plan d’un logement avec six zones numérotées">
    <g fill="none" stroke="#304658" strokeWidth="3" strokeLinejoin="round">
      {/* Jardin, clôture et pas japonais */}
      <path fill="#e8f1dc" d="M8 8H532V317H8Z"/>
      {[53, 135, 220].map(y => <g key={y}>
        <circle cx="482" cy={y} r="26" fill="#c2dcaa"/><circle cx="482" cy={y} r="10"/>
      </g>)}
      <path d="M18 18H425V256H18Z" fill="#fff"/>
      <path d="M172 18V100M172 133V256M18 148H108M140 148H172" strokeWidth="5"/>
      {/* Lit, tables de nuit, baignoire et lavabo */}
      <path d="M32 34H129V125H32Z" fill="#dceafa"/>
      <path d="M61 34V125M37 43H55V71H37ZM37 87H55V115H37Z" fill="white"/>
      <rect x="32" y="167" width="43" height="78" rx="18" fill="#d4edf2"/>
      <circle cx="54" cy="178" r="4"/><ellipse cx="115" cy="231" rx="20" ry="12"/>
      {/* Cuisine ouverte et coin repas */}
      <path d="M190 19H424V117H391V53H190Z" fill="#e5eded"/>
      <rect x="219" y="25" width="46" height="21" rx="6"/>
      {[327, 343].map(x => <g key={x}><circle cx={x} cy="29" r="5"/><circle cx={x} cy="43" r="5"/></g>)}
      <rect x="267" y="79" width="74" height="35" rx="7" fill="#f4e2c9"/>
      <path d="M282 65h44v14h-44zM282 114h44v14h-44z"/>
      {/* Canapé, table basse et porte-fenêtre */}
      <rect x="200" y="174" width="105" height="54" rx="11" fill="#dae9f6"/>
      <path d="M212 178v37h81v-37M252 178v37"/>
      <rect x="329" y="175" width="52" height="40" rx="9" fill="#f4e2c9"/>
      <path d="M266 256V305H422V256" fill="#edf1f4"/>
      {Array.from({length: 10}, (_,i) => <path key={i} d={`M${275 + 15*i} 290v15`}/>)}
      <path d="M266 290H422M300 254H385M300 260H385"/>
    </g>
    {[[144,53],[139,185],[200,85],[389,231],[343,276],[482,280]].map(([x,y],i) =>
      <g key={i}><circle cx={x} cy={y} r="16" fill="#174d72"/>
        <text x={x} y={y+6} textAnchor="middle" fill="white" fontSize="19" fontWeight="700">{i+1}</text></g>)}
  </svg>
}

function Answers({ rows, correction }: { rows: string[][], correction: boolean }) {
  return <div className="fd-questions">{rows.map(([q, a]) => <section key={q}>
    <h3>{q}</h3>{correction ? <p className="fd-key">{a}</p> : <div className="fd-write"/>}
  </section>)}</div>
}

export function HomeTask({unit, correction}: TaskProps) {
  switch (unit) {
    case 'a1-l05': return <>
      <h2>Quel appareil ne marche plus ?</h2>
      <p>Lis les messages. Écris le nom de chaque appareil avec son article. Utilise chaque mot une fois.</p>
      <div className="fd-note">la bouilloire　·　le réfrigérateur　·　la cafetière　·　le lave-linge　·　l’aspirateur　·　le lave-vaisselle</div>
      <Answers correction={correction} rows={[
        ['1. Le café ne coule plus dans le pot.', 'La cafetière.'],
        ['2. Je lance le programme. Les assiettes restent sales.', 'Le lave-vaisselle.'],
        ['3. Le lait et le fromage ne restent plus au frais.', 'Le réfrigérateur.'],
        ['4. Le tambour ne tourne plus. Le linge reste mouillé.', 'Le lave-linge.'],
        ['5. L’eau pour mon thé reste froide dans le récipient électrique.', 'La bouilloire.'],
        ['6. La poussière reste sur le tapis. La machine n’aspire plus.', 'L’aspirateur.'],
      ]}/>
      <p>À deux, explique une panne sans nommer l’appareil. Ton partenaire doit trouver son nom.</p>
    </>
    case 'reparateurs': return <>
      <h2>Qui peut venir ?</h2>
      <p>Lis la liste des personnes disponibles. Pour chaque problème, écris le métier et l’heure de passage.</p>
      <div className="fd-table">{[
        ['8 h', 'Nina, électricienne'], ['9 h', 'Léo, menuisier'], ['10 h', 'Yuna, plombière'],
        ['11 h', 'Oscar, peintre'], ['14 h', 'Amir, serrurier'], ['16 h', 'Paul, technicien en informatique'],
      ].map(([time,job]) => <p key={time}><b>{time}</b><span>{job}</span></p>)}</div>
      <Answers correction={correction} rows={[
        ['La clé est cassée dans la serrure.', 'Le serrurier vient à 14 h.'],
        ['Un tuyau laisse passer de l’eau.', 'La plombière vient à 10 h.'],
        ['La prise électrique doit être remplacée.', 'L’électricienne vient à 8 h.'],
        ['L’ordinateur ne démarre plus.', 'Le technicien vient à 16 h.'],
      ]}/>
      <p>Pour les deux métiers qui restent, imagine un problème et dis à quelle heure la personne vient.</p>
      {correction && <p className="fd-key">Le menuisier répare une table à 9 h. Le peintre repeint le mur à 11 h.</p>}
    </>
    case 'pannes': return <>
      <h2>Je prends rendez-vous</h2>
      <p>La régie répond au téléphone. Remets la conversation dans l’ordre. Commence par la lettre D.</p>
      <div className="fd-ads">
        <section>A　– C’est rue des Fleurs 3, à Sion.</section>
        <section>B　– Oui, je confirme mardi à 14 h. Merci, au revoir.</section>
        <section>C　– Bonjour, le radiateur de ma chambre reste froid.</section>
        <section>D　– Régie du Parc, bonjour. Quel est le problème ?</section>
        <section>E　– Merci pour l’adresse. Mardi à 14 h, c’est possible ?</section>
        <section>F　– Je note le problème de chauffage. Quelle est votre adresse ?</section>
      </div>
      <p>Ordre　{correction ? <b className="fd-key">D → C → F → A → E → B</b> : 'D → ___ → ___ → ___ → ___ → ___'}</p>
      <Answers correction={correction} rows={[
        ['Quel appareil faut-il réparer et dans quelle pièce ?', 'Le radiateur de la chambre.'],
        ['Écris le lieu, le jour et l’heure dans ton agenda.', 'Rue des Fleurs 3 à Sion, mardi à 14 h.'],
      ]}/>
    </>
    case 'adresse': return <>
      <h2>J’envoie une lettre en Suisse</h2>
      <p>Ces informations sont dans le désordre. Écris l’adresse sur les trois lignes de l’enveloppe.</p>
      <div className="fd-note">Fribourg　·　12　·　Olena Marchenko　·　1700　·　Rue du Parc</div>
      <div className="fd-envelope">
        {['Olena Marchenko', 'Rue du Parc 12', '1700 Fribourg'].map(line =>
          <div className="fd-write" key={line}>{correction && <b className="fd-key">{line}</b>}</div>)}
      </div>
      <h3>Je vérifie avant de poster</h3>
      <p>La commune est la ville ou le village. En Suisse, le code postal a quatre chiffres. Fribourg est aussi le nom du canton.</p>
      <Answers correction={correction} rows={[
        ['Quel est le numéro de l’immeuble ?', '12.'],
        ['Quel est le code postal ?', '1700.'],
        ['Dans quelle commune la lettre doit-elle arriver ?', 'Fribourg.'],
      ]}/>
    </>
    case 'logements': return <>
      <h2>Je choisis une annonce</h2>
      <p>Lis les trois annonces. Le loyer est la somme à payer chaque mois.</p>
      <div className="fd-ads">
        <section><h3>A · Studio</h3><p>Une seule pièce avec un coin cuisine. Près de la gare. 740 francs par mois.</p></section>
        <section><h3>B · Appartement</h3><p>Un salon et une chambre séparée. Deuxième étage avec ascenseur. 1 080 francs par mois.</p></section>
        <section><h3>C · Pavillon</h3><p>Petite maison avec deux chambres et un jardin. 1 450 francs par mois.</p></section>
      </div>
      <p>Écris la lettre de la bonne annonce. Souligne les mots qui t’aident.</p>
      <Answers correction={correction} rows={[
        ['Linh a besoin de deux chambres et d’un jardin.', 'C. Le pavillon a deux chambres et un jardin.'],
        ['Hugo veut une chambre séparée. Il a 1 100 francs par mois.', 'B. La chambre est séparée et le loyer est de 1 080 francs.'],
        ['Amina va à la gare à pied. Son budget est de 800 francs.', 'A. Le studio est près de la gare et coûte 740 francs.'],
        ['Tu choisis une annonce. Quelle question poses-tu pour visiter ?', 'Par exemple, est-ce que je peux visiter le studio samedi ?'],
      ]}/>
    </>
    case 'a1-l04': return <>
      <h2>Je me repère sur un plan</h2>
      <p>Observe les meubles et les objets. Écris le nom de chaque endroit avec son article.</p>
      <Plan/>
      <div className="fd-rooms">{['la chambre', 'la salle de bains', 'la cuisine', 'le salon', 'le balcon', 'le jardin'].map((room,i) =>
        <div key={room} className="fd-write">{i+1}. {correction && <b className="fd-key">{room}</b>}</div>)}</div>
      <Answers correction={correction} rows={[
        ['Dans quelle pièce vois-tu le canapé ?', 'Dans le salon, au numéro 4.'],
        ['Quels sont les deux espaces à l’extérieur ?', 'Le balcon et le jardin.'],
      ]}/>
    </>
  }
}
