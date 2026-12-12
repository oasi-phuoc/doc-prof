import catalog from '../../../docs/grammaire/implementation/ecoutes-a1-scenes.json'
import type { TcfCoComplet } from '@/tcf/types'

type ListeningScene = { audio: string; transcription: string; image: string; label: string }
type SceneSupport = Pick<TcfCoComplet['support'], 'image' | 'images' | 'image_description' | 'images_descriptions'>

const scenesByAudio = new Map((catalog.sources as ListeningScene[]).map(scene => [scene.audio, scene]))

/** Une modification de la transcription invalide l’association relue. */
export function listeningScene(audio: string, transcription: string): ListeningScene | undefined {
  const scene = scenesByAudio.get(audio)
  return scene?.transcription === transcription ? scene : undefined
}

export function listeningSceneSupport(audios: readonly string[], transcriptions: readonly string[], fallback?: string): SceneSupport {
  const scenes = audios.map((audio, index) => listeningScene(audio, transcriptions[index] ?? ''))
  if (!scenes.some(Boolean)) return fallback ? { image: fallback } : {}
  if (scenes.length === 1) return { image: scenes[0]!.image, image_description: scenes[0]!.label }
  return {
    images: scenes.map(scene => scene?.image ?? ''),
    images_descriptions: scenes.map(scene => scene?.label ?? ''),
  }
}
