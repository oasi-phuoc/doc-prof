import { formalActivityWording } from '@/lib/activity-wording'

// Les noms de lieux et les codes restent en romain, y compris sur les fiches enregistrées.
const actions = /(?<![\p{L}’])(voyez|se trouve|cochez|tracez|écrivez|parcourir|déplacez|avancez|reliez|placez|suivez|coloriez|comptez|partez|allez|prenez|indiquez|trouvez)(?!\p{L})/giu

export function MapPrompt({ text }: { text: string }) {
  return <span className="map-prompt">{formalActivityWording(text.replaceAll('**', '')).split(actions)
    .map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</span>
}
