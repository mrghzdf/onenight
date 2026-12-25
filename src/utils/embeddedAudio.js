// Android release assets are packaged in res/raw by Metro. Read those
// resources directly with MediaPlayer rather than copying them to the Expo
// asset cache (which can fail when expo-file-system is not bundled).
export async function createEmbeddedSound(audio, platform, source, clipId) {
  const playback = { shouldPlay: false, isMuted: false, volume: 1 }
  if (platform !== "android") {
    return audio.Sound.createAsync(source, playback)
  }
  const resourceName = "assets_narration_" + clipId.toLowerCase().replace(/[^a-z0-9_]/g, "")
  const uri = { uri: resourceName, overrideFileExtensionAndroid: "mp3" }
  const errors = []
  // Android's own decoder reads the installed resource without a network or
  // file-system/cache dependency. Keep ExoPlayer as a secondary native path.
  for (const androidImplementation of ["MediaPlayer", "SimpleExoPlayer"]) {
    try {
      return await audio.Sound.createAsync(uri, { ...playback, androidImplementation }, null, false)
    } catch (error) {
      errors.push(androidImplementation + ": " + String(error?.message || error))
    }
  }
  // Metro debug builds may not yet have a raw resource; retain the standard
  // asset-module path as the final fallback.
  try {
    return await audio.Sound.createAsync(source, playback)
  } catch (error) {
    errors.push("Asset: " + String(error?.message || error))
    throw new Error(errors.join(" | "))
  }
}
