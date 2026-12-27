import { Design } from '@revenge-mod/discord/design'

interface Settings {
  showPhoneLauncher: boolean
  enableSoundboardUi: boolean
}

export default plugin<{ jsonStorage: Settings }>({
  jsonStorage: {
    load: true,
    default: {
      showPhoneLauncher: true,
      enableSoundboardUi: true,
    },
  },

  start({ logger }) {
    logger.log('QuestSoundboard interface prototype loaded')
  },

  SettingsComponent({ api }) {
    const { TableRowGroup, TableSwitchRow } = Design
    const settings = api.jsonStorage.use()

    return (
      <>
        <TableRowGroup title="QuestSoundboard">
          <TableSwitchRow
            label="Show iPhone-style launcher (prototype setting)"
            value={settings?.showPhoneLauncher ?? true}
            onValueChange={(showPhoneLauncher: boolean) =>
              api.jsonStorage.set({
                ...settings,
                showPhoneLauncher,
              })
            }
          />
          <TableSwitchRow
            label="Enable soundboard interface"
            value={settings?.enableSoundboardUi ?? true}
            onValueChange={(enableSoundboardUi: boolean) =>
              api.jsonStorage.set({
                ...settings,
                enableSoundboardUi,
              })
            }
          />
        </TableRowGroup>
      </>
    )
  },
})
