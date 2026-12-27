# QuestSoundboard

QuestSoundboard is an experimental Revenge plugin source project for Discord on Meta Quest.

## Current source status

Version: 0.2.0

This project currently contains a settings UI prototype with:
- QuestSoundboard settings group.
- Placeholder launcher and soundboard toggles.
- A separate **Voice Mod Tuner** settings group.

## Not implemented / not verified

This is **not a finished soundboard and not an installable plugin ZIP**. The following still require implementation and device testing:
- Floating iPhone-style launcher that appears only while in a Discord voice channel.
- Importing, listing, storing, playing, and stopping user MP3 files.
- Mixing soundboard audio into Discord's outgoing microphone stream.
- Actual voice-effect DSP and live voice transformation.
- Native Android audio capture/injection or microphone routing on Quest 3S.

A JavaScript-only Revenge plugin cannot create a system virtual microphone by itself. A native Android audio path and a supported way to feed Discord's microphone are required; Quest 3S compatibility is not established. The Voice Mod Tuner in this source is currently a settings UI only.

## Correct Revenge build workflow

The official Revenge plugin template is a monorepo with root Gradle/CLI configuration. Add this plugin folder to a full copy of that template, then build it with the template's packaging task. For a folder named `quest-soundboard`, the task is `./gradlew packageQuestSoundboard`. The resulting ZIP is written to `build/dist/`.

Official docs:
- [Plugin template and packaging](https://revenge.palmdevs.me/docs/plugin-development/getting-started/the-plugin-template/)
- [Testing and Install from file](https://revenge.palmdevs.me/docs/plugin-development/getting-started/testing-your-plugin/)
- [Publishing](https://revenge.palmdevs.me/docs/plugin-development/getting-started/publishing-your-plugin/)

A raw GitHub source URL is not a Revenge plugin repository URL. To install a built ZIP, use Revenge's Plugins repository settings and choose **Install from file**.

## Privacy

Repository visibility is managed in GitHub repository Settings > General > Danger Zone. Do not publish secrets, tokens, or private personal information.
