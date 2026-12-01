// Web Audio API Procedural Synthesizer for Portfolio Ambient Audio & SFX
class AudioManager {
  constructor() {
    this.ctx = null;
    this.ambientOsc1 = null;
    this.ambientOsc2 = null;
    this.ambientLfo = null;
    this.ambientGain = null;
    this.masterGain = null;
    this.isMuted = localStorage.getItem("audio_muted") === "true";
    this.volume = parseFloat(localStorage.getItem("audio_volume") || "0.4");
    this.isPlaying = false;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();

      // Master Gain Node
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.initialized = true;
    } catch (e) {
      console.error("Web Audio API not supported in this browser:", e);
    }
  }

  resumeContext() {
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  startAmbient() {
    this.init();
    this.resumeContext();
    if (!this.initialized || this.isPlaying) return;

    // Ambient Pad Gain Node
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.ambientGain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + 3); // Slow fade-in

    // Low pass filter to keep it deep and warm
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(150, this.ctx.currentTime);
    filter.Q.setValueAtTime(3, this.ctx.currentTime);

    // Warm oscillator 1 (deep triangle wave)
    this.ambientOsc1 = this.ctx.createOscillator();
    this.ambientOsc1.type = "triangle";
    this.ambientOsc1.frequency.setValueAtTime(110, this.ctx.currentTime); // Note A2

    // Warm oscillator 2 (slightly detuned sawtooth/triangle mix)
    this.ambientOsc2 = this.ctx.createOscillator();
    this.ambientOsc2.type = "sine";
    this.ambientOsc2.frequency.setValueAtTime(110.5, this.ctx.currentTime); // Detuned

    // LFO to modulate the filter frequency for a breathing effect
    this.ambientLfo = this.ctx.createOscillator();
    this.ambientLfo.type = "sine";
    this.ambientLfo.frequency.setValueAtTime(0.08, this.ctx.currentTime); // 0.08 Hz (very slow)

    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(40, this.ctx.currentTime); // sweep filter between 110Hz and 190Hz

    // Connect LFO
    this.ambientLfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    // Connect oscillators to filter and gain
    this.ambientOsc1.connect(filter);
    this.ambientOsc2.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.masterGain);

    // Start nodes
    this.ambientOsc1.start();
    this.ambientOsc2.start();
    this.ambientLfo.start();

    this.isPlaying = true;
  }

  stopAmbient() {
    if (!this.isPlaying) return;
    const now = this.ctx ? this.ctx.currentTime : 0;

    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.cancelScheduledValues(now);
      this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, now);
      this.ambientGain.gain.linearRampToValueAtTime(0, now + 1.5); // Fade out over 1.5s

      const osc1 = this.ambientOsc1;
      const osc2 = this.ambientOsc2;
      const lfo = this.ambientLfo;

      setTimeout(() => {
        try {
          osc1.stop();
          osc2.stop();
          lfo.stop();
        } catch (e) {}
      }, 1600);
    }

    this.isPlaying = false;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    localStorage.setItem("audio_volume", this.volume.toString());
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 0.1);
    }
  }

  setMute(mute) {
    this.isMuted = mute;
    localStorage.setItem("audio_muted", this.isMuted.toString());
    if (this.masterGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : this.volume;
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.1);
    }
  }

  // SFX: Light futuristic UI hover tick
  playHover() {
    this.init();
    this.resumeContext();
    if (!this.initialized || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    // Quick frequency sweep upwards for a light hover chirp
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(2000, now + 0.05);

    gain.gain.setValueAtTime(0.015, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  // SFX: Interactive button click sound
  playClick() {
    this.init();
    this.resumeContext();
    if (!this.initialized || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    // Quick drop in pitch for a solid mechanical click feel
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.08);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.09);
  }
}

const audioManager = new AudioManager();
export default audioManager;
