(() => {
  // Twilight walk, 16 bars in G major. Melody entries are [beat, note, strength].
  // Chord notes run from bass to treble. Beat offsets are relative to each bar.
  const score = {
    bpm: 68,
    beatsPerBar: 4,
    volume: 0.22, // Master gain, 0–1.
    fadeIn: 0.85,
    fadeOut: 0.32,
    accompaniment: [[0, 0.49], [0.85, 0.34], [1.65, 0.29], [2.8, 0.24]],
    bars: [
      { chord: ['G2', 'D3', 'B3', 'F#4'], melody: [[0.75, 'B4', 0.68], [2.25, 'D5', 0.62], [3.25, 'A4', 0.49]] },
      { chord: ['F#2', 'A3', 'D4', 'A4'], melody: [[1, 'F#4', 0.58]] },
      { chord: ['E2', 'B2', 'G3', 'D4'], melody: [[0.5, 'G4', 0.60], [2, 'B4', 0.65]] },
      { chord: ['C3', 'G3', 'B3', 'E4'], melody: [[0.75, 'E5', 0.59], [2.5, 'D5', 0.43]] },

      { chord: ['B2', 'G3', 'D4', 'G4'], melody: [[1, 'B4', 0.63], [2.75, 'A4', 0.43]] },
      { chord: ['A2', 'E3', 'G3', 'C4'], melody: [[0.5, 'G4', 0.61], [2.25, 'E4', 0.48]] },
      { chord: ['D3', 'A3', 'C4', 'G4'], melody: [[1, 'A4', 0.53], [2.75, 'G4', 0.42]] },
      { chord: ['D3', 'A3', 'C4', 'F#4'], melody: [[0.75, 'F#4', 0.48]] },

      { chord: ['G2', 'D3', 'B3', 'A4'], melody: [[0.75, 'B4', 0.67], [2.25, 'D5', 0.64], [3.25, 'E5', 0.50]] },
      { chord: ['B2', 'F#3', 'A3', 'D4'], melody: [[1.25, 'F#5', 0.59], [2.75, 'D5', 0.45]] },
      { chord: ['C3', 'G3', 'B3', 'E4'], melody: [[0.75, 'E5', 0.56], [2.25, 'B4', 0.52]] },
      { chord: ['A2', 'E3', 'G3', 'C4'], melody: [[1, 'A4', 0.57]] },

      { chord: ['E2', 'B2', 'G3', 'D4'], melody: [[0.5, 'G4', 0.60], [2, 'B4', 0.56], [3.25, 'D5', 0.48]] },
      { chord: ['C3', 'G3', 'B3', 'E4'], melody: [[1, 'E5', 0.56], [2.75, 'B4', 0.45]] },
      { chord: ['A2', 'E3', 'G3', 'D4'], melody: [[0.75, 'A4', 0.56], [2.25, 'G4', 0.49]] },
      { chord: ['D3', 'A3', 'C4', 'F#4'], melody: [[1, 'F#4', 0.47]] },
    ],
  };

  // Higher partials fade first, leaving a soft, plucked tail.
  const partials = [
    { ratio: 1, level: 1, decay: 1 },
    { ratio: 2, level: 0.27, decay: 0.61 },
    { ratio: 3.003, level: 0.10, decay: 0.40 },
    { ratio: 4.008, level: 0.04, decay: 0.24 },
  ];
  const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const button = document.querySelector('#music-toggle');
  const status = document.querySelector('#music-status');
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  const OfflineEngine = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  let context;
  let output;
  let loopPromise;
  let suspendTimer;
  let enabled = false;
  let requestId = 0;

  function pluck(offline, destination, note, time, strength, decay, pan) {
    const [, pitch, sharp, octave] = /^([A-G])(#?)(\d)$/.exec(note);
    const midi = 12 * (Number(octave) + 1) + semitones[pitch] + Number(sharp === '#');
    const pitchHz = 440 * 2 ** ((midi - 69) / 12);
    const position = offline.createStereoPanner();
    position.pan.value = pan;
    position.connect(destination);

    for (const partial of partials) {
      const oscillator = offline.createOscillator();
      oscillator.frequency.value = pitchHz * partial.ratio;
      const envelope = offline.createGain();
      const end = time + decay * partial.decay;
      envelope.gain.setValueAtTime(0, time);
      envelope.gain.linearRampToValueAtTime(0.24 * strength * partial.level, time + 0.024);
      envelope.gain.exponentialRampToValueAtTime(0.00003, end);
      envelope.gain.linearRampToValueAtTime(0, end + 0.035);
      oscillator.connect(envelope).connect(position);
      oscillator.start(time);
      oscillator.stop(end + 0.035);
    }
  }

  async function renderLoop() {
    const sampleRate = 32000;
    const secondsPerBeat = 60 / score.bpm;
    const loopFrames = Math.round(score.bars.length * score.beatsPerBar * secondsPerBeat * sampleRate);
    const tailFrames = sampleRate * 3;
    const offline = new OfflineEngine(2, loopFrames + tailFrames, sampleRate);
    const mix = offline.createGain();
    mix.connect(offline.destination);

    const reflection = offline.createDelay();
    reflection.delayTime.value = 0.115;
    const room = offline.createGain();
    room.gain.value = 0.13;
    mix.connect(reflection).connect(room).connect(offline.destination);

    for (const [measure, bar] of score.bars.entries()) {
      const startBeat = measure * score.beatsPerBar;
      for (const [index, [beat, strength]] of score.accompaniment.entries()) {
        pluck(offline, mix, bar.chord[index], (startBeat + beat) * secondsPerBeat, strength, index === 0 ? 3.1 : 2.25, -0.18 + index * 0.09);
      }
      for (const [beat, note, strength] of bar.melody) {
        pluck(offline, mix, note, (startBeat + beat) * secondsPerBeat, strength, 2.5, 0.18);
      }
    }

    const rendered = await offline.startRendering();
    const buffer = context.createBuffer(2, loopFrames, sampleRate);
    for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
      const samples = rendered.getChannelData(channel);
      const loop = buffer.getChannelData(channel);
      loop.set(samples.subarray(0, loopFrames));
      // Let the last chord ring into the opening bar when the buffer loops.
      for (let frame = 0; frame < Math.min(tailFrames, loopFrames); frame += 1) {
        loop[frame] += samples[loopFrames + frame];
      }
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(output);
    source.start();
  }

  function updateButton() {
    button.textContent = enabled ? '음악 끄기' : '음악 켜기';
    button.toggleAttribute('data-playing', enabled);
  }

  function fadeTo(volume, duration) {
    const gain = output.gain;
    gain.cancelScheduledValues(context.currentTime);
    gain.setTargetAtTime(volume, context.currentTime, duration / 5);
  }

  async function toggleMusic() {
    const request = ++requestId;
    enabled = !enabled;
    updateButton();
    status.textContent = '';
    clearTimeout(suspendTimer);

    if (!enabled) {
      fadeTo(0, score.fadeOut);
      suspendTimer = setTimeout(() => {
        if (!enabled) context.suspend().catch(() => {});
      }, score.fadeOut * 1000);
      return;
    }

    try {
      if (!context) {
        context = new AudioEngine();
        output = context.createGain();
        output.gain.value = 0;
        output.connect(context.destination);
      }
      // Start or resume from the button gesture, before waiting for synthesis.
      const resumed = context.resume();
      loopPromise ??= renderLoop().catch(error => {
        loopPromise = undefined;
        throw error;
      });
      await Promise.all([resumed, loopPromise]);
      if (request === requestId) fadeTo(score.volume, score.fadeIn);
    } catch {
      if (request !== requestId) return;
      enabled = false;
      updateButton();
      status.textContent = '음악을 재생할 수 없어요.';
      context?.suspend().catch(() => {});
    }
  }

  if (AudioEngine && OfflineEngine) {
    button.addEventListener('click', toggleMusic);
  } else {
    button.disabled = true;
    button.title = '이 브라우저에서는 음악을 재생할 수 없어요.';
  }
})();
