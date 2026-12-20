import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'

// Ne pas importer le SDK dans le client Vite. Une seule requête en lecture seule.
const apiKey = process.env.ELEVENLABS_API_KEY?.trim()
if (!apiKey) {
  console.error('Ajoutez ELEVENLABS_API_KEY aux secrets de l’environnement cloud pour vérifier la connexion.')
  process.exitCode = 1
} else {
  const client = new ElevenLabsClient({ apiKey })
  try {
    const models = await client.models.list({ timeoutInSeconds: 15, maxRetries: 0 })
    const speech = models.filter(m => m.canDoTextToSpeech)
    console.log('Connexion à ElevenLabs établie. Modèles de synthèse vocale accessibles :', speech.length)
    for (const m of speech) console.log(m.modelId, m.name ?? '')
    if (!speech.length) process.exitCode = 1
  } catch (error) {
    // Le contenu de la réponse et les en-têtes peuvent être confidentiels.
    const status = error.statusCode
    if (status === 401 || status === 403) {
      console.error('Accès refusé (HTTP ' + status + '). Vérifiez la clé et le droit de lecture des modèles.')
    } else {
      console.error('Impossible de lister les modèles ElevenLabs' + (status ? ' (HTTP ' + status + ').' :
        '. Vérifiez la connexion et l’autorisation HTTPS pour api.elevenlabs.io.'))
    }
    process.exitCode = 1
  }
}
