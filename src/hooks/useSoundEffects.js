import { useCallback } from "react";

// Shared AudioContext across all components - this ensures user interaction
// from any component unlocks audio for all components
let sharedAudioContext = null;

function getSharedAudioContext() {
  if (!sharedAudioContext || sharedAudioContext.state === "closed") {
    sharedAudioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (sharedAudioContext.state === "suspended") {
    sharedAudioContext.resume();
  }
  return sharedAudioContext;
}

// Sound effect generator using Web Audio API
export function useSoundEffects() {
  const getAudioContext = useCallback(() => {
    return getSharedAudioContext();
  }, []);

  // Button click - crisp, satisfying click
  const playClick = useCallback(() => {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Click sound using short noise burst
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "square";
    osc.frequency.setValueAtTime(1800, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.05);

    filter.type = "bandpass";
    filter.frequency.value = 1200;
    filter.Q.value = 1;

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }, [getAudioContext]);

  // Reaching - ethereal whoosh sound
  const playReaching = useCallback(() => {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const duration = 0.8;

    // Filtered noise swoosh
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.exponentialRampToValueAtTime(2000, now + duration * 0.7);
    filter.frequency.exponentialRampToValueAtTime(500, now + duration);
    filter.Q.value = 2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.1);
    gain.gain.linearRampToValueAtTime(0.08, now + duration * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration);

    // Add subtle tone
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + duration);
    oscGain.gain.setValueAtTime(0, now);
    oscGain.gain.linearRampToValueAtTime(0.05, now + 0.2);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }, [getAudioContext]);

  // Swirling - building tension with rising tones
  const playSwirling = useCallback(() => {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const duration = 2.0;

    // Rising drone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = "sawtooth";
    osc2.type = "sawtooth";
    osc1.frequency.setValueAtTime(100, now);
    osc1.frequency.exponentialRampToValueAtTime(300, now + duration);
    osc2.frequency.setValueAtTime(100.5, now);
    osc2.frequency.exponentialRampToValueAtTime(301, now + duration);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.exponentialRampToValueAtTime(1500, now + duration);
    filter.Q.value = 2;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.3);
    gain.gain.linearRampToValueAtTime(0.12, now + duration * 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);

    // Tremolo effect
    const tremOsc = ctx.createOscillator();
    const tremGain = ctx.createGain();
    tremOsc.type = "sine";
    tremOsc.frequency.setValueAtTime(4, now);
    tremOsc.frequency.linearRampToValueAtTime(12, now + duration);
    tremGain.gain.value = 0.03;
    tremOsc.connect(tremGain);
    tremGain.connect(gain.gain);
    tremOsc.start(now);
    tremOsc.stop(now + duration);
  }, [getAudioContext]);

  // Revealing - dramatic reveal hit
  const playRevealing = useCallback(() => {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Impact hit
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.5);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.8);

    // Cymbal-like noise
    const bufferSize = ctx.sampleRate * 1.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "highpass";
    noiseFilter.frequency.value = 5000;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.15, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 1.5);

    // Dramatic chord hit
    [130.81, 164.81, 196].forEach((freq, i) => {
      const chordOsc = ctx.createOscillator();
      const chordGain = ctx.createGain();
      chordOsc.type = "triangle";
      chordOsc.frequency.value = freq;
      chordGain.gain.setValueAtTime(0.1, now);
      chordGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      chordOsc.connect(chordGain);
      chordGain.connect(ctx.destination);
      chordOsc.start(now + i * 0.02);
      chordOsc.stop(now + 1.2);
    });
  }, [getAudioContext]);

  // Revealed - triumphant announcement tone
  const playRevealed = useCallback(() => {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Triumphant rising arpeggio
    const notes = [261.63, 329.63, 392, 523.25]; // C4, E4, G4, C5
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.value = freq;

      filter.type = "lowpass";
      filter.frequency.value = 2000;

      const startTime = now + i * 0.08;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.12, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.8);
    });

    // Subtle shimmer
    const shimmer = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    shimmer.type = "sine";
    shimmer.frequency.value = 1046.5; // C6
    shimmerGain.gain.setValueAtTime(0, now + 0.3);
    shimmerGain.gain.linearRampToValueAtTime(0.04, now + 0.5);
    shimmerGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(ctx.destination);
    shimmer.start(now + 0.3);
    shimmer.stop(now + 1.5);
  }, [getAudioContext]);

  // Final complete - celebratory fanfare with crowd cheering
  const playComplete = useCallback(() => {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // ===== CROWD CHEERING EFFECT =====
    // Multiple layers of filtered noise to simulate crowd
    const cheerDuration = 4;

    // Create crowd cheer - main roar
    const cheerBuffer = ctx.createBuffer(2, ctx.sampleRate * cheerDuration, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const data = cheerBuffer.getChannelData(channel);
      for (let i = 0; i < data.length; i++) {
        // Add variation to make it more organic
        const envelope = Math.sin((i / data.length) * Math.PI); // Swell shape
        const variation = 0.7 + 0.3 * Math.sin(i / 1000); // Slow modulation
        data[i] = (Math.random() * 2 - 1) * envelope * variation;
      }
    }

    const cheer = ctx.createBufferSource();
    cheer.buffer = cheerBuffer;

    // Formant filter to make it sound more voice-like
    const formant1 = ctx.createBiquadFilter();
    formant1.type = "bandpass";
    formant1.frequency.value = 600; // First formant (like "ah")
    formant1.Q.value = 5;

    const formant2 = ctx.createBiquadFilter();
    formant2.type = "bandpass";
    formant2.frequency.value = 1200; // Second formant
    formant2.Q.value = 5;

    const formant3 = ctx.createBiquadFilter();
    formant3.type = "bandpass";
    formant3.frequency.value = 2400; // Higher harmonics
    formant3.Q.value = 3;

    const cheerGain = ctx.createGain();
    cheerGain.gain.setValueAtTime(0, now);
    cheerGain.gain.linearRampToValueAtTime(0.35, now + 0.3);
    cheerGain.gain.setValueAtTime(0.35, now + 1);
    cheerGain.gain.linearRampToValueAtTime(0.4, now + 1.5);
    cheerGain.gain.linearRampToValueAtTime(0.25, now + 3);
    cheerGain.gain.exponentialRampToValueAtTime(0.001, now + cheerDuration);

    // Mix formants
    const formantMix = ctx.createGain();
    formantMix.gain.value = 0.5;

    cheer.connect(formant1);
    cheer.connect(formant2);
    cheer.connect(formant3);
    formant1.connect(formantMix);
    formant2.connect(formantMix);
    formant3.connect(formantMix);
    formantMix.connect(cheerGain);
    cheerGain.connect(ctx.destination);

    cheer.start(now);
    cheer.stop(now + cheerDuration);

    // Add some "woo" sounds - pitch-shifted voices
    for (let i = 0; i < 5; i++) {
      const wooOsc = ctx.createOscillator();
      const wooGain = ctx.createGain();
      const wooFilter = ctx.createBiquadFilter();

      wooOsc.type = "sawtooth";
      const baseFreq = 300 + Math.random() * 200;
      const startTime = now + 0.2 + Math.random() * 0.5;

      wooOsc.frequency.setValueAtTime(baseFreq, startTime);
      wooOsc.frequency.linearRampToValueAtTime(baseFreq * 1.5, startTime + 0.15);
      wooOsc.frequency.linearRampToValueAtTime(baseFreq * 0.8, startTime + 0.4);

      wooFilter.type = "bandpass";
      wooFilter.frequency.value = 800;
      wooFilter.Q.value = 2;

      wooGain.gain.setValueAtTime(0, startTime);
      wooGain.gain.linearRampToValueAtTime(0.08, startTime + 0.05);
      wooGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5);

      wooOsc.connect(wooFilter);
      wooFilter.connect(wooGain);
      wooGain.connect(ctx.destination);

      wooOsc.start(startTime);
      wooOsc.stop(startTime + 0.6);
    }

    // ===== FANFARE =====
    // Triumphant brass-like fanfare
    const fanfareNotes = [
      { freq: 392, time: 0.1, dur: 0.2 }, // G4
      { freq: 523.25, time: 0.35, dur: 0.2 }, // C5
      { freq: 659.25, time: 0.6, dur: 0.2 }, // E5
      { freq: 783.99, time: 0.85, dur: 0.6 }, // G5 (held)
    ];

    fanfareNotes.forEach(({ freq, time, dur }) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc1.type = "sawtooth";
      osc2.type = "square";
      osc1.frequency.value = freq;
      osc2.frequency.value = freq * 1.002; // Slight detune

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(500, now + time);
      filter.frequency.linearRampToValueAtTime(3000, now + time + 0.05);
      filter.frequency.linearRampToValueAtTime(1500, now + time + dur);

      gain.gain.setValueAtTime(0, now + time);
      gain.gain.linearRampToValueAtTime(0.12, now + time + 0.03);
      gain.gain.setValueAtTime(0.1, now + time + dur * 0.8);
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur + 0.3);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now + time);
      osc2.start(now + time);
      osc1.stop(now + time + dur + 0.4);
      osc2.stop(now + time + dur + 0.4);
    });

    // Final triumphant chord
    const finalChord = [523.25, 659.25, 783.99, 1046.5]; // C major spread
    finalChord.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now + 1.5);
      gain.gain.linearRampToValueAtTime(0.08, now + 1.7);
      gain.gain.setValueAtTime(0.06, now + 3);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + 1.5);
      osc.stop(now + 4);
    });

    // Cymbal crash
    const crashBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const crashData = crashBuffer.getChannelData(0);
    for (let i = 0; i < crashData.length; i++) {
      crashData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.5));
    }
    const crash = ctx.createBufferSource();
    crash.buffer = crashBuffer;
    const crashFilter = ctx.createBiquadFilter();
    crashFilter.type = "highpass";
    crashFilter.frequency.value = 4000;
    const crashGain = ctx.createGain();
    crashGain.gain.setValueAtTime(0.2, now + 1.5);
    crashGain.gain.exponentialRampToValueAtTime(0.001, now + 3);
    crash.connect(crashFilter);
    crashFilter.connect(crashGain);
    crashGain.connect(ctx.destination);
    crash.start(now + 1.5);
    crash.stop(now + 3.5);
  }, [getAudioContext]);

  return {
    playClick,
    playReaching,
    playSwirling,
    playRevealing,
    playRevealed,
    playComplete,
  };
}
