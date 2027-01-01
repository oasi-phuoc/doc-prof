// Inventaire des deux sélecteurs FLE, compléments et banques réellement appelées.
// « Conserver » concerne le rattachement au menu, jamais le visa de l’enseignant.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const {root,load}=require('./gattegno-loader.cjs')
const get=file=>load(root+'/src/'+file)
const {fleTypes,fleTopics}=get('fle/catalog')
const {selectionFor,fleExerciseChoices}=get('components/generator/fle-selection')
const {defaultPage}=get('math/catalog')
const {unitTitles,unitFor,vocabulary}=get('fle/dossier/parcours')
const {lessonActivities}=get('fle/curriculum')
const {lessonB1}=get('fle/b1/programme')
const {atelierGrammaire}=get('fle/grammaire/ateliers')
const {grammarTarget}=get('fle/grammaire/cibles')
const {grammarRange,grammarUnit}=get('fle/grammaire/questions')
const {situationBank,situationBanks,lessonSituations}=get('fle/grammaire/banks')
const {shortSeries}=get('fle/grammaire/a1/lecons')
const {contextsFor,contextItems}=get('fle/grammaire/contextes')
const {fleResources}=get('fle/generate')
const {greetingRange}=get('fle/salutations-bank')
const {originRange}=get('fle/grammaire/origine')
const {etreRange}=get('fle/grammaire/etre')
const {catalogue}=get('fle/entrainement/catalogue')
const former=get('grammaire/theory/fle/anciens-entrainements.json')
const {familyTrainingBank}=get('fle/grammaire/famille')
const {formats,storyTitles,possessivePractice}=get('fle/grammaire/possessifs')
const {familyModes,familyPractice,stages}=get('fle/grammaire/relations')
const {pronounModes}=get('fle/grammaire/pronoms-possessifs')
const {pronounPractice}=get('fle/grammaire/exercices-pronoms')
const {accordRange}=get('fle/grammaire/accords-a1')
const formerDescriptions=get('fle/theorie/description').description
const replacedContexts={
    'a1-l12':['G065','G066'],viennoiseries:['G067'],patisseries:['G068'],recette:['G069'],
    'a1-l11':['G062'],boissons:['G063'],marche:['G064'],
    'a1-l10':['G056'],cadeaux:['G057'],couleurs:['G058'],accessoires:['G059'],matieres:['G060'],tenue:['G061'],
    'a1-l20':['G100'],musees:['G101'],lieuxCulturels:['G102'],artistes:['G103'],
    'a1-l16':['G086'],billets:['G087'],voiture:['G088'],autocar:['G089'],'a1-l17':['G090'],bagages:['G091'],formalites:['G092'],'a1-l18':['G093'],pension:['G094'],chambre:['G095'],paysages:['G096'],meteo:['G097'],'a1-l19':['G098','G099'],
    salutations:['G001','G002'],identite:['G003','G004'],nationalites:['G005','G006','G007','G008'],
    metiers:['G009','G010','G011'],etatCivil:['G014'],
    outilsBureau:['G052','G053'],'a1-l09':['G054'],entreprise:['G055'],
    'a1-l15':['G083'],itineraire:['G084'],lieuxVille:['G085'],
    'a1-l14':['G077','G078'],medicaments:['G079'],soins:['G080'],blessures:['G081'],garde:['G082'],
    'a1-l13':['G072'],consultation:['G073'],symptomes:['G074'],soignants:['G075'],centres:['G076'],
    monCorps:['G070'],monVisage:['G071'],
  'a1-l02':['G012'],parente:['G013'],descriptionLieu:['G015','G016'],portrait:['G017'],
  caractere:['G018'],dateInvitation:['G019','G020'],mois:['G021'],saisons:['G022'],heureInvitation:['G023'],'a1-l03':['G024','G025'],buffet:['G026'],
    adresse:['G027'],logements:['G028'],'a1-l04':['G029','G030','G031'],
    'a1-l05':['G032','G033'],reparateurs:['G034'],pannes:['G035'],
    'a1-l06':['G036'],qualites:['G037'],voisinage:['G038'],animaux:['G039'],vieClasse:['G040'],
    'a1-l07':['G041','G042'],campus:['G043'],materiel:['G044'],devoirs:['G045'],inscription:['G046'],
    tempsJournee:['G047'],rituels:['G048'],'a1-l08':['G049'],troisRepas:['G050'],quotidien:['G051'],
}
const rows=[]
const usedCases=new Set()
const contentSizes=new Map()
const {ateliers,etape}=get('fle/grammaire/a1/parcours')
const actions=new Map(catalogue('grammaire').flatMap(stage=>stage.titles.map(t=>[t.id,[stage.name,t.title]])))
const three='Choisir → transformer → réemployer'
const broad='Vérifier les mots et le niveau de chaque situation avant de la proposer.'
const verdicts={
  1:'Observer la forme utile dans un exemple lié à la leçon.',
  2:'Repérer la forme de la leçon et retrouver la marque demandée sur le corrigé.',
  3:'Relire les trois choix dans la phrase. Une seule forme doit convenir.',
  4:'Relier la phrase au bon élément et préciser si une forme peut servir plusieurs fois.',
  5:'Justifier le choix avec un indice de sens ou d’accord.',
  6:'Reconstruire la phrase sans isoler les signes de ponctuation.',
  7:'Écrire la forme en s’appuyant sur le sujet, le nom ou le repère de temps.',
  8:'Rétablir la forme dans la phrase et vérifier la cause de l’erreur.',
  9:'Dicter la phrase puis repérer la difficulté sur le corrigé.',
  10:'Comparer le départ et le résultat puis relever les mots modifiés.',
  11:'Faire un premier changement en s’aidant de la forme initiale.',
  12:'Transformer un autre cas en autonomie puis vérifier la phrase entière.',
  13:'Produire une réponse adressée à la personne qui pose la question.',
  14:'Produire une autre phrase qui respecte le sens et la contrainte grammaticale.',
  15:'Cacher et réécrire la phrase. Vérifier la forme ciblée en priorité.',
  16:'Rappeler la forme sans la liste de choix et la situer dans la phrase.',
}
const identity={0:'verbes',1:'questions',2:'phrases',3:'questions',4:'formes',7:'phrases'}
const specialized={
  relier:'Associer les formules au registre et au destinataire.',
  ordre:'Reconstituer la formule de salutation sans détacher la ponctuation.',
  completer:'Respecter les interlocuteurs et le registre de chaque échange.',
  pronom:'Choisir le sujet selon la personne à laquelle on parle.',
  remplacerSujet:'Remplacer le groupe nominal et vérifier le verbe.',
  observer:'Distinguer deux échanges selon les personnes qui parlent.',
  choisirSujet:'Choisir le pronom avant de vérifier la terminaison du verbe.',
  ecrireSujet:'Écrire le pronom au bon nombre sans oublier l’élision.',
}
function note(id,label,why,size='',stage='',decision='Conserver',next='') {
  if(size!=='') {
    assert.ok(size>0,id)
    assert.equal(contentSizes.get(id)??size,size,id)
    contentSizes.set(id,size)
  }
  return [id,label,size,stage,decision,why,next]
}
function situation(bank,stage,reason,decision,ref) {
  assert.ok(bank?.cases?.length>=50,bank?.unit)
  for(const c of bank.cases)usedCases.add(c.id)
  return note('situations/'+bank.unit+'/'+bank.revision,bank.rule,reason,bank.cases.length,stage,decision,ref)
}
function review(item,unit,topic,objectives) {
  const {id,type,label,options:d,section}=item
  const related=objectives.map(o=>o.id).join(' · ')
  if(d?.context) {
    const objective=objectives.find(o=>o.id===d.context)
    const tasks=contextItems({context:d.context,practiceQuantity:50})
    assert.equal(tasks.length,10,d.context)
    assert.ok(tasks.every(t=>t.prompt && t.answer && t.note),d.context)
    return note('contextes/'+objective.bank,objective.title,'La consigne, la réponse et le point de contrôle sont propres à chaque cas.',
      tasks.length,objective.format+' · '+three)
  }
  if(d?.part==='theorie'||!d&&(type.page==='theory'||id.endsWith('-theorie'))) {
    const target=d?.step?.notion ? unit+'/'+d.step.notion : d?.notion ?? d?.origin ?? d?.greeting ?? (d?.step?.verb ? type.id : d?unit : type.id)
    return note('theorie/'+target,label,'Présenter la règle et les exemples avant de masquer la forme.','','Découvrir')
  }
  if(item.linked) return note('module/'+type.id,section,'Le support vient de la banque liée. Contrôler le lexique du module et le niveau.','','Complément','Adapter',related)
  if(item.supplement) {
    const b=item.supplement.bank
    return note('catalogue/'+b.level+'/'+type.id,b?.objective??label,b?.level==='B1'?'Même source dans la leçon et dans la bibliothèque B1.':broad,
      b?.units.length,section,b?.level==='B1'?'Conserver':'Adapter',related)
  }
  if(d?.greeting) return note('salutations/'+(['choisirSujet','ecrireSujet'].includes(d.greeting)?'sujets':d.greeting),section,
    specialized[d.greeting],greetingRange(d.greeting)?.max,label)
  if(d?.origin) return note('provenance/'+(['choix','trou'].includes(d.origin)?'formes':d.origin),section,
    d.origin==='portrait'?'Trois phrases libres sous le portrait. La nationalité est donnée.':
    d.origin==='pays'?'Une phrase entière avec Je viens. La France est réservée au modèle.':'Vérifier le choix entre de, du et d’ avec le pays.',
    originRange(undefined,d.origin).max,label)
  if(d?.etre) return note('conjugaison/'+unit+'/'+d.etre,section,'Les données indiquent la personne du verbe. Vérifier le sujet et l’accord.',
    etreRange(d.etre).max,label)
  if(d?.part==='grammaire') {
    const code=d.training?.ids[0]??0
    const modele=etape(unit,code)
    if(modele && code>=1001 && code<=1070)
      return note('parcours/'+unit+'/'+code,modele[0],modele[4],modele[3],modele[1])
    if(d.accordA1) return note('accord/'+unit+'/'+d.accordA1,label,
      'Contrôler le sujet, la terminaison et, selon le format, le lien avec le drapeau ou le métier.',
      '', 'Jusqu’à '+accordRange(d.accordA1).max+' questions par tirage')
    if(d.possessive) {
      const mode=d.possessive
      const n=mode==='texte'?storyTitles.length:possessivePractice(mode,d).pool.values.length
      return note('determinants/'+mode,label,formats[mode][1],n,section)
    }
    if(d.pronoun) return note('pronoms/'+d.pronoun,label,pronounModes[d.pronoun][1],
      pronounPractice(d.pronoun).pool.values.length,section)
    if(d.familyMode) {
      const [notion,title,instruction,,level]=familyModes[d.familyMode]
      assert.equal(notion,d.grammarNotion)
      return note('famille/'+notion+'/'+d.familyMode,title,instruction,
        familyPractice(d.familyMode).pool.values.length,stages[level-1])
    }
    if(d.grammarNotion) {
      const bank=familyTrainingBank(d.grammarNotion,code)
      return note('notions/'+bank.unit,bank.rule,code?verdicts[code]:bank.action,bank.cases.length,label)
    }
    if(unit==='identite') return note('identite/'+identity[code],section,'Conserver les consignes spécifiques et le sens de l’échange.',
      grammarRange(unit,code).max,label)
    const bank=situationBanks.get(grammarUnit(type,unit))
    const target=grammarTarget(bank.unit,bank.revision)
    if(!code)return situation(bank,three,'La fiche associe choix, transformation et production. '+(target?.criterion ?? 'Vérifier les trois corrigés.'))
    const current=etape(unit,code)
    if(current && code>=411 && code<=914) return note('parcours/'+unit+'/'+code,current[0],current[4],current[3],current[1])
    if(current && unit==='a1-l03' && code>=181)return note('parcours/fete/preparatifs',current[0],current[4],current[3],current[1])
    if(current && unit==='buffet') return note('parcours/buffet/'+(code===191?'gestes':'services'),current[0],current[4],current[3],current[1])
    if(current && ['adresse','logements','a1-l04'].includes(unit)) {
      const cible={201:'suivi',202:'messages',203:'references',204:'lieux',211:'offres',212:'offres',213:'retraits',214:'paires',
        221:'legendes',222:'visites',223:'travaux',224:'peinture'}[code]
      assert.ok(cible,unit)
      return note('parcours/'+unit+'/'+cible,current[0],current[4],current[3],current[1])
    }
    if(current && ['a1-l05','reparateurs','pannes'].includes(unit)) {
      const cible=code===231?'etats':unit==='a1-l05'?'usages':unit==='reparateurs'?'ordres':'messages'
      return note('parcours/'+unit+'/'+cible,current[0],current[4],current[3],current[1])
    }
    if(current && ['a1-l06','qualites'].includes(unit)) {
      const cible={261:'consignes',262:'lieux',263:'consignes',264:'affiches',271:'gestes',272:'gestes',273:'accords',274:'attentes'}[code]
      assert.ok(cible,unit)
      return note('parcours/'+unit+'/'+cible,current[0],current[4],current[3],current[1])
    }
    if(current && unit==='voisinage') {
      const cible=code===284?'obstacles':code===286?'lessives':'buanderie'
      return note('parcours/'+unit+'/'+cible,current[0],current[4],current[3],current[1])
    }
    if(current && unit==='animaux')return note('parcours/animaux/zones',current[0],current[4],current[3],current[1])
    if(current && unit==='vieClasse')return note('parcours/vieClasse/relais',current[0],current[4],current[3],current[1])
    if(current && unit==='a1-l07')return note('parcours/a1-l07/horaires',current[0],current[4],current[3],current[1])
    if(current && unit==='campus')return note('parcours/campus/'+(code===324?'plans':'accueil'),current[0],current[4],current[3],current[1])
    if(current && unit==='materiel')return note('parcours/materiel/'+(code===333?'outils':'postes'),current[0],current[4],current[3],current[1])
    if(current && unit==='devoirs')return note('parcours/devoirs/cahier',current[0],current[4],current[3],current[1])
    if(current && unit==='inscription')return note('parcours/inscription/'+(code%2?'guichet':'retraits'),current[0],current[4],current[3],current[1])
    if(current && ['tempsJournee','rituels','a1-l08','troisRepas','quotidien'].includes(unit))
      return note('parcours/'+unit+'/'+(code===363?'agenda':'journee'),current[0],current[4],current[3],current[1])
    if(current && unit==='saisons') return note('parcours/saisons/'+(code===154?'voeux':'programmes'),current[0],current[4],current[3],current[1])
    if(current && unit==='mois') return note('parcours/mois/'+(code===141?'billets':'evenements'),current[0],current[4],current[3],current[1])
    if(current) return note('parcours/'+unit+(unit==='portrait' ? code===114?'/legendes':[111,117].includes(code)?'/photos':'/accords' : ''),current[0],current[4],current[3],current[1])
    const [stage,title]=actions.get(code)
    const atelier=atelierGrammaire(unit,code,bank.revision)
    if (atelier) return situation(bank,stage+' · '+atelier[1],verdicts[code]+' '+target.criterion)
    // La validation des demandes ouvertes et des distracteurs dépend
    // toujours de l'adéquation de chaque cas à la consigne.
    const adapt=[5,8,13,14].includes(code)
    assert.ok(target,unit)
    return situation(bank,stage+' · '+title,verdicts[code]+' '+target.criterion,adapt?'Adapter':'Conserver',adapt?related:'')
  }
  if(type.kind==='drill') {
    const resources=fleResources(type)
    assert.ok(resources.length,id)
    return note('entrainement/'+type.id,label,'Plusieurs supports possibles. Voir les ressources de ce sélecteur.','','Entraînement')
  }
  if(['text','write'].includes(type.page)) {
    const bank=lessonSituations('fle-'+(type.accord??type.sheet.id))
    if(bank)return situation(bank,type.page==='text'?'Choisir':'Écrire','La fiche courte reprend une série identifiée. Ne pas additionner ses formats.')
  }
  return note('fiche/'+type.id,section,broad,'',label,'Adapter',related)
}

for (const {id:topic,domain} of fleTopics) {
  const sources=(unitTitles(topic)??[['',lessonB1(topic)?.title??'Bibliothèque B1']]).map(([unit,title])=>{
    const anchor=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
    assert.ok(anchor,topic+' '+unit)
    return [unit,title,anchor.id]
  })
  const linked=Array.from(new Map(lessonActivities(topic).map(i=>[i.source,[i.source,i.group,i.type.id]])).values())
  for (const [unit,title,anchor] of [...sources,...linked]) {
    const menu=selectionFor(domain,{...defaultPage(domain),topic,exerciseType:anchor})
    const {items,initial}=fleExerciseChoices(menu)
    const entries=menu.items.filter(i=>i.category==='Grammaire')
    const native=sources.some(([s])=>s===unit)
    const objectives=contextsFor(unit||topic)
    const archives=native ? replacedContexts[unit]??[] : []
    if(native)assert.deepEqual(entries.flatMap(e=>e.options?.context??[]),objectives.map(o=>o.id).filter(id=>!archives.includes(id)),topic+' '+unit)
    for(const archived of archives){
      const config={...defaultPage(domain),topic,exerciseType:anchor,fleDossier:{part:'grammaire',context:archived}}
      const saved=selectionFor(domain,config).current
      assert.equal(saved.options?.context,archived,unit)
      const details=review(saved,unit,topic,objectives)
      const next=archived==='G066'?'grammaire-534':archived==='G053'?'grammaire-413':archived==='G042'?'grammaire-313':archived==='G035'?'grammaire-251':archived==='G032'?'grammaire-232':archived==='G031'?'grammaire-223':archived==='G025'?'grammaire-173':['G001','G002','G003','G004','G005','G006','G007','G008','G009','G010','G011','G013','G014'].includes(archived)
        ? 'grammaire-'+({G001:1001,G002:1007,G003:1010,G004:1014,G005:1016,G006:1019,G007:1021,G008:1023,G009:1024,G010:1027,G011:1029,G013:1061,G014:1052})[archived]
        :unit==='a1-l02'?'possessif-choix':'grammaire-'+(Object.keys(ateliers(unit)??{})[0]??4)
      assert.ok(entries.some(e=>e.id===next),unit)
      rows.push([domain.slice(-2).toUpperCase(),topic,unit,title,saved.section,'contexte-'+archived,details[1],'Archive','','',
        ...details.slice(0,3),'Fiche enregistrée','Conserver',archived==='G033'?'Réemploi dans le parcours voisinage, atelier 286 sur le lave-linge.':'L’ancienne série reste accessible à la réouverture.',next])
    }
    const liveWords=!native ? [] : !unit ? lessonB1(topic)?.words??[] :
      vocabulary(fleTypes.find(t=>t.id===anchor).lesson,unit).map(word=>word.word)
    const path=[domain.slice(-2).toUpperCase(),topic,unit||topic,title]
    if(native && ateliers(unit) && situationBanks.get(unit)?.revision===2){
      const expected=Object.keys(ateliers(unit)).map(Number)
      const old=situationBank(unit,2)
      assert.equal(entries.filter(e=>e.options?.part==='theorie').length,unit==='a1-l03'?3:1,unit)
      assert.deepEqual(entries.filter(e=>e.options?.part==='grammaire').map(e=>e.options.training.ids[0]),expected,unit)
      rows.push([...path,'Ancienne banque',unit+'/2',old.rule,'Archive','','',
        ...situation(old,'Fiche enregistrée','Les seize activités et la fiche courte restent lisibles par leur ancien numéro.', 'Remplacer','grammaire-'+expected[0])])
      // Dans ces unités, les cinq anciens types de fiche et leurs ressources
      // ont quitté le menu. Vérifier chaque accès avec son identifiant sauvegardé.
      const retired=fleTypes.filter(t=>t.topic===topic && unitFor(t)===unit && t.category==='Grammaire')
      for(const t of retired){
        const saved=selectionFor(domain,{...defaultPage(domain),topic,exerciseType:t.id}).current
        assert.equal(saved.id,t.id,unit)
        assert.ok(!entries.some(e=>e.id===t.id),unit)
        const link=t.page==='theory'?'theorie':'grammaire-'+expected[0]
        rows.push([...path,'Ancien accès',t.id,t.label,'Archive','','',
          ...note('archive/'+t.id,t.label,'Les nouvelles fiches utilisent les ateliers du sous-thème.','','Fiche enregistrée','Remplacer',link)])
        if(t.kind!=='drill')continue
        const keys=[...fleResources(t).map(r=>r.key),...former[t.sheet.id]??[]]
        for(const key of keys){
          const resource=fleResources(t,key).find(r=>r.key===key)
          assert.ok(resource,key)
          rows.push([...path,'Ancienne ressource',t.id+'/'+key,resource.bank.label,'Archive','','',
            ...note('catalogue/'+domain+'/'+key,resource.bank.objective,'Cette ressource reste liée à sa fiche enregistrée.','','Fiche enregistrée','Remplacer',link)])
        }
      }
    }
    if(native && situationBanks.get(unit)?.revision===3){
      const active=entries.filter(e=>e.options?.part==='theorie')
      assert.equal(active.length,1,unit)
      const expected=ateliers(unit)?Object.keys(ateliers(unit)).map(Number):[4,6,7,8,11,16]
      assert.deepEqual(entries.filter(e=>e.options?.part==='grammaire').map(e=>e.options.training.ids[0]),expected,unit)
      if(ateliers(unit)) {
        const former=situationBank(unit,3)
        rows.push([...path,'Ancienne banque',unit+'/3',former.rule,'Archive','','',
          ...situation(former,'Fiche enregistrée','Six activités restent lisibles par leur ancien numéro.', 'Remplacer','grammaire-'+expected[0])])
      }
      const old=situationBank(unit,2)
      assert.equal(old.revision,2,unit)
      assert.equal(old.cases.length,50,unit)
      const rule=active[0].label
      rows.push([...path,'Ancienne banque',unit+'/2',old.rule,'Archive','','',
        ...note('archive/'+unit+'/2',old.rule,'Les fiches enregistrées gardent les exemples et corrections de la deuxième révision.',old.cases.length,'Fiche enregistrée','Remplacer',unit+'/3')])
      for(const notion of formerDescriptions[unit]??[]){
        const fleDossier={part:'theorie',notion:notion.id}
        const saved=selectionFor(domain,{...defaultPage(domain),topic,exerciseType:anchor,fleDossier}).current
        assert.equal(saved.options?.notion,notion.id)
        const id='theorie-'+notion.id
        rows.push([...path,'Ancienne théorie',id,notion.title,'Archive','','',
          ...note('archive/'+id,notion.title,'Pour une nouvelle fiche, choisir « '+rule+' ».','','Fiche enregistrée','Remplacer','theorie')])
      }
    }
    if(native && ['identite','nationalites','metiers','salutations','etatCivil','parente'].includes(unit)){
      const actuels=new Set(entries.map(e=>e.id))
      for(const ancien of menu.archives){
        if(actuels.has(ancien.id)||ancien.options?.context||!ancien.options)continue
        const details=review(ancien,unit,topic,objectives)
        const renvoi=entries.find(e=>e.section===ancien.section && e.options.part===ancien.options.part) ??
          entries.find(e=>e.options.part===ancien.options.part)
        rows.push([...path,ancien.section,ancien.id,ancien.label,'Archive','','',
          ...details.slice(0,3),'Fiche enregistrée','Conserver','Le tirage et les champs de la fiche antérieure restent lisibles.',renvoi.id])
      }
    }
    if(native && unit==='parente'){
      // Le bouton « grammaire » concerne désormais les prépositions. Retrouver
      // le contenu d’origine via les options du dossier, sans utiliser cet id.
      for(const mode of [null,...Object.keys(pronounModes)]){
        const fleDossier=mode ? {part:'grammaire',grammarNotion:'possessifs',pronoun:mode}
          : {part:'theorie',step:{part:'theorie',notion:'possessifs',index:0,count:1}}
        const saved=selectionFor(domain,{...defaultPage(domain),topic,exerciseType:anchor,fleDossier}).current
        assert.equal(saved.id,'archive-pronoms')
        assert.deepEqual(saved.options,fleDossier)
        const label=mode?pronounModes[mode][0]:saved.label
        const details=review({...saved,label},unit,topic,objectives)
        rows.push([...path,saved.label,'archive-pronoms/'+(mode||'theorie'),label,'Archive','','',
          ...details.slice(0,3),'Fiche enregistrée','Conserver',details[5],mode?'grammaire-1064':'theorie-cahier'])
      }
    }
    // Plusieurs exercices partagent l’activité de leur page de théorie.
    // Seule l’entrée de la règle est une référence. En B1, le point de
    // grammaire présente aussi les exercices sur la même fiche.
    const theories=entries.filter(e=>e.options?.part==='theorie' ||
      !e.options && (e.type.page==='theory'||e.id.endsWith('-theorie')) ||
      e.type.part==='point' && !e.options?.context)
    for(const e of entries){
      const location=[...path,e.section,e.id,e.label,items.includes(e)?initial.has(e.id)?'Dossier par défaut':'Dossier au choix':'Éditeur individuel']
      const same=theories.filter(t=>t.section===e.section)
      const refs=(same.length?same:theories).map(t=>t.id)
      const links=[refs.join(' · '),liveWords.slice(0,5).join(' · ')]
      rows.push([...location,...links,...review(e,unit,topic,objectives)])
      if(e.type.kind!=='drill'||e.options)continue
      for(const {key,bank} of fleResources(e.type)){
        const sheet=key.split('-curriculum-fle-')[1]
        const source=sheet?lessonSituations('fle-'+sheet):undefined
        const decision=source?situation(source,bank.label,'Le QCM et le dossier réutilisent les mêmes positions.'):
          note('catalogue/'+bank.level+'/'+key,bank.objective,broad,bank.units.length,bank.label,'Adapter',objectives.map(o=>o.id).join(' · '))
        rows.push([...path,e.section,e.id+'/'+key,bank.label,'Ressource',...links,...decision])
      }
      for(const saved of former[e.type.sheet.id]??[]){
        const replacement=fleResources(e.type)[0]
        rows.push([...path,e.section,e.id+'/'+saved,saved,'Archive',...links,...note('catalogue/'+domain+'/'+saved,e.label,
          'Ressource retirée du tirage courant. La clé conservée dans une fiche permet de la rouvrir.','','Archive','Remplacer',replacement.key)])
      }
    }
  }
}
for(const [unit,id,label,next,why] of [
  ['outilsBureau','gram-ex-a3-nat-pluriel','Mettre une nationalité au pluriel','G053','Décrire le matériel du bureau. Le pluriel des nationalités relève de la leçon 1.'],
  ['outilsBureau','gram-ex-f7-curriculum-t','Accorder l’adjectif avec le nouveau nom','G053','Le matériel remplace les sujets généraux de l’ancienne série.'],
  ['fle-b1-l01','b1-l01-1/1','Raconter le fait le plus ancien','b1-l01-1/2','Relier un souvenir de fête ou de classe à un fait antérieur. Repérer l’auxiliaire au passé composé et le mettre à l’imparfait.'],
  ['fle-b1-l01','b1-l01-2/1','Accorder un participe avec avoir','b1-l01-2/2','Retrouver le complément direct dans la phrase de l’album. Comparer sa place avant ou après le verbe.'],
  ['fle-b1-l01','b1-l01-1/2','Raconter un souvenir','b1-l01-1/3','La frise et la légende accompagnent le nouveau tirage. La révision 2 conserve les mêmes faits sans cet appui.'],
  ['fle-b1-l01','b1-l01-2/2','Vérifier le complément direct','b1-l01-2/3','La fiche actuelle ajoute une légende à corriger et une comparaison de deux positions.'],
  ['fle-b1-l02','b1-l02-1/1','Relier deux verbes','b1-l02-1/2','Choisir la préposition devant le nom et faire la contraction. Utiliser les rubriques de l’annonce.'],
  ['fle-b1-l02','b1-l02-2/1','Raconter un mouvement','b1-l02-2/2','Distinguer lieu et objet pour chaque verbe du récit au secrétariat.'],
  ['fle-b1-l03','b1-l03-1/1','Ordonner deux étapes du voyage','b1-l03-1/2','L’ordre des deux propositions varie. L’étape terminée avant la suivante est au futur antérieur.'],
  ['fle-b1-l03','b1-l03-2/1','Imaginer une autre issue','b1-l03-2/2','La condition est possible. Employer le présent après si et le futur pour la solution.'],
  ['fle-b1-l04','b1-l04-1/2','Réunir les deux faits de la visite','b1-l04-1/3','Mêmes phrases. Le premier support situe le musée et la visite libre par rapport au rendez-vous en gare.'],
  ['fle-b1-l04','b1-l04-2/1','Situer les repères de la visite','b1-l04-2/2','Préciser la préposition de lieu et le repère pour placer le rendez-vous sur un plan.'],
  ['fle-b1-l05','b1-l05-1/1','Adoucir une demande ou suggérer une solution','b1-l05-1/2','Distinguer demande polie et proposition à partir de deux documents de l’atelier.'],
  ['fle-b1-l05','b1-l05-2/1','Éviter de répéter les noms','b1-l05-2/2','Vérifier indépendamment l’objet et son destinataire sur le bon de restitution.'],
  ['fle-b1-l06','b1-l06-1/1','Exprimer le but au travail','b1-l06-1/2','Associer deux actions dans une candidature et justifier le choix du lien par le sujet de chaque verbe.'],
  ['fle-b1-l07','b1-l07-1/1','Mettre deux logements en contraste','b1-l07-1/2','Opposer une caractéristique comparable sur deux annonces et tenir compte des charges.'],
  ['fle-b1-l08','b1-l08-1/1','Exprimer une décision au subjonctif','b1-l08-1/2','Séparer obligation et souhait et justifier la réservation de la salle en fonction des places et du budget.'],
  ['fle-b1-l09','b1-l09-1/1','Rapporter les paroles du cabinet','b1-l09-1/2','Distinguer une annonce, une question fermée et une consigne. Vérifier le nouvel horaire et les possessifs.'],
  ['fle-b1-l10','b1-l10-1/1','Décrire deux gestes simultanés','b1-l10-1/2','Réunir deux gestes au même moment quand les sujets sont identiques.'],
  ['fle-b1-l10','b1-l10-2/1','Raconter un choix regretté','b1-l10-2/2','Comparer le regret et la possibilité non réalisée dans le carnet de pause.'],
  ['fle-b1-l11','b1-l11-1/1','Relier des choix au restaurant','b1-l11-1/2','Comparer les menus boisson comprise puis justifier une décision par sa cause ou sa conséquence.'],
  ['fle-b1-l12','b1-l12-1/1','Décrire des objets au passif','b1-l12-1/2','Annoter le schéma de la lampe, puis passer au passif pour légender la caméra.'],
  ['fle-b1-l13','b1-l13-1/1','Comparer certitude et doute','b1-l13-1/2','Classer les messages datés et les rumeurs en distinguant les deux déclencheurs.'],
  ['fle-b1-l13','b1-l13-2/1','Présenter une nouvelle avec ce qui, ce que ou ce dont','b1-l13-2/2','Mettre en valeur le sujet ou le complément avec ce qui, ce que et la forme élidée ce qu’.'],
  ['fle-b1-l14','b1-l14-1/1','Réagir à un fait de nature','b1-l14-1/2','Remercier les bénévoles pour les plantations terminées avant de demander deux renforts.'],
  ['fle-b1-l15','b1-l15-1/1','Introduire un obstacle et défendre son idée','b1-l15-1/2','Conserver l’indicatif après même si et une décision malgré l’obstacle.'],
  ['fle-b1-l04','b1-l04-1/1','Relier deux informations avec dont','b1-l04-1/2','Dans la première version, la réponse était toujours « dont ». Contrôler aussi la suppression de « en » et des possessifs.'],
  ['depotA2','depotA2/1','Premier jour au dépôt','depotA2/2','Comparer les emplacements et les équipements ou signaler la limite d’une autorisation.'],
  ['a2-l24','a2-l24/1','Échanger un horaire','a2-l24/2','Expliquer un changement de planning ou une différence entre deux horaires en une ou deux phrases.'],
  ['creationA2','creationA2/1','Présenter une création','creationA2/2','Repérer un geste dans les trois étapes de confection d’un vêtement ou d’un accessoire.'],
  ['a2-l23','a2-l23/1','Comprendre son salaire','a2-l23/2','Situer une vérification, un calcul ou une démarche dans le déroulement des opérations sur la paie.'],
  ['candidatureA2','candidatureA2/1','Envoyer son CV','candidatureA2/2','Justifier la modification du dossier ou identifier le motif du rejet d’un document.'],
  ['a2-l22','a2-l22/1','Postuler à l’accueil','a2-l22/2','Relier la décision ou l’imprévu à sa cause en contrôlant les articles et l’élision.'],
  ['boulangerieA2','boulangerieA2/1','Le stage au fournil','boulangerieA2/2','Corriger les paroles d’un collègue sur la cuisson, la vente ou le service.'],
  ['a2-l21','a2-l21/1','Les conditions de travail','a2-l21/2','Relire les notes d’entretien et distinguer les refus, les habitudes et les activités terminées.'],
  ['pauseA2','pauseA2/1','Dire son besoin de pause','pauseA2/2','Relier les verbes selon le geste choisi pour reprendre la parole en classe ou au travail.'],
  ['a2-l19','a2-l19/1','Demander un aménagement calme','a2-l19/2','Repérer le verbe qui commande à ou de puis vérifier le début de l’infinitif pour l’élision.'],
  ['coursesA2','coursesA2/1','Expliquer les choix au supermarché','coursesA2/2','Distinguer le but et la conséquence à partir de deux idées liées aux achats pour quatre.'],
  ['a2-l17','a2-l17/1','Vérifier les ingrédients du repas','a2-l17/2','Relier une demande ou une précaution au choix du plat. La ponctuation est rétablie dans le corrigé.'],
  ['parcoursSanteA2','parcoursSanteA2/1','Retrouver une habitude au parc','parcoursSanteA2/2','Mettre en regard la nouvelle routine et les anciennes habitudes de course à pied.'],
  ['a2-l16','a2-l16/1','Comparer deux entraînements','a2-l16/2','Rapprocher les sports pratiqués aujourd’hui et les anciennes habitudes à décrire à l’imparfait.'],
  ['gardeA2','gardeA2/1','Présenter une démarche à la permanence','gardeA2/2','À partir d’un besoin exprimé au cabinet, choisir la personne du subjonctif après il faut que.'],
  ['a2-l15','a2-l15/1','Préparer une visite au cabinet dentaire','a2-l15/2','Présenter les besoins des patients et du personnel au subjonctif, y compris après qu’il ou qu’elle.'],
  ['sentierA2','sentierA2/1','Prévoir une solution en randonnée','sentierA2/2','Conserver le présent après si et annoncer les décisions du groupe au futur.'],
  ['a2-l14','a2-l14/1','Prévoir le programme sous la pluie','a2-l14/2','Adapter les activités à la météo et respecter la personne du verbe au futur.'],
  ['saladeA2','saladeA2/1','Partager le matériel du repas','saladeA2/2','Identifier le destinataire du geste sans confondre le nombre de personnes et celui des ustensiles ou des ingrédients.'],
  ['a2-l13','a2-l13/1','Inviter au club ou à une sortie','a2-l13/2','Choisir lui ou leur selon la personne ou le groupe qui reçoit la proposition.'],
  ['poterieA2','poterieA2/1','Désigner une pièce de poterie ou un outil','poterieA2/2','Observer la pièce du lexique et remplacer son nom par un pronom avant le verbe ou l’infinitif.'],
  ['a2-l12','a2-l12/1','Expliquer les gestes de la peinture','a2-l12/2','Reprendre l’outil ou l’œuvre mentionné dans la question et vérifier l’élision devant le verbe.'],
  ['menuVegetarienA2','menuVegetarienA2/1','Situer les préparatifs du menu à midi','menuVegetarienA2/2','Distinguer une cuisson en cours, une durée terminée et un moment passé ou futur.'],
  ['a2-l11','a2-l11/1','Lire les horaires du restaurant','a2-l11/2','Utiliser les heures du service pour compléter le repère de chaque étape du déjeuner.'],
  ['collecteA2','collecteA2/1','Rendre compte du tri des habits','collecteA2/2','Le rôle du bénévole dans la collecte précise la personne et le nombre pour l’accord avec être.'],
  ['a2-l10','a2-l10/1','Interroger le donateur','a2-l10/2','Former une question complète et distinguer le vous de politesse du vous pluriel.'],
  ['venteLivresA2','venteLivresA2/1','Présenter les articles de la kermesse','venteLivresA2/2','Rapprocher les deux faits sur les livres ou les exposants en évitant la répétition.'],
  ['a2-l09','a2-l09/1','Préciser les devoirs et les outils scolaires','a2-l09/2','Repérer le sujet du second verbe pour choisir entre qui, que et qu’.'],
  ['preparatifsA2','preparatifsA2/1','Répartir les préparatifs de la fête','preparatifsA2/2','Faire correspondre les tâches à leurs responsables et conjuguer les verbes au futur simple.'],
  ['a2-l08','a2-l08/1','Annoncer les décisions de réservation','a2-l08/2','À partir des demandes de matériel et des contraintes de la salle, exprimer chaque décision au futur simple.'],
  ['piqueNiqueA2','piqueNiqueA2/1','Questionner les invités du pique-nique','piqueNiqueA2/2','Choisir le bon registre et changer aussi les possessifs lors du passage de tu à vous.'],
  ['a2-l06','a2-l06/1','Répondre au comité de la fête','a2-l06/2','Identifier le destinataire de la demande et vérifier l’inversion avec vous.'],
  ['reportageA2','reportageA2/1','Accorder le participe dans une nouvelle','reportageA2/2','Passer des notes de la rédaction à la phrase à diffuser en partant de l’infinitif.'],
  ['a2-l05','a2-l05/1','Rapporter la vie du musée','a2-l05/2','Former le participe à partir de l’infinitif puis l’accorder avec le sujet du déplacement.'],
  ['a2-l03','a2-l03/1','Annoncer une démarche de location','a2-l03/2','Relier une pièce du dossier à une prochaine démarche au futur proche.'],
  ['visiteA2','visiteA2/1','Interroger pendant la visite','visiteA2/2','Partir d’un problème observé et former une question au futur proche.'],
  ['demenagementA2','demenagementA2/1','Annoncer une action à faire ou à éviter','demenagementA2/2','Déduire la décision du plan de déménagement et encadrer aller pour la négation.'],
  ['autoA2','autoA2/1','Dire un fait récent en voiture','autoA2/2','Repérer l’indice de l’incident et accorder venir avec les différents témoins.'],
  ['a2-l02','a2-l02/1','Le passé récent au départ du trajet','a2-l02/2','Annoncer la nouvelle à la gare ou à bord. Distinguer de et d’ devant le verbe.'],
  ['locationAutoA2','locationAutoA2/1','Distinguer fait terminé et projet','locationAutoA2/2','Tenir compte des indices de location, du moment et de la personne.'],
  ['a2-l01','a2-l01/1','La place des deux adjectifs','a2-l01/2','Comparer deux appareils à partir des prix. Accorder la taille et la couleur du modèle choisi.'],
  ['savA2','savA2/1','Réclamer un remplacement','savA2/2','Relier les solutions aux pannes en distinguant nouveau, nouvel et nouvelle.'],
  ['achatA2','achatA2/1','Accorder le dernier mot des achats','achatA2/2','Employer des formes attestées, y compris les accords de neuf, blanc et régional.'],
  ['paiementA2','paiementA2/1','Décrire un paiement','paiementA2/2','Éviter les terminaisons inventées. Associer le genre et le nombre à la transaction.'],
  ['livraisonA2','livraisonA2/1','Décrire un colis','livraisonA2/2','Faire choisir entre des formes existantes dans des notes de réception ou des rapports de livraison.'],
  ['a2-l04','a2-l04/1','Le passé composé à la mairie','a2-l04/2','Associer des notes au présent à un compte rendu daté et corriger le choix de l’auxiliaire.'],
  ['sejourA2','sejourA2/1','Le passé composé des démarches de séjour','sejourA2/2','Garder les participes reçu, fait et envoyé pour les démarches du titre de séjour.'],
  ['banqueA2','banqueA2/1','Nier une action bancaire','banqueA2/2','Donner un fait qui justifie la réponse négative et travailler les six personnes du verbe avoir.'],
  ['forfaitA2','forfaitA2/1','Les étapes du contrat de téléphone','forfaitA2/2','Faire raconter une seconde étape au passé composé, avec un mot de liaison.'],
  ['loyersA2','loyersA2/1','Comparer deux mesures de logement','loyersA2/2','Relier chaque mesure au logement avant de comparer la surface, le loyer ou le calme.'],
  ['a2-l18','a2-l18/1','Comparer deux durées','a2-l18/2','Associer les minutes aux trajets et expliquer l’inversion entre temps et rapidité.'],
  ...['salsaA2','a2-l07'].map(unit=>[unit,unit+'/1','Ajouter y devant un verbe',unit+'/2','Récrire le groupe verbal en plaçant y au présent, à la forme négative, avant l’auxiliaire ou devant l’infinitif.']),
  ...['orientationA2','a2-l20'].map(unit=>[unit,unit+'/1','Ajouter en devant un verbe',unit+'/2','Reprendre le nom, placer en et restituer la quantité, y compris au singulier.']),
  ['a1-l20','a1-l20/1','Inviter à un spectacle','a1-l20/2','Lire une affiche. Désigner avec le bon démonstratif un spectacle, un instrument ou des invitations.'],
  ['musees','musees/1','Organiser une visite au musée','musees/2','Présenter une œuvre ou un objet au cours de la visite. Distinguer le genre, le nombre et le son initial.'],
  ['artistes','artistes/1','Rencontrer les artistes','artistes/2','Utiliser l’indice du métier ou de la scène pour présenter un artiste, une artiste ou un ensemble de personnes.'],
  ['chambre','chambre/1','Décrire la chambre','chambre/2','Lire un plan vu de face. Retrouver la position relative de deux éléments du mobilier.'],
  ['paysages','paysages/1','Explorer les paysages suisses','paysages/2','Écrire du, de la, de l’ ou des après près ou au bord pour situer les étapes de la promenade.'],
  ['a1-l18','a1-l18/1','Réserver une chambre','a1-l18/2','À la réception, demander où est un objet et où sont plusieurs affaires. Garder le lieu de la réponse.'],
  ['pension','pension/1','Choisir une formule de séjour','pension/2','Repérer un lieu ou un moment dans la réponse de l’hôtel, du camping ou du refuge. Poser la question correspondante.'],
  ['voiture','voiture/1','Partager un trajet en voiture','voiture/2','Répondre au message d’un conducteur en accordant quel ou quelle avec le nom singulier de la question.'],
  ['autocar','autocar/1','Partir en car','autocar/2','Demander des précisions sur le programme de la sortie en car. Distinguer quels et quelles devant le nom pluriel.'],
  ['a1-l16','a1-l16/1','Lire un horaire de train','a1-l16/2','Accorder quel avec le nom de la question, avant ou après le verbe. Vérifier que la réplique du guichet répond au voyageur.'],
  ['billets','billets/1','Acheter un titre de transport','billets/2','Distinguer les quatre formes de quel dans les questions sur les tarifs, les options et les services de l’automate.'],
  ['a1-l15','a1-l15/1','Prendre le bon bus','a1-l15/2','Accorder aller avec un voyageur, un groupe, une ligne ou un véhicule pour annoncer la destination.'],
  ['lieuxVille','lieuxVille/1','Les lieux en ville','lieuxVille/2','Associer la démarche et le lieu illustré. Distinguer au, à la, à l’ et aux après aller.'],
  ['blessures','blessures/1','Les blessures','blessures/2','Raconter une chute au passé composé selon la personne ou le groupe, y compris vous au singulier et au pluriel.'],
  ['garde','garde/1','Trouver la pharmacie de garde','garde/2','Demander ou donner un itinéraire de nuit avec devoir, à partir de repères dans la rue et sur les affiches.'],
  ['a1-l14','a1-l14/1','Les documents de la pharmacie','a1-l14/2','Passer d’une consigne de caisse à une affiche ou à une demande personnelle, en gardant le verbe d’action à l’infinitif.'],
  ['medicaments','medicaments/1','Les médicaments','medicaments/2','Accorder quel dans les questions du comptoir en comparant la carte illustrée et le nombre de produits mentionnés.'],
  ['soins','soins/1','Les produits de soin et d’hygiène','soins/2','Comparer la liste et la quantité disponible pour distinguer ce qui reste et ce qui manque.'],
  ['a1-l13','a1-l13/1','Dire où on a mal','a1-l13/2','Choisir la forme après avoir mal en respectant le côté et le repère temporel du patient.'],
  ['symptomes','symptomes/1','Les symptômes','symptomes/2','Comparer les formes des verbes être et avoir à toutes les personnes, pour des sensations et des états observables.'],
  ['consultation','consultation/1','Déplacer un rendez-vous médical','consultation/2','Reconstituer l’appel à partir de la réponse du cabinet, y compris les demandes de report ou de confirmation.'],
  ['monCorps','monCorps/1','Les parties du corps','monCorps/2','Choisir l’article et la marque du nombre à partir du geste indiqué. Distinguer les noms déjà terminés par s ou x.'],
  ['descriptionLieu','descriptionLieu/1','La description du lieu','descriptionLieu/2','Choisir le présentatif ou situer avec un pronom selon la question. Garder la position illustrée par le canari.'],
  ['a1-l03','a1-l03/1','Les invitations','a1-l03/2','Répondre non à la question avec le même verbe. Justifier le refus ou la rectification et respecter la place de la négation.'],
  ['buffet','buffet/1','Le buffet','buffet/2','Se répartir les tâches du buffet et accorder apporter et partager avec un groupe de plusieurs personnes.'],
  ['rituels','rituels/1','Les habitudes du matin et du soir','rituels/2','Retrouver le pronom et la terminaison du verbe avec les gestes illustrés du lever au coucher.'],
  ['a1-l08','a1-l08/1','La toilette et les vêtements','a1-l08/2','Distinguer la consonne de la voyelle ou du h muet et corriger les espaces autour de l’apostrophe.'],
  ['quotidien','quotidien/1','Les activités du quotidien','quotidien/2','Choisir entre toujours, souvent, parfois et ne… jamais à partir de la fréquence de chaque activité.'],
  ['tempsJournee','tempsJournee/1','Les moments de la journée','tempsJournee/2','Trouver la place de l’action dans un programme, en acceptant puis ou ensuite pour la deuxième action.'],
  ['troisRepas','troisRepas/1','Les trois repas','troisRepas/2','Associer les noms romands des repas aux horaires et accorder se mettre à table ou se retrouver avec le sujet.'],
  ['materiel','materiel/1','Le matériel et les consignes','materiel/2','S’appuyer sur l’objet de la classe et la réponse orale pour interroger sur une chose, un outil, une personne, un lieu ou un nombre.'],
  ['devoirs','devoirs/1','Les devoirs et les examens','devoirs/2','Distinguer la date limite et la durée, demander un nombre de pages ou la manière de réviser.'],
  ['a1-l07','a1-l07/1','Les horaires des cours','a1-l07/2','Distinguer moment, heure précise, jour et durée dans les notes de l’agenda.'],
  ['campus','campus/1','Les lieux de l’école','campus/2','Demander une salle, un étage, le lieu ou le chemin selon la réponse du personnel.'],
  ['inscription','inscription/1','L’inscription et la carte d’étudiant','inscription/2','Retrouver le mot interrogatif à partir de la réponse du guichet, y compris pour le tarif et la personne.'],
  ['a1-l09','a1-l09/1','Les collègues','a1-l09/2','Décrire une ou plusieurs personnes du service par un geste puis accorder être et la qualité.'],
  ['qualites','qualites/1','Les qualités des voisins','qualites/2','Tutoyer un voisin ou une voisine et adapter le conseil à la vie dans l’immeuble.'],
  ['outilsBureau','outilsBureau/1','Les outils du bureau','outilsBureau/2','Choisir le groupe placé après besoin selon l’objet, le genre et le nombre.'],
  ['entreprise','entreprise/1','Dans l’entreprise','entreprise/2','Annoncer la prochaine tâche du service ou de l’équipe au futur proche.'],
  ['logements','logements/1','Les logements','logements/2','Présenter les quinze types de logements par des phrases illustrées au singulier et au pluriel.'],
  ['a1-l04','a1-l04/1','Les pièces du logement','a1-l04/2','Reprendre le lieu ou la pièce visité avec un article défini et marquer l’élision.'],
  ['adresse','adresse/1','Les adresses','adresse/2','Distinguer les indications du facteur et les repères du quartier des descriptions de pièces.'],
  ['a1-l05','a1-l05/1','Les appareils de la maison','a1-l05/2','Résoudre un problème sur un appareil avec pouvoir et un infinitif sans reprendre les interventions des artisans.'],
  ['reparateurs','reparateurs/1','Les réparateurs','reparateurs/2','Conjuguer venir avec le nom du professionnel, un groupe de spécialistes ou un pronom.'],
  ['pannes','pannes/1','Les pannes et les problèmes domestiques','pannes/2','Associer la panne à une réaction concrète et former le verbe prendre avec le sujet du message.'],
  ['a1-l06','a1-l06/1','Donner une consigne dans l’immeuble','a1-l06/2','Choisir la forme qui convient sur une affiche destinée à tous les habitants.'],
  ['vieClasse','vieClasse/1','Règles de la classe','vieClasse/2','Adapter la consigne individuelle à une situation de classe qui implique plusieurs élèves.'],
  ['itineraire','itineraire/1','Indiquer un chemin à pied','itineraire/2','Guider un ami ou plusieurs visiteurs en utilisant les repères de la ville et le verbe à l’impératif.'],
  ['animaux','animaux/1','Adapter une consigne au destinataire','animaux/2','Donner une consigne pour un animal précis à un seul ami ou à un groupe et vérifier les formes accentuées.'],
  ['voisinage','voisinage/1','Passer de la consigne à l’interdiction','voisinage/2','Conserver la situation de l’immeuble et adapter la négation ainsi que les articles dans le règlement.'],
  ['a1-l19','a1-l19/1','Le partitif avec les sports de la conjugaison de faire','a1-l19/2','Recomposer les noms des activités du programme sportif sans reprendre les phrases de la fiche courte sur faire.'],
  ['a1-l17','a1-l17/1','Le pays du projet de voyage','a1-l17/2','Repérer le pays d’arrivée d’un vol ou d’une escale et adapter sa préposition.'],
  ['bagages','bagages/1','Les objets rapportés de voyage','bagages/2','Préciser le pays de provenance d’un bagage au comptoir, au tapis ou lors du transport.'],
  ['formalites','formalites/1','La destination et les objets du voyage','formalites/2','Donner le sens du trajet avec le vocabulaire des documents. Écarter les projets et consignes communs aux vols.'],
  ['soignants','soignants/1','Chez et à avec les lieux de soins','soignants/2','Distinguer 25 rendez-vous auprès de professionnels et 25 lieux d’accueil, sans déduire un diagnostic.'],
  ['centres','centres/1','Se rendre dans un centre','centres/2','Travailler le repérage depuis les admissions jusqu’aux sorties et aux transports. Supprimer les énoncés communs avec les soignants.'],
  ['a1-l12','a1-l12/1','Le goût de la pâtisserie','a1-l12/2','Travailler au, à la et aux dans les commandes de pain et de sandwichs, selon le nom de la garniture.'],
  ['viennoiseries','viennoiseries/1','Le pronom en et la quantité','viennoiseries/2','Faire confirmer le nombre de viennoiseries dans le carnet de commandes. Traiter aussi un, une et les dizaines.'],
  ['patisseries','patisseries/1','Le verbe préférer avec les produits de la boulangerie','patisseries/2','Exprimer le choix du dessert à partir du goût ou de la contrainte du client. Distinguer les accents selon la personne.'],
  ['marche','marche/1','Les quantités dans la liste de courses','marche/2','Recomposer les achats avec les fruits et les légumes du marché. Garder les autres ingrédients dans les recettes.'],
  ['recette','recette/1','Une mesure de la liste de courses','recette/2','Suivre une recette et préciser l’ingrédient après la quantité. Préserver la mesure et faire l’élision.'],
  ['nationalites','etreA1/1','La fiche courte de présentation avec être','etreA1/2','Conjuguer être en présentant des personnes, leurs origines et leur lieu de vie.'],
  ['metiers','avoirA1/1','La fiche courte de présentation avec avoir','avoirA1/2','Associer une profession à un outil, un lieu de travail ou une activité. Accorder avoir avec le sujet.'],
  ['a1-l11','partitifsA1/1','La fiche courte des produits du marché','partitifsA1/2','Commander un repas ou parler des ingrédients du menu sans indiquer la quantité.'],
  ['a1-l19','faireA1/1','La fiche courte de conjugaison de faire','faireA1/2','Conjuguer faire au présent dans des activités sportives, de l’échauffement à la sortie du club.'],
  ['a1-l12','a1-l12-1/1','La fiche courte de boulangerie empruntait la banque du marché','quantitesPain/2','Garder les tirages enregistrés, créer une série de quantités pour les pains, les sandwichs et les pâtisseries.'],
  ['a1-l11','a1-l11/1','De ou d’ après une négation','a1-l11/2','Remplacer les listes de courses par des commandes précises. Transformer le groupe verbal et le partitif pour refuser un produit.'],
  ['boissons','boissons/1','Passer de avec à sans','boissons/2','Rétablir les deux directions de la transformation. Distinguer ce que le client souhaite ajouter et ce qu’il retire de sa boisson.'],
  ['a1-l10','a1-l10/1','Une demande avec je voudrais ou nous voudrions','a1-l10/2','Préciser qui parle et distinguer la demande d’un article de la permission de faire une action. Employer vouloir et pouvoir.'],
  ['tenue','tenue/1','Décrire le vêtement porté','tenue/2','Accorder porter avec des personnes ou un groupe puis accorder la couleur au vêtement. Décrire les tenues dans les situations de la vie courante.'],
  ['accessoires','accessoires/1','Montrer un article au magasin','accessoires/2','Identifier les accessoires oubliés, les personnes qui les trouvent et les indices utiles au guichet. Distinguer ce, cet, cette et ces.'],
  ['couleurs','couleurs/1','Compléter la couleur du vêtement','couleurs/2','Associer la commande et la couleur à accorder. Les six teintes du lexique sont repérées sans dépendre de la couleur d’impression.'],
  ['cadeaux','cadeaux/1','Annoncer le prix des vêtements','cadeaux/2','La série partageait les mêmes contextes que celle des matières. Demander un prix ou répondre dans une boutique de cadeaux en distinguant un ou plusieurs objets.'],
  ['matieres','matieres/1','Employer est en ou sont en','matieres/2','Remplacer la liste commune aux cadeaux par la lecture de compositions. Faire accorder être et restituer la matière sans article.'],
  ['meteo','meteo/1','Choisir entre fait et y a','meteo/2','Présenter un bulletin à partir d’indices de pluie, neige, température et ciel. Utiliser il fait, il y a, il pleut, il neige et le ciel est couvert.'],
  ['portrait','portrait/1','Compléter une suite de descriptions avec a puis est','portrait/2','Décrire des personnes à la gare, en famille, sur un dessin ou au travail. Choisir entre être et avoir et faire les accords après un changement de sujet.'],
  ['dateInvitation','dateInvitation/1','Distinguer le jour du mois ou de l’année','dateInvitation/2','Travailler la semaine et les jours. Employer le pour une date précise ou une habitude. Les mois ont leur propre série.'],
  ['heureInvitation','heureInvitation/1','Choisir heure ou heures','heureInvitation/2','Lire les aiguilles et annoncer un rendez-vous avec à. Utiliser les quarts, la demie, midi et minuit.'],
  ['monVisage','monVisage/1','Mettre œil au pluriel','monVisage/2','La réponse était « les yeux » dans 47 cas sur 50. Reprendre les parties du visage avec le, la, l’ ou les.'],
  ['saisons','saisons/1','Compléter avec au ou en','saisons/2','Retrouver la saison d’une activité en Suisse à partir du mois, de la saison précédente ou de la saison suivante.'],
  ['etatCivil','etatCivil/1','Accorder le statut à la troisième personne du singulier','etatCivil/2','Changer de point de vue et de nombre. Réunir le verbe et le statut indiqué dans la réponse.'],
  ['mois','mois/1','Ajouter en devant le mois','mois/2','La série donnait toujours la réponse « en ». La date, le mois seul et les changements de mois doivent être distingués.'],
  ['lieuxCulturels','lieuxCulturels/1','Employer cet devant une voyelle','lieuxCulturels/2','La série donnait toujours « Cet ». Répartir les quatre démonstratifs dans les lieux du sous-thème.'],
  ['caractere','caractere/1','Le caractère avec être et avoir','caractere/2','Les situations de la révision 1 sont conservées uniquement pour les anciennes fiches.'],
]){
  const path=rows.find(row=>row[2]===unit).slice(0,4)
  rows.push([...path,'Ancien accès',id,label,'Archive','','',...note('archive/'+id,label,why,'','Archive','Remplacer',next)])
}
// Les fiches courtes des verbes restent lisibles via leur identifiant même
// quand le dossier présente désormais les exercices spécifiques d’être/avoir.
for(const bank of shortSeries)if(!usedCases.has(bank.cases[0].id)) {
  const type=fleTypes.find(t=>t.page==='text' && lessonSituations('fle-'+t.sheet.id)?.unit===bank.unit)
  assert.ok(type,bank.unit)
  const path=rows.find(row=>row[1]===type.topic && row[2]===unitFor(type)).slice(0,4)
  rows.push([...path,type.sheet.titre,type.id,type.label,'Série courte','','',...situation(bank,'Choisir → écrire',
    'Série propre à la fiche courte. Contrôler aussi les leçons de conjugaison du dossier.')])
}
// Les formes de l’identité puisent dans la banque « identite » mais ne
// conservent qu’une occurrence de chaque réponse, avec d’autres phrases.
const associated=rows.find(r=>r[2]==='identite' && r[5]==='grammaire-4')
const identityBank=situationBanks.get('identite')
const {identityForms}=get('fle/grammaire/identite-pratique')
const retained=identityBank.cases.filter(c=>identityForms.includes(c.marked))
assert.ok(retained.length)
rows.push([...associated.slice(0,7),'Source associée',...associated.slice(8,10),...situation(identityBank,'Associer les formes',
  'Sur les '+identityBank.cases.length+' entrées de la source, '+retained.length+' phrases apparaissent dans la liste spécialisée après regroupement par forme. Ne pas additionner les deux séries.')])
// Les séries par notion remplacent les séries transversales dans le menu.
// Vérifier séparément les cinq anciennes banques qui restent lisibles.
for(const unit of ['nationalites','metiers','a1-l02','parente','etatCivil']){
  const bank=situationBanks.get(unit)
  if(usedCases.has(bank.cases[0].id)) continue
  const path=rows.find(r=>r[2]===unit).slice(0,4)
  const next=rows.find(r=>r[2]===unit && /^(accord|determinants|famille|notions|parcours)\//.test(r[10]))
  assert.ok(next,unit)
  rows.push([...path,'Ancienne banque',unit+'/'+bank.revision,bank.rule,'Archive','','',...situation(bank,'Fiche enregistrée',
    'Les nouveaux exercices se choisissent par notion. L’ancienne banque reste lisible dans les dossiers enregistrés.',
    'Conserver',next[5])])
}
assert.equal(usedCases.size,8050+250)
const visible=rows.filter(r=>!['Archive','Ressource','Série courte','Source associée'].includes(r[7]))
assert.equal(new Set(visible.map(r=>[r[1],r[2],r[5]].join('/'))).size,visible.length)
assert.equal(new Set(visible.filter(r=>r[10].startsWith('contextes/')).map(r=>r[10])).size,88)
assert.equal(new Set(rows.filter(r=>r[10].startsWith('contextes/')).map(r=>r[10])).size,191)
assert.ok(rows.every(r=>r.length===17 && r.every(v=>v!=null) && r[15]),'Une décision est incomplète.')
const table=[['Niveau','Leçon','Unité','Sous-thème','Notion du menu','Accès','Titre','Sélecteur','Théories associées','Extrait du lexique actif','Référence commune','Objectif ou règle','Cas de la source','Étape ou consigne','Décision éditoriale','Motif de relecture','Renvoi'],...rows]
const cell=value=>'"'+String(value).replaceAll('"','""').replace(/[\r\n]+/g,' ')+'"'
// Aucune banque remplacée ne doit disparaître de la liste des anciennes versions.
for (const [unit,bank] of situationBanks) if (bank.revision>1) {
  for(let revision=1;revision<bank.revision;revision++){
    assert.ok(rows.some(r=>r[7]==='Archive' && r[5]===unit+'/'+revision), 'Référence de l’ancienne banque absente · '+unit+'/'+revision)
  }
}
const csv='\ufeff'+table.map(row=>row.map(cell).join(';')).join('\n')+'\n'
const target=root+'/docs/grammaire/refonte-a1-b1/Acces-grammaire.csv'
if(process.argv.includes('--check'))assert.ok(fs.readFileSync(target,'utf8').replaceAll('\r\n','\n')===csv.replaceAll('\r\n','\n'),'Regénérer Acces-grammaire.csv.')
else fs.writeFileSync(target,csv)
console.log(visible.length,'accès dont',visible.filter(r=>r[10].startsWith('module/')).length,'compléments santé ou école,',
  rows.filter(r=>r[7]==='Ressource').length,'ressources,',rows.filter(r=>r[7]==='Archive').length,'archives,',usedCases.size,'cas sources recensés avant filtrage, dont '+retained.length+' phrases Identité reprises.')
