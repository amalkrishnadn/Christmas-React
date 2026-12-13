// Web Audio API synthesizer for Winter Wonderland SFX and Jingle Bells melody.
// Muted by default to respect browser autoplay policies and user comfort.

const NOTE_FREQS = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  C6: 1046.5,
}

// Classic Jingle Bells chorus + verse motif: [note, beats]
const JINGLE_BELLS_SEQUENCE = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
]

class SoundEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.muted = true
    this.musicPlaying = false
    this.musicTimer = null
    this.stepIndex = 0
    this.listeners = new Set()
  }

  subscribe(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  notify() {
    const snapshot = this.getState()
    this.listeners.forEach((fn) => fn(snapshot))
  }

  getState() {
    return {
      muted: this.muted,
      musicPlaying: this.musicPlaying,
    }
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    if (!this.ctx) {
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.muted ? 0 : 0.35
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended' && !this.muted) {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  setMuted(nextMuted) {
    this.muted = Boolean(nextMuted)
    if (!this.muted) {
      this.ensureContext()
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.35, now, 0.03)
    }
    if (this.muted) {
      this.stopMusic()
    }
    this.notify()
  }

  toggleMute() {
    const nextMuted = !this.muted
    this.setMuted(nextMuted)
    if (!nextMuted) {
      this.playChime()
    }
    return nextMuted
  }

  toggleMusic() {
    if (this.muted) {
      this.setMuted(false)
    }
    if (this.musicPlaying) {
      this.stopMusic()
    } else {
      this.startMusic()
    }
  }

  playTone(freq, duration = 0.2, { type = 'sine', volume = 0.22, delay = 0, attack = 0.01 } = {}) {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx || !this.masterGain) return

    const start = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, start)

    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.linearRampToValueAtTime(volume, start + attack)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)

    osc.connect(gain)
    gain.connect(this.masterGain)

    osc.start(start)
    osc.stop(start + duration + 0.02)
  }

  playBellNote(freq, duration = 0.38, volume = 0.16, delay = 0) {
    this.playTone(freq, duration, { type: 'triangle', volume, delay, attack: 0.008 })
    this.playTone(freq * 2, duration * 0.55, { type: 'sine', volume: volume * 0.28, delay, attack: 0.006 })
  }

  playClick() {
    this.playTone(NOTE_FREQS.G5, 0.09, { type: 'sine', volume: 0.14 })
  }

  playPop() {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx || !this.masterGain) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(420, now)
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.08)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.2, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12)
    osc.connect(gain)
    gain.connect(this.masterGain)
    osc.start(now)
    osc.stop(now + 0.14)
  }

  playChime() {
    ;[NOTE_FREQS.C5, NOTE_FREQS.E5, NOTE_FREQS.G5, NOTE_FREQS.C6].forEach((freq, idx) => {
      this.playBellNote(freq, 0.35, 0.14, idx * 0.065)
    })
  }

  playDoorFlip() {
    this.playBellNote(NOTE_FREQS.E5, 0.25, 0.15, 0)
    this.playBellNote(NOTE_FREQS.A5, 0.35, 0.16, 0.08)
  }

  playGiftShake(step = 1) {
    const base = 520 + step * 90
    this.playBellNote(base, 0.14, 0.15, 0)
    this.playBellNote(base * 1.25, 0.14, 0.12, 0.05)
  }

  playGiftBurst() {
    const notes = [NOTE_FREQS.C5, NOTE_FREQS.E5, NOTE_FREQS.G5, NOTE_FREQS.C6, NOTE_FREQS.E5, NOTE_FREQS.G5]
    notes.forEach((freq, idx) => {
      this.playBellNote(freq, 0.45, 0.16, idx * 0.06)
    })
  }

  playCatchGood() {
    this.playBellNote(NOTE_FREQS.E5, 0.18, 0.16, 0)
    this.playBellNote(NOTE_FREQS.G5, 0.22, 0.16, 0.05)
  }

  playCatchStar() {
    ;[NOTE_FREQS.G5, NOTE_FREQS.A5, NOTE_FREQS.C6].forEach((f, i) => {
      this.playBellNote(f, 0.24, 0.17, i * 0.045)
    })
  }

  playCatchCoal() {
    this.playTone(170, 0.18, { type: 'sawtooth', volume: 0.14 })
    this.playTone(125, 0.22, { type: 'triangle', volume: 0.16, delay: 0.06 })
  }

  playGameOver() {
    ;[NOTE_FREQS.G4, NOTE_FREQS.E4, NOTE_FREQS.C4].forEach((f, i) => {
      this.playBellNote(f, 0.36, 0.16, i * 0.12)
    })
  }

  startMusic() {
    if (this.muted || this.musicPlaying) return
    this.ensureContext()
    this.musicPlaying = true
    this.stepIndex = 0
    this.notify()
    this.scheduleNextBeat()
  }

  scheduleNextBeat() {
    if (!this.musicPlaying || this.muted) return
    if (typeof document !== 'undefined' && document.hidden) {
      this.musicTimer = window.setTimeout(() => this.scheduleNextBeat(), 400)
      return
    }

    const [noteName, beats] = JINGLE_BELLS_SEQUENCE[this.stepIndex]
    const beatMs = 290
    const durationSec = (beats * beatMs) / 1000
    const freq = NOTE_FREQS[noteName]

    if (freq) {
      this.playBellNote(freq, Math.min(durationSec * 1.1, 0.65), 0.12, 0)
      // Gentle bass pulse on downbeats
      if (this.stepIndex % 2 === 0) {
        this.playTone(freq / 4, Math.min(durationSec * 0.9, 0.45), {
          type: 'sine',
          volume: 0.07,
        })
      }
    }

    this.stepIndex = (this.stepIndex + 1) % JINGLE_BELLS_SEQUENCE.length
    this.musicTimer = window.setTimeout(() => this.scheduleNextBeat(), beats * beatMs)
  }

  stopMusic() {
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer)
      this.musicTimer = null
    }
    if (this.musicPlaying) {
      this.musicPlaying = false
      this.notify()
    }
  }
}

export const soundEngine = new SoundEngine()
