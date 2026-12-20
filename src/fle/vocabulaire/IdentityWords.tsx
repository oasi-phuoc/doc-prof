import { libelleMot } from './articles'
import { CarteSuisse } from './CarteSuisse'
import { classList, documents, objectPath, supplies } from './identite'

export function AlphabetWords() {
  return <>
    <div className="iv-intro"><img src={objectPath('cahier')} alt=""/>
      <div><h3>Les 26 lettres</h3><p>La majuscule　<b>A</b></p><p>La minuscule　<b>a</b></p></div>
    </div>
    <div className="iv-alphabet">{[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c =>
      <span key={c}><b>{c}</b> {c.toLowerCase()}</span>)}</div>
    <section><h3>Les signes dans les prénoms</h3>
      <div className="iv-table">{[
        ['é','l’accent aigu','Noé'], ['è','l’accent grave','Inès'], ['ô','l’accent circonflexe','Jérôme'],
        ['ë','le tréma','Noël'], ['ç','la cédille','François'], ['-','le trait d’union','Anne-Marie'],
      ].map(([sign,name,example]) => <p key={name}><b>{sign}</b><span>{libelleMot(name)}</span><span>{example}</span></p>)}</div>
    </section>
    <p className="iv-note"><b>Épeler</b>, c’est dire les lettres une par une.<br/>Noé　N · O · É　« N, O, E accent aigu. »</p>
  </>
}

export function NumberWords() {
  const numbers = ['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze',
    'treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf','vingt']
  const tens = ['dix','vingt','trente','quarante','cinquante','soixante','septante','huitante','nonante','cent']
  return <>
    <section><h3>De zéro à vingt</h3>
      <div className="iv-numbers">{numbers.map((n,i) => <p key={n}><b>{i}</b> {n}</p>)}</div></section>
    <section><h3>Les dizaines en Suisse romande</h3>
      <div className="iv-numbers iv-tens">{tens.map((n,i) => <p key={n}><b>{(i+1)*10}</b> {n}</p>)}</div></section>
    <section className="iv-note"><h3>Les dizaines et les unités</h3>
      <div className="iv-numbers iv-tens">
        <p><b>21</b> vingt et un</p><p><b>24</b> vingt-quatre</p>
        <p><b>32</b> trente-deux</p><p><b>41</b> quarante et un</p>
      </div>
    </section>
    <p>Pour 80, on dit aussi « quatre-vingts » dans une partie de la Suisse romande.</p>
  </>
}

export function IdentityWords() {
  return <>
    <div className="iv-intro"><img src={classList[0].picture} alt="Sara au travail"/>
      <div><h3>Sara Ali</h3><p>« Je m’appelle Sara Ali. J’ai 24 ans. Je suis couturière. »</p></div></div>
    <section><h3>La fiche d’identité de Sara</h3>
      <div className="iv-lines">{[
        ['le prénom','Sara'], ['le nom de famille','Ali'], ['l’âge','24 ans'],
        ['la ville de résidence','Sion'], ['le pays d’origine','l’Italie'], ['la nationalité','italienne'],
        ['la langue parlée','l’italien'], ['la profession','couturière'],
        ['le courriel (l’e-mail)','sara@example.org'], ['le numéro de téléphone','077 000 00 00'],
      ].map(([field, value]) => <p key={field}><b>{libelleMot(field)}</b><span>{value}</span></p>)}</div>
    </section>
    <section><h3>Les documents de Sara</h3>
      <p>Avec sa carte d’identité, Sara montre qui elle est.</p>
      <p>Son permis de séjour indique qu’elle peut vivre en Suisse.</p>
    </section>
  </>
}

export function ContactWords() {
  return <>
    <div className="iv-intro"><img src={objectPath('enveloppe')} alt=""/>
      <div><h3>une adresse postale</h3><p>Lina Dias<br/>Rue des Lilas 8<br/>1920 Martigny</p></div></div>
    <div className="iv-lines">
      <p><b>une rue</b><span>Rue des Lilas</span></p>
      <p><b>un numéro de la maison</b><span>8</span></p>
      <p><b>un code postal (NPA)</b><span>1920</span></p>
      <p><b>une localité</b><span>Martigny</span></p>
    </div>
    <div className="iv-intro"><img src={objectPath('telephone')} alt=""/>
      <div><h3>un numéro de téléphone</h3><p>079 000 12 34</p><p>zéro sept neuf · zéro zéro zéro · douze · trente-quatre</p></div>
    </div>
    <div className="iv-intro"><img src={objectPath('ordinateur')} alt=""/>
      <div><h3>une adresse e-mail</h3><p>lina.dias@example.org</p><p><b>@</b>　arobase　　 <b>.</b>　point</p></div>
    </div>
    <p className="iv-note">Les coordonnées sont fictives.</p>
  </>
}

export function ObjectGrid({ school = false }: { school?: boolean }) {
  return <div className="iv-objects">{Object.entries(school ? supplies : documents).map(([label, file]) =>
    <figure key={file}><img src={objectPath(file)} alt=""/><figcaption><b>{libelleMot(label)}</b></figcaption></figure>)}</div>
}

export function DateWords() {
  return <>
    <div className="iv-intro"><img src={objectPath('calendrier')} alt=""/>
      <div><h3>un calendrier</h3><p>un jour · une semaine</p><p>un mois · une année</p></div></div>
    <section><h3>Les sept jours de la semaine</h3>
      <p>lundi · mardi · mercredi · jeudi · vendredi · samedi · dimanche</p></section>
    <section><h3>Les douze mois de l’année</h3>
      <div className="iv-numbers">{['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']
        .map((name, i) => <p key={name}><b>{String(i+1).padStart(2,'0')}</b> {name}</p>)}</div>
    </section>
    <section className="iv-list"><h3>Une date sur un formulaire</h3>
      <div className="iv-table">
        <p><b>jour</b><b>mois</b><b>année</b></p>
        <p><span>15</span><span>03</span><span>2001</span></p>
      </div>
      <p>15.03.2001　Le quinze mars deux mille un.</p>
      <p>01.05.2001　Le premier mai deux mille un.</p></section>
    <p className="iv-note"><b>La date de naissance</b> est le jour, le mois et l’année de la naissance.</p>
  </>
}

export function CountryWords() {
  return <>
    <CarteSuisse className="iv-map"/>
    <div className="iv-lines">{[
      ['la Suisse', 'Je viens de Suisse.'], ['la France','Je viens de France.'],
      ['l’Allemagne','Je viens d’Allemagne.'], ['l’Autriche','Je viens d’Autriche.'],
      ['le Liechtenstein','Je viens du Liechtenstein.'], ['l’Italie','Je viens d’Italie.'],
    ].map(([country, sentence]) => <p key={country}><b>{country}</b><span>{sentence}</span></p>)}</div>
    <p className="iv-note">À l’ouest, il y a la France. Au nord, il y a l’Allemagne. À l’est, il y a l’Autriche et le Liechtenstein. Au sud, il y a l’Italie.</p>
  </>
}

export function NationalityWords() {
  const rows = [
    ['la Suisse','suisse','suisse'], ['l’Italie','italien','italienne'], ['le Portugal','portugais','portugaise'],
    ['la Tunisie','tunisien','tunisienne'], ['l’Autriche','autrichien','autrichienne'], ['l’Espagne','espagnol','espagnole'],
    ['la France','français','française'], ['l’Allemagne','allemand','allemande'],
  ]
  return <>
    <section><h3>Le pays et la nationalité</h3>
      <div className="iv-table">
        <p><b>Le pays</b><b>Il est…</b><b>Elle est…</b></p>
        {rows.map(([country,m,f]) => <p key={country}><span>{country}</span><span>{m}</span><span>{f}</span></p>)}
      </div></section>
    <section><h3>Les langues du groupe</h3>
      <p>l’italien · l’allemand · le portugais · l’arabe · l’espagnol · le français</p></section>
    <div className="iv-intro"><img src={classList[1].picture} alt="Noé au travail"/>
      <div><h3>Noé</h3><p>« Je viens de Suisse. Je suis suisse. Je parle allemand. J’apprends le français. »</p></div></div>
    <p className="iv-note">On peut parler plusieurs langues. Dans un même pays, tout le monde ne parle pas la même langue.</p>
  </>
}

export function JobWords() {
  return <div className="iv-jobs">{classList.map(p => <figure key={p.id}>
    <img src={p.picture} alt={p.action}/><figcaption><b>{p.first} · {libelleMot(p.job)}</b><p>{p.action}</p></figcaption>
  </figure>)}</div>
}
