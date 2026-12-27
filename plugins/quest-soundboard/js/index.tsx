import { useState } from 'react'
import { Text, TextInput, View, Pressable } from 'react-native'
import { Design } from '@revenge-mod/discord/design'
import { callNativeMethod } from '@revenge-mod/modules/native'

interface SoundSlot { id: string; name: string }
interface Settings { showPhoneLauncher: boolean; enableSoundboardUi: boolean; voiceModTunaEnabled: boolean; voiceEffectPreviewEnabled: boolean; soundSlots: SoundSlot[] }
const defaults: Settings = { showPhoneLauncher: true, enableSoundboardUi: true, voiceModTunaEnabled: false, voiceEffectPreviewEnabled: false, soundSlots: [] }
const styles = {
  section: { paddingHorizontal: 16, paddingVertical: 10 } as const,
  heading: { fontSize: 16, fontWeight: '700' as const, marginBottom: 8 },
  note: { fontSize: 13, opacity: 0.72, marginBottom: 10, lineHeight: 18 } as const,
  input: { borderWidth: 1, borderColor: '#777777', borderRadius: 8, padding: 10, marginBottom: 8, color: 'white' } as const,
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: '#77777744' },
  button: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8, backgroundColor: '#5865F2', alignItems: 'center' as const, marginBottom: 8 },
  buttonText: { color: 'white', fontWeight: '600' as const },
  remove: { color: '#ed6a70', padding: 8 },
}

export default plugin<{ jsonStorage: Settings }>({
  jsonStorage: { load: true, default: defaults },
  start({ logger }) { logger.log('QuestSoundboard 0.3.1 loaded. Native local preview tone is available; MP3 playback and mic routing are not implemented.') },
  stop() {
    try { callNativeMethod('dev.parker.quest-soundboard.stopPreviewTone', []) } catch {}
  },
  SettingsComponent({ api }) {
    const { TableRowGroup, TableSwitchRow } = Design
    const stored = api.jsonStorage.use()
    const settings = { ...defaults, ...stored, soundSlots: stored?.soundSlots ?? [] }
    const [newSoundName, setNewSoundName] = useState('')
    const update = (patch: Partial<Settings>) => api.jsonStorage.set({ ...settings, ...patch })
    const addSoundSlot = () => {
      const name = newSoundName.trim()
      if (!name || settings.soundSlots.length >= 24) return
      update({ soundSlots: [...settings.soundSlots, { id: String(Date.now()), name }] })
      setNewSoundName('')
    }
    const removeSoundSlot = (id: string) => update({ soundSlots: settings.soundSlots.filter(sound => sound.id !== id) })
    const playPreviewTone = () => {
      try { callNativeMethod('dev.parker.quest-soundboard.previewTone', []) }
      catch (error) { console.warn('[QuestSoundboard] Native preview tone unavailable', error) }
    }
    return (
      <>
        <TableRowGroup title="QuestSoundboard">
          <TableSwitchRow label="Show floating launcher (not implemented)" value={settings.showPhoneLauncher} onValueChange={(value: boolean) => update({ showPhoneLauncher: value })} />
          <TableSwitchRow label="Enable soundboard interface" value={settings.enableSoundboardUi} onValueChange={(value: boolean) => update({ enableSoundboardUi: value })} />
        </TableRowGroup>
        <View style={styles.section}>
          <Text style={styles.heading}>Sound slots ({settings.soundSlots.length}/24)</Text>
          <Text style={styles.note}>Save and organize up to 24 named sound entries. These are labels only; they do not contain or play MP3 files yet.</Text>
          <TextInput value={newSoundName} onChangeText={setNewSoundName} placeholder="Name a sound (e.g. airhorn)" placeholderTextColor="#999999" style={styles.input} maxLength={40} onSubmitEditing={addSoundSlot} returnKeyType="done" />
          <Pressable accessibilityRole="button" onPress={addSoundSlot} disabled={!newSoundName.trim() || settings.soundSlots.length >= 24} style={[styles.button, (!newSoundName.trim() || settings.soundSlots.length >= 24) && { opacity: 0.45 }]}><Text style={styles.buttonText}>Add sound slot</Text></Pressable>
          {settings.soundSlots.map(sound => <View key={sound.id} style={styles.row}><Text>{sound.name}</Text><Pressable accessibilityRole="button" onPress={() => removeSoundSlot(sound.id)}><Text style={styles.remove}>Remove</Text></Pressable></View>)}
          {settings.soundSlots.length === 0 && <Text style={[styles.note, { marginTop: 12 }]}>No sound slots yet.</Text>}
        </View>
        <TableRowGroup title="Voice Mod Tuna">
          <TableSwitchRow label="Enable Voice Mod Tuna (settings only)" value={settings.voiceModTunaEnabled} onValueChange={(value: boolean) => update({ voiceModTunaEnabled: value })} />
          <TableSwitchRow label="Enable voice effect preview (not implemented)" value={settings.voiceEffectPreviewEnabled} onValueChange={(value: boolean) => update({ voiceEffectPreviewEnabled: value })} />
        </TableRowGroup>
        <View style={styles.section}>
          <Text style={styles.note}>Local speaker test only: this plays a short Android beep through the Quest audio output. It does not change your voice or send audio to Discord.</Text>
          <Pressable accessibilityRole="button" onPress={playPreviewTone} style={styles.button}><Text style={styles.buttonText}>Play local test tone</Text></Pressable>
        </View>
      </>
    )
  },
})

declare module '@revenge-mod/modules/native' {
  export interface NativeMethods {
    'dev.parker.quest-soundboard.previewTone': [args: [], returnValue: null]
    'dev.parker.quest-soundboard.stopPreviewTone': [args: [], returnValue: null]
  }
}