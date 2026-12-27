import { Design } from '@revenge-mod/discord/design'

interface Settings {
  showPhoneLauncher: boolean
  enableSoundboardUi: boolean
  voiceModTunerEnabled: boolean
  voiceEffectPreviewEnabled: boolean
}

const defaults: Settings = {
  showPhoneLauncher: true,
  enableSoundboardUi: true,
  voiceModTunerEnabled: false,
  voiceEffectPreviewEnabled: false,
}

export default plugin<{ jsonStorage: Settings }>({
  jsonStorage: {
    load: true,
    default: defaults,
  },

  start({ logger }) {
    logger.log('QuestSoundboard 0.2.0 loaded. UI settings only; audio routing is not implemented.')
  },

  SettingsComponent({ api }) {
    const { TableRowGroup, TableSwitchRow } = Design
    const stored = api.jsonStorage.use()
    const settings = { ...defaults, ...stored }

    const update = (patch: Partial<Settings>) => {
      api.jsonStorage.set({ ...settings, ...patch })
    }

    return (
      <>
        <TableRowGroup title="QuestSoundboard">
          <TableSwitchRow
            label="Show floating launcher (not implemented yet)"
            value={settings.showPhoneLauncher}
            onValueChange={(value: boolean) => update({ showPhoneLauncher: value })}
          />
          <TableSwitchRow
            label="Enable soundboard UI (prototype setting)"
            value={settings.enableSoundboardUi}
            onValueChange={(value: boolean) => update({ enableSoundboardUi: value })}
          />
        </TableRowGroup>

        <TableRowGroup title="Voice Mod Tuner">
          <TableSwitchRow
            label="Enable Voice Mod Tuner (settings only)"
            value={settings.voiceModTunerEnabled}
            onValueChange={(value: boolean) => update({ voiceModTunerEnabled: value })}
          />
          <TableSwitchRow
            label="Enable voice effect preview (not implemented yet)"
            value={settings.voiceEffectPreviewEnabled}
            onValueChange={(value: boolean) => update({ voiceEffectPreviewEnabled: value })}
          />
        </TableRowGroup>
      </>
    )
  },
})
