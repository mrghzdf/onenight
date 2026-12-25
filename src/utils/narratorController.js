// One narration session at a time. Ignore stale callbacks from previous steps.
export function createNarratorController({ speech, audio, sources, createSound = (source) => audio.Sound.createAsync(source, { shouldPlay: false }), startTimeout = 2500, finishTimeout = 30000 }) {
  let active = null
  let cleanup = Promise.resolve()
  const unload = async (sound) => {
    if (!sound) return
    try { await sound.unloadAsync() } catch {}
  }
  const stopSpeech = async () => {
    let deadline
    try {
      await Promise.race([
        Promise.resolve().then(() => speech.stop()),
        new Promise((resolve) => { deadline = setTimeout(resolve, 300) }),
      ])
    } catch {} finally { clearTimeout(deadline) }
  }
  const clearTimer = (session) => { if (session.timer) clearTimeout(session.timer) }
  const isCurrent = (session, mode) => active === session && (!mode || session.mode === mode)
  const stop = async () => {
    const previous = active
    active = null
    if (previous) clearTimer(previous)
    cleanup = Promise.all([cleanup, previous?.mode === "tts" ? stopSpeech() : Promise.resolve(), unload(previous?.sound)])
    await cleanup
  }
  const finish = (session, error) => {
    if (!isCurrent(session)) return
    active = null
    clearTimer(session)
    cleanup = Promise.all([cleanup, unload(session.sound)])
    if (error) session.onError?.(error)
    else session.onDone?.()
  }
  const play = async ({ id, text, voice, offline = false, onDone, onError }) => {
    const prior = active
    if (prior) clearTimer(prior)
    const session = { mode: "starting", timer: null, sound: null, onDone, onError }
    active = session
    cleanup = Promise.all([cleanup, prior?.mode === "tts" ? stopSpeech() : Promise.resolve(), unload(prior?.sound)])
    await cleanup
    if (!isCurrent(session)) return
    const offlinePlayback = async () => {
      if (!isCurrent(session) || session.mode === "offline") return
      const wasTts = session.mode === "tts"
      session.mode = "offline"
      clearTimer(session)
      if (wasTts) await stopSpeech()
      if (!isCurrent(session, "offline")) return
      const clipId = sources[id] != null ? id : id.startsWith("discussion-") ? "discussion" : id
      const source = sources[clipId]
      if (!source) { finish(session, new Error("Áudio offline ausente: " + id)); return }
      try {
        session.timer = setTimeout(() => finish(session, new Error("Tempo limite de áudio offline")), finishTimeout)
        const { sound } = await createSound(source, clipId)
        if (!isCurrent(session, "offline")) { await unload(sound); return }
        session.sound = sound
        sound.setOnPlaybackStatusUpdate((status) => {
          if (!isCurrent(session, "offline")) return
          if (!status.isLoaded && status.error) finish(session, new Error(status.error))
          if (status.isLoaded && status.didJustFinish) finish(session)
        })
        await sound.playAsync()
      } catch (error) { finish(session, error) }
    }
    if (offline || !voice) { void offlinePlayback(); return }
    session.mode = "tts"
    session.timer = setTimeout(() => { if (isCurrent(session, "tts")) void offlinePlayback() }, startTimeout)
    try {
      speech.speak(text, {
        language: "pt-BR", voice, pitch: 1, rate: 0.95,
        onStart: () => {
          if (!isCurrent(session, "tts")) return
          clearTimer(session)
          session.timer = setTimeout(() => {
            if (isCurrent(session, "tts")) { void stopSpeech(); finish(session, new Error("Tempo limite de TTS")) }
          }, finishTimeout)
        },
        onDone: () => { if (isCurrent(session, "tts")) finish(session) },
        onStopped: () => { if (isCurrent(session, "tts")) finish(session) },
        onError: () => { if (isCurrent(session, "tts")) void offlinePlayback() },
      })
    } catch { void offlinePlayback() }
  }
  return { play, stop }
}
