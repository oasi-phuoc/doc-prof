import words from '../a2/words.json'

const colors:Record<string,string> = {
  blanc:'#fff',blanche:'#fff',gris:'#818692',grise:'#818692',noir:'#1f2023',noire:'#1f2023',
  rouge:'#db3439',bleu:'#1355cb',bleue:'#1355cb',jaune:'#f7d13e',vert:'#258348',verte:'#258348',
  orange:'#ef8827',rose:'#ef8fbe',violet:'#7839ab',violette:'#7839ab',brun:'#874c24',brune:'#874c24',
}

function svg(drawing:string) {
  return 'data:image/svg+xml,'+encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 72" fill="#24385b">'+drawing+'</svg>')
}

// Repères graphiques des QCM. Les valeurs chiffrées ont leur propre support
// pour pouvoir comparer des heures, des durées, des prix ou des quantités.
export function visual(answer:string):string|undefined {
  const color = colors[answer] ?? colors[answer.replace(/s$/,'')]
  if (color) return svg('<circle cx="60" cy="36" r="29" stroke="#37485b" stroke-width="2" fill="'+color+'"/>')
  const label = (y:number) => '<text x="60" y="'+y+'" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="'+
    (answer.length>8?17:20)+'">'+answer+'</text>'
  if (/^\d+([,.]\d+)? CHF$/.test(answer)) return svg(
    '<path d="M1 36 16 12H117V60H16Z" fill="#ffebaf" stroke="#87550d" stroke-width="2"/><circle cx="11" cy="36" r="3"/>'+label(43))
  if (/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|\d+ (jour|semaine|mois|an|nuit)s?)$/.test(answer))
    return svg('<rect x="5" y="9" width="110" height="58" rx="7" fill="white" stroke="#354b67" stroke-width="2"/>'+
      '<path fill="#b93843" d="M6 11H114V25H6Z"/><path stroke="#354b67" stroke-width="6" d="M23 3V18M97 3V18"/>'+label(52))
  const time = /^(\d+) h(?: (\d+))?$/.exec(answer)
  if (time) {
    const minutes = Number(time[2] ?? 0)
    return svg('<g transform="translate(60 36)" stroke="#24385b" stroke-width="2"><circle r="34" fill="white"/>'+
      Array.from({length:12},(_,i)=>'<path d="M0 -33v5" transform="rotate('+i*30+')"/>').join('')+
      '<path d="M0 2V-18" stroke-width="5" transform="rotate('+(Number(time[1])%12*30+minutes/2)+')"/>'+
      '<path d="M0 2V-26" stroke="#b32933" stroke-width="3" transform="rotate('+minutes*6+')"/></g>')
  }
  if (/^\d+ (cm|kg|litres?|km|m|watts?|places?|minutes?|%)$/.test(answer)) return svg(
    '<rect x="5" y="12" width="110" height="48" rx="5" fill="#def2f9" stroke="#287586" stroke-width="2"/>'+
    '<path d="M15 13v9m10 -9v6m10 -6v9m10 -9v6m10 -6v9m10 -9v6m10 -6v9m10 -9v6m10 -6v9m10 -9v6" stroke="#287586" stroke-width="2"/>'+label(48))
  if (/^[1-9]$/.test(answer)) {
    const n = Number(answer), cols = n<=4?n:Math.ceil(n/2)
    return svg(Array.from({length:n},(_,i)=>'<circle r="9" cx="'+(60+(i%cols-(cols-1)/2)*23)+
      '" cy="'+(n<=4?36:i<cols?23:49)+'"/>').join(''))
  }
  return words[answer as keyof typeof words]?.[0]
}
