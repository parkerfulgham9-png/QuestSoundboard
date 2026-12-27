import { useState } from 'react'
import { Text, TextInput, View, Pressable } from 'react-native'
import { Design } from '@revenge-mod/discord/design'

interface SoundSlot { id: string; name: string }
interface Settings { showPhoneLauncher: boolean; enableSoundboardUi: boolean; voiceModTunaEnabled: boolean; voiceEffectPreviewEnabled: boolean; soundSlots: SoundSlot[] }
const defaults: Settings = { showPhoneLauncher: true, enableSoundboardUi: true, voiceModTunaEnabled: false, voiceEffectPreviewEnabled: false, soundSlots: [] }
const styles = {
  section: { paddingHorizontal: 16, paddingVertical: 10 } as const,
  heading: { fontSize: 16, fontWeight: '700' as const, marginBottom: 8 },
  note: { fontSize: 13, opacity: 0.72, marginBottom: 10, lineHeight: 18 } as const,
  input: { borderWidth: 1, borderColor: '#777777', borderRadius: 8, padding: 10, marginBottom: 8, color: 'white' } as const,
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: '#77777744' },
  button: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8, backgroundColor: '#5865F2', alignItems: 'center' as const },
  buttonText: { color: 'white', fontWeight: '600' as const },
  remove: { color: '#ed6a70', padding: 8 },
}

export default plugin<{ jsonStorage: Settings }>({
  jsonStorage: { load: true, default: defaults },
  start({ logger }) { logger.log('QuestSoundboard 0.3.0 loaded. Sound-slot manager is available; audio playback and mic routing are not implemented.') },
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
    return (
      <>
        <TableRowGroup title="QuestSoundboard">
          <TableSwitchRow label="Show floating launcher (not implemented)" value={settings.showPhoneLauncher} onValueChange={(value: boolean) => update({ showPhoneLauncher: value })} />
          <TableSwitchRow label="Enable soundboard interface" value={settings.enableSoundboardUi} onValueChange={(value: boolean) => update({ enableSoundboardUi: value })} />
        </TableRowGroup>
        <View style={styles.section}>
          <Text style={styles.heading}>Sound slots ({settings.soundSlots.length}/24)</Text>
          <Text style={styles.note}>Create and save named sound slots here. MP3 file picking, audio playback, and sending audio into Discord voice are not available yet; these entries are labels only.</Text>
          <TextInput value={newSoundName} onChangeText={setNewSoundName} placeholder="Name a sound (e.g. airhorn)" placeholderTextColor="#999999" style={styles.input} maxLength={40} onSubmitEditing={addSoundSlot} returnKeyType="done" />
          <Pressable accessibilityRole="button" onPress={addSoundSlot} disabled={!newSoundName.trim() || settings.soundSlots.length >= 24} style={[styles.button, (!newSoundName.trim() || settings.soundSlots.length >= 24) && { opacity: 0.45 }]}><Text style={styles.buttonText}>Add sound slot</Text></Pressable>
          {settings.soundSlots.map(sound => <View key={sound.id} style={styles.row}><Text>{sound.name}</Text><Pressable accessibilityRole="button" onPress={() => removeSoundSlot(sound.id)}><Text style={styles.remove}>Remove</Text></Pressable></View>)}
          {settings.soundSlots.length === 0 && <Text style={[styles.note, { marginTop: 12 }]}>No sound slots yet.</Text>}
        </View>
        <TableRowGroup title="Voice Mod Tuna">
          <TableSwitchRow label="Enable Voice Mod Tuna (settings only)" value={settings.voiceModTunaEnabled} onValueChange={(value: boolean) => update({ voiceModTunaEnabled: value })} />
          <TableSwitchRow label="Enable voice effect preview (not implemented)" value={settings.voiceEffectPreviewEnabled} onValueChange={(value: boolean) => update({ voiceEffectPreviewEnabled: value })} />
        </TableRowGroup>
        <View style={styles.section}><Text style={styles.note}>Voice Mod Tuna is currently a settings section only. Live voice effects require a native audio-processing and microphone-routing implementation that has not been built or tested on Quest 3S.</Text></View>
      </>
    )
  },
})