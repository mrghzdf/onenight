import * as Speech from "expo-speech"
import { Audio } from "expo-av"
import { Alert, Platform } from "react-native"
import { createEmbeddedSound } from "./embeddedAudio"
import { OFFLINE_NARRATION } from "./offlineNarration"
import { createNarratorController } from "./narratorController"

export const narrator = createNarratorController({ speech: Speech, audio: Audio, sources: OFFLINE_NARRATION,
  createSound: (source, clipId) => createEmbeddedSound(Audio, Platform.OS, source, clipId),
})

export function speakNarratorTest(activeNarratorVoice, useOffline) {
  void narrator.play({
    id: "test",
    text: "Teste de narração em português do Brasil.",
    voice: activeNarratorVoice,
    offline: useOffline || !activeNarratorVoice,
    onError: (error) => {
      const detail = String(error?.message || error)
      console.warn("Falha ao testar voz:", error)
      Alert.alert("Não foi possível reproduzir a narração", detail.slice(0, 500))
    },
  })
}
