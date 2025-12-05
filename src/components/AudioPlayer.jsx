import { useState, useRef, useCallback, useEffect } from "react";
import "./AudioPlayer.css";

// Rich ambient music generator using Web Audio API
function createAmbientMusic(audioContext) {
  const masterGain = audioContext.createGain();
  masterGain.gain.value = 0;

  // Create a compressor for smoother sound
  const compressor = audioContext.createDynamicsCompressor();
  compressor.threshold.value = -24;
  compressor.knee.value = 30;
  compressor.ratio.value = 12;
  compressor.attack.value = 0.003;
  compressor.release.value = 0.25;
  compressor.connect(audioContext.destination);
  masterGain.connect(compressor);

  const allNodes = [];

  // Helper to create a rich pad voice with slight detuning
  function createPadVoice(baseFreq, gain, detuneAmount = 0) {
    const osc1 = audioContext.createOscillator();
    const osc2 = audioContext.createOscillator();
    const osc3 = audioContext.createOscillator();

    osc1.type = "sine";
    osc2.type = "triangle";
    osc3.type = "sine";

    osc1.frequency.value = baseFreq;
    osc2.frequency.value = baseFreq * 1.002; // Slight detune for richness
    osc3.frequency.value = baseFreq * 2.001; // Octave up with detune

    osc1.detune.value = detuneAmount;
    osc2.detune.value = -detuneAmount;

    const voiceGain = audioContext.createGain();
    voiceGain.gain.value = gain;

    // Low pass filter for warmth
    const filter = audioContext.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 800;
    filter.Q.value = 0.7;

    osc1.connect(filter);
    osc2.connect(filter);
    osc3.connect(voiceGain);
    voiceGain.gain.value = gain * 0.3; // Octave quieter

    filter.connect(masterGain);
    voiceGain.connect(masterGain);

    allNodes.push(osc1, osc2, osc3);

    return { osc1, osc2, osc3, filter };
  }

  // Create evolving pad chord (Am7 voicing - dark and cinematic)
  const padA = createPadVoice(55, 0.15); // A1
  const padE = createPadVoice(82.4, 0.12); // E2
  const padC = createPadVoice(130.8, 0.1); // C3
  const padG = createPadVoice(196, 0.08); // G3

  // Slow filter sweep LFO
  const filterLFO = audioContext.createOscillator();
  filterLFO.type = "sine";
  filterLFO.frequency.value = 0.03; // Very slow
  const filterLFOGain = audioContext.createGain();
  filterLFOGain.gain.value = 300;
  filterLFO.connect(filterLFOGain);
  filterLFOGain.connect(padA.filter.frequency);
  filterLFOGain.connect(padE.filter.frequency);
  allNodes.push(filterLFO);

  // Subtle pitch drift for organic feel
  const pitchLFO1 = audioContext.createOscillator();
  pitchLFO1.type = "sine";
  pitchLFO1.frequency.value = 0.07;
  const pitchLFOGain1 = audioContext.createGain();
  pitchLFOGain1.gain.value = 3;
  pitchLFO1.connect(pitchLFOGain1);
  pitchLFOGain1.connect(padA.osc1.detune);
  pitchLFOGain1.connect(padE.osc2.detune);
  allNodes.push(pitchLFO1);

  // Second slower pitch drift
  const pitchLFO2 = audioContext.createOscillator();
  pitchLFO2.type = "sine";
  pitchLFO2.frequency.value = 0.05;
  const pitchLFOGain2 = audioContext.createGain();
  pitchLFOGain2.gain.value = 2;
  pitchLFO2.connect(pitchLFOGain2);
  pitchLFOGain2.connect(padC.osc1.detune);
  pitchLFOGain2.connect(padG.osc1.detune);
  allNodes.push(pitchLFO2);

  // Ethereal high pad (subtle)
  const highPad = audioContext.createOscillator();
  highPad.type = "sine";
  highPad.frequency.value = 523.25; // C5
  const highPadGain = audioContext.createGain();
  highPadGain.gain.value = 0.02;
  const highPadFilter = audioContext.createBiquadFilter();
  highPadFilter.type = "lowpass";
  highPadFilter.frequency.value = 1200;
  highPad.connect(highPadFilter);
  highPadFilter.connect(highPadGain);
  highPadGain.connect(masterGain);
  allNodes.push(highPad);

  // High pad volume LFO (breathing effect)
  const highPadLFO = audioContext.createOscillator();
  highPadLFO.type = "sine";
  highPadLFO.frequency.value = 0.1;
  const highPadLFOGain = audioContext.createGain();
  highPadLFOGain.gain.value = 0.015;
  highPadLFO.connect(highPadLFOGain);
  highPadLFOGain.connect(highPadGain.gain);
  allNodes.push(highPadLFO);

  // Filtered noise layer (wind/texture)
  const noiseBuffer = audioContext.createBuffer(2, audioContext.sampleRate * 4, audioContext.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = noiseBuffer.getChannelData(channel);
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  const noise = audioContext.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  const noiseFilter = audioContext.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.value = 400;
  noiseFilter.Q.value = 0.5;

  const noiseGain = audioContext.createGain();
  noiseGain.gain.value = 0.04;

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(masterGain);
  allNodes.push(noise);

  // Noise filter sweep
  const noiseLFO = audioContext.createOscillator();
  noiseLFO.type = "sine";
  noiseLFO.frequency.value = 0.02;
  const noiseLFOGain = audioContext.createGain();
  noiseLFOGain.gain.value = 200;
  noiseLFO.connect(noiseLFOGain);
  noiseLFOGain.connect(noiseFilter.frequency);
  allNodes.push(noiseLFO);

  // Sub bass pulse (very subtle)
  const subBass = audioContext.createOscillator();
  subBass.type = "sine";
  subBass.frequency.value = 27.5; // A0 - very low
  const subGain = audioContext.createGain();
  subGain.gain.value = 0.1;
  const subFilter = audioContext.createBiquadFilter();
  subFilter.type = "lowpass";
  subFilter.frequency.value = 60;
  subBass.connect(subFilter);
  subFilter.connect(subGain);
  subGain.connect(masterGain);
  allNodes.push(subBass);

  // Sub bass subtle pulse
  const subLFO = audioContext.createOscillator();
  subLFO.type = "sine";
  subLFO.frequency.value = 0.08;
  const subLFOGain = audioContext.createGain();
  subLFOGain.gain.value = 0.05;
  subLFO.connect(subLFOGain);
  subLFOGain.connect(subGain.gain);
  allNodes.push(subLFO);

  return {
    masterGain,
    nodes: allNodes,
    start: () => {
      allNodes.forEach((node) => {
        try {
          node.start();
        } catch (e) {
          // Already started
        }
      });
    },
    stop: () => {
      allNodes.forEach((node) => {
        try {
          node.stop();
        } catch (e) {
          // Already stopped
        }
      });
    },
    setVolume: (value) => {
      masterGain.gain.setTargetAtTime(value, audioContext.currentTime, 0.3);
    },
  };
}

function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const audioContextRef = useRef(null);
  const ambientRef = useRef(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (ambientRef.current) {
        ambientRef.current.stop();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      // Fade out and stop
      if (ambientRef.current) {
        ambientRef.current.setVolume(0);
        setTimeout(() => {
          ambientRef.current?.stop();
          ambientRef.current = null;
        }, 500);
      }
      setIsPlaying(false);
    } else {
      // Start
      try {
        if (!audioContextRef.current || audioContextRef.current.state === "closed") {
          audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (audioContextRef.current.state === "suspended") {
          await audioContextRef.current.resume();
        }

        ambientRef.current = createAmbientMusic(audioContextRef.current);
        ambientRef.current.start();
        // Fade in
        setTimeout(() => {
          ambientRef.current?.setVolume(volume);
        }, 100);
        setIsPlaying(true);
      } catch (err) {
        console.error("Audio playback failed:", err);
      }
    }
  }, [isPlaying, volume]);

  const handleVolumeChange = useCallback((e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (ambientRef.current) {
      ambientRef.current.setVolume(newVolume);
    }
  }, []);

  return (
    <div className={`audio-player ${isPlaying ? "playing" : ""}`}>
      <button className={`audio-toggle ${isPlaying ? "active" : ""}`} onClick={togglePlay} title={isPlaying ? "Pause Ambient Music" : "Play Ambient Music"}>
        <span className="audio-icon">{isPlaying ? "🔊" : "🔇"}</span>
        <span className="audio-label">{isPlaying ? "Music On" : "Music Off"}</span>
      </button>

      {isPlaying && (
        <div className="volume-control">
          <input type="range" min="0" max="0.8" step="0.05" value={volume} onChange={handleVolumeChange} className="volume-slider" title={`Volume: ${Math.round((volume / 0.8) * 100)}%`} />
        </div>
      )}

      {isPlaying && (
        <div className="audio-visualizer">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      )}
    </div>
  );
}

export default AudioPlayer;
