# QuestSoundboard

Private Revenge plugin source project for Discord on Meta Quest.

## Source version: 0.2.0

The plugin is organized using the official Revenge template conventions:

- `plugins/dev.parker.quest-soundboard/manifest.json`
- `plugins/dev.parker.quest-soundboard/tsconfig.json`
- `plugins/dev.parker.quest-soundboard/js/index.tsx`

The settings UI includes a QuestSoundboard section and a separate **Voice Mod Tuner** settings section.

## Not implemented yet

This is not a finished soundboard or voice changer. These features still need implementation and testing:

- Floating iPhone-style launcher that appears only in a Discord voice channel.
- Importing and storing custom MP3 files.
- Sound playback and mixing into Discord's outgoing microphone.
- Actual voice effects/tuning DSP.
- Native Android virtual-microphone routing on Quest 3S.

A JavaScript plugin cannot by itself create an Android virtual microphone or guarantee that processed audio reaches Discord's mic stream. That would require a separately engineered native Android audio path, and Quest 3S compatibility has not been verified.

## Build and install

The source files in this repository are not an installable ZIP. The official Revenge plugin template/toolchain must bundle the TypeScript and package the manifest into a ZIP. Official instructions:

- Template layout and packaging: https://revenge.palmdevs.me/docs/plugin-development/getting-started/the-plugin-template/
- Testing and Install from file: https://revenge.palmdevs.me/docs/plugin-development/getting-started/testing-your-plugin/
- Publishing and repository index: https://revenge.palmdevs.me/docs/plugin-development/getting-started/publishing-your-plugin/

Revenge repositories serve an `index.json` plus packaged ZIP artifacts; a GitHub source-repository URL is not itself a plugin repository URL. To test a ZIP, use Settings > Revenge > Plugins > repository settings gear > Advanced > Install from file.

This GitHub repository is intentionally private. Do not make it public without the owner's explicit request.
