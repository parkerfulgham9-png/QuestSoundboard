# QuestSoundboard

An experimental JavaScript-only Revenge plugin for Discord on Meta Quest.

## Version 0.3.0

Implemented:
- Persistent QuestSoundboard settings.
- A sound-slot manager that lets you add, name, save, and remove up to 24 sound entries.
- A separate Voice Mod Tuna settings group.
- Updated build-and-publish workflow using the official Revenge plugin template.

Not implemented or device-verified:
- Importing MP3 files through Android's document picker.
- Decoding or playing imported MP3 audio.
- Floating iPhone-style launcher or Discord voice-channel detection.
- Mixing soundboard audio into Discord's outgoing microphone stream.
- Live voice modulation / DSP.
- Native Android audio capture, playback, or microphone routing.

The saved sound slots in 0.3.0 are names only. They are not playable sounds. The Voice Mod Tuna switches are settings only. A JavaScript-only plugin cannot create a virtual microphone or inject audio into Discord's mic stream without a supported native audio path. The native implementation and Quest 3S compatibility remain unverified.

## Build and publishing

GitHub Actions builds the plugin with the official Revenge plugin template and publishes a static repository catalog (index.json) plus a packaged ZIP in pool/.

Repository catalog:
https://parkerfulgham9-png.github.io/QuestSoundboard/index.json

Use the ZIP with Revenge's Install from file feature, or add the repository catalog URL in Revenge's plugin repository settings.

Official docs:
- https://revenge.palmdevs.me/docs/plugin-development/getting-started/the-plugin-template/
- https://revenge.palmdevs.me/docs/plugin-development/getting-started/testing-your-plugin/
- https://revenge.palmdevs.me/docs/plugin-development/getting-started/publishing-your-plugin/