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
