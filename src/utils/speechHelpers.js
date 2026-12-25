import * as Speech from "expo-speech"
import { Audio } from "expo-av"
import { OFFLINE_NARRATION } from "./offlineNarration"
import { createNarratorController } from "./narratorController"

export const narrator = createNarratorController({ speech: Speech, audio: Audio, sources: OFFLINE_NARRATION })

export function speakNarratorTest(activeNarratorVoice, useOffline) {
  void narrator.play({
    id: "test",
    text: "Teste de narração em português do Brasil.",
    voice: activeNarratorVoice,
    offline: useOffline || !activeNarratorVoice,
    onError: (error) => console.warn("Falha ao testar voz:", error),
  })
}
