# QuestSoundboard

Experimental Revenge plugin for Discord on Meta Quest.

## Version 0.3.1

Implemented:
- Persistent QuestSoundboard settings.
- A sound-slot manager for up to 24 saved sound names.
- Separate Voice Mod Tuna settings.
- Native Android local speaker test tone using Android ToneGenerator.
- Build workflow packages the JavaScript bundle and native plugin JAR through the official Revenge template.

Not implemented or device-verified:
- MP3 file picker, importing, storage, decoding, and playback.
- Floating iPhone-style launcher and Discord voice-channel detection.
- Mixing audio into Discord's outgoing microphone stream.
- Live voice modulation / DSP.
- Native microphone capture/injection or virtual microphone.
- Quest 3S runtime compatibility testing.

The test tone is a short beep played locally through the Quest's Android audio output. It is not a soundboard clip, does not alter your voice, and is not sent to Discord. Saved sound slots are labels only. Voice Mod Tuna remains a settings section, not a working voice changer.

JavaScript-only plugins cannot create a system virtual microphone. Microphone mixing requires a separate, supported native audio-routing implementation and device-specific testing; this repository does not claim that capability.

## Build and install

GitHub Actions builds the plugin using the official Revenge plugin template and publishes a static repository catalog and ZIP package.

Repository catalog: https://parkerfulgham9-png.github.io/QuestSoundboard/index.json

Install the ZIP through Revenge's Install from file option in repository settings, or add the catalog URL in plugin repository settings.

Official documentation:
- https://revenge.palmdevs.me/docs/plugin-development/getting-started/the-plugin-template/
- https://revenge.palmdevs.me/docs/plugin-development/getting-started/testing-your-plugin/
- https://revenge.palmdevs.me/docs/plugin-development/getting-started/publishing-your-plugin/
- https://revenge.palmdevs.me/docs/plugin-development/api-reference/native/