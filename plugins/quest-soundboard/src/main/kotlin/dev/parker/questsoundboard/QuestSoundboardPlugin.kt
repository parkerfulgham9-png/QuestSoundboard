@file:JvmName("QuestSoundboardPlugin")

package dev.parker.questsoundboard

import android.media.AudioManager
import android.media.ToneGenerator
import io.github.revenge.plugins.plugin
import io.github.revenge.xposed.api.registerNativeMethod

private object PreviewTone {
    @Volatile private var generator: ToneGenerator? = null

    @Synchronized
    fun play() {
        stop()
        val tone = ToneGenerator(AudioManager.STREAM_MUSIC, 75)
        generator = tone
        tone.startTone(ToneGenerator.TONE_PROP_BEEP, 450)
        Thread {
            try { Thread.sleep(500) } catch (_: InterruptedException) { }
            synchronized(this) {
                if (generator === tone) {
                    tone.stopTone()
                    tone.release()
                    generator = null
                }
            }
        }.apply { isDaemon = true; start() }
    }

    @Synchronized
    fun stop() {
        generator?.let {
            it.stopTone()
            it.release()
        }
        generator = null
    }
}

@Suppress("UNUSED")
val questSoundboardPlugin = plugin {
    start {
        log.i("Loaded ${manifest.name} (${manifest.id})")
        registerNativeMethod("${manifest.id}.previewTone") {
            PreviewTone.play()
            null
        }
        registerNativeMethod("${manifest.id}.stopPreviewTone") {
            PreviewTone.stop()
            null
        }
    }
    stop {
        PreviewTone.stop()
        log.i("Unloaded ${manifest.name}")
    }
}