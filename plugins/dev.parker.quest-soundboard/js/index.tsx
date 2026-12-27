import { Design } from '@revenge-mod/discord/design'

interface Settings {
  soundboardEnabled: boolean
  voiceModTunerEnabled: boolean
  showPhoneLauncher: boolean
}

export default plugin<{ jsonStorage: Settings }>({
  jsonStorage: {
    load: true,
    default: {
      soundboardEnabled: true,
      voiceModTunerEnabled: true,
      showPhoneLauncher: true,
    },
  },

  start({ logger }) {
    logger.log('QuestSoundboard 0.2.0 loaded')
    logger.log(
      'Prototype only: phone overlay, MP3 playback, voice effects processing, and microphone routing are not implemented.',
    )
  },

  SettingsComponent({ api }) {
    const { TableRowGroup, TableSwitchRow } = Design
    const settings = api.jsonStorage.use()

    return (
      <>
        <TableRowGroup title="QuestSoundboard">
          <TableSwitchRow
            label="Enable soundboard"
            value={settings?.soundboardEnabled ?? true}
            onValueChange={(soundboardEnabled: boolean) =>
              api.jsonStorage.set({
                ...settings,
                soundboardEnabled,
              })
            }
          />
          <TableSwitchRow
            label="Show iPhone-style launcher"
            value={settings?.showPhoneLauncher ?? true}
            onValueChange={(showPhoneLauncher: boolean) =>
              api.jsonStorage.set({
                ...settings,
                showPhoneLauncher,
              })
            }
          />
        </TableRowGroup>

        <TableRowGroup title="Voice Mod Tuner">
          <TableSwitchRow
            label="Enable Voice Mod Tuner panel"
            value={settings?.voiceModTunerEnabled ?? true}
            onValueChange={(voiceModTunerEnabled: boolean) =>
              api.jsonStorage.set({
                ...settings,
                voiceModTunerEnabled,
              })
            }
          />
        </TableRowGroup>
      </>
    )
  },
})
