# QuestSoundboard

QuestSoundboard is an experimental Revenge plugin source project for Discord on Meta Quest.

## Current source status

Version: 0.2.0

The source currently contains:
- QuestSoundboard settings group.
- Placeholder launcher and soundboard toggles.
- A separate **Voice Mod Tuner** settings group.

The plugin source files are located at:
- `plugins/quest-soundboard/manifest.json`
- `plugins/quest-soundboard/js/index.tsx`

## Not implemented / not verified

This is **not a finished soundboard and not an installable plugin ZIP**. These features still need implementation and device testing:
- Floating iPhone-style launcher that appears only while in a Discord voice channel.
- Importing, listing, storing, playing, and stopping user MP3 files.
- Mixing soundboard audio into Discord's outgoing microphone stream.
- Actual voice-effect DSP and live voice transformation.
- Native Android audio capture/injection or microphone routing on Quest 3S.

A JavaScript-only Revenge plugin cannot create a system virtual microphone by itself. A native Android audio path and a supported way to feed Discord's microphone are required; Quest 3S compatibility has not been established. **Voice Mod Tuner is currently a settings UI only**, not a working voice changer.

## Build and install

This repository contains source files, not an installable plugin ZIP. Add the plugin folder to a full copy of the official Revenge plugin template and follow that template's current build/package instructions. Do not assume a task name or artifact path without checking the template version.

Official documentation:
- [Plugin template](https://revenge.palmdevs.me/docs/plugin-development/getting-started/the-plugin-template/)
- [Testing and Install from file](https://revenge.palmdevs.me/docs/plugin-development/getting-started/testing-your-plugin/)
- [Publishing](https://revenge.palmdevs.me/docs/plugin-development/getting-started/publishing-your-plugin/)

A raw GitHub source-repository URL is not itself a Revenge plugin repository URL. Use Revenge's **Install from file** option only with a ZIP produced by the official packaging toolchain.

## Repository visibility

Change visibility in GitHub: **Settings → General → Danger Zone → Change repository visibility**. Check that no private information or secrets are committed before making the repository public.
