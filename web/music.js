// The same little phrase at the pier, in a minor key apart, and at the wedding.
window.dateMusic = (() => {
  // MIDI pitches, bass first. Each row of melody lasts six eighth notes.
  const chords = {
    G:  [43, 55, 59, 62], Df: [42, 54, 57, 62], Em: [40, 55, 59, 62],
    Bm: [47, 54, 57, 62], C:  [48, 55, 59, 64], Gb: [47, 55, 59, 62],
    Am: [45, 55, 60, 64], D:  [38, 54, 57, 60], B:  [47, 54, 57, 63],
  };
  const date = [
    ['G',  71, 0, 74, 0, 69, 71], ['Df', 69, 0,  0, 0, 66, 69],
    ['Em', 71, 0, 76, 0, 74, 71], ['Bm', 69, 0,  0, 0,  0,  0],
    ['C',  67, 0, 72, 0, 71, 67], ['Gb', 74, 0, 71, 0, 67,  0],
    ['Am', 69, 0, 67, 0, 64, 67], ['D',  66, 0,  0, 0, 69,  0],
    ['G',  71, 0, 74, 0, 79, 78], ['Df', 74, 0,  0, 0, 69,  0],
    ['Em', 76, 0, 74, 0, 71, 74], ['Bm', 71, 0,  0, 0,  0,  0],
    ['C',  72, 0, 76, 0, 74, 72], ['Am', 71, 0, 69, 0, 67,  0],
    ['D',  66, 0, 69, 0, 74,  0], ['G',  67, 0,  0, 0,  0,  0],
  ];
  const longing = [
    ['Em', 71, 0, 74, 0, 67, 71], ['Bm', 69, 0,  0, 0,  0, 66],
    ['C',  67, 0, 71, 0, 72,  0], ['G',  71, 0,  0, 0,  0,  0],
    ['Am', 69, 0, 72, 0, 71, 69], ['Em', 67, 0, 64, 0, 67,  0],
    ['B',  66, 0, 63, 0, 59,  0], ['Em', 64, 0,  0, 0,  0,  0],
    ['C',  71, 0, 74, 0, 76,  0], ['G',  74, 0, 71, 0,  0,  0],
    ['Am', 72, 0, 71, 0, 69, 67], ['Em', 71, 0,  0, 0,  0,  0],
    ['C',  72, 0, 76, 0, 79,  0], ['Am', 76, 0, 72, 0, 69,  0],
    ['B',  71, 0, 69, 0, 66, 63], ['Em', 64, 0,  0, 0,  0,  0],
  ];
  const wedding = [...date,
    ['C',  79, 0, 76, 74, 72, 0], ['Gb', 74, 0,  0, 71, 67, 0],
    ['Am', 69, 0, 72, 74, 76, 0], ['D',  78, 0,  0,  0, 74, 0],
    ['G',  79, 0, 83, 81, 79, 0], ['C',  76, 0, 72,  0, 67, 0],
    ['D',  69, 0, 74,  0, 78, 0], ['G',  79, 0,  0,  0,  0, 0],
  ];
  const scores = { date: [date, 81], longing: [longing, 65], wedding: [wedding, 103] };
  const accents = {
    notes: [60,64,67,71,72], water: [79,83,86], light: [72,79,84],
    choice: [74, 79], ring: [67, 71, 74, 81, 83, 86], photo: [83, 86, 91],
  };

  let audio, strings, hammer, master, piano, timer, closeTimer;
  let mode = 'date';

  function startAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return false;
    if (!audio || audio.state === 'closed') {
      audio = new Context();
      const wave = values => audio.createPeriodicWave(new Float32Array(values.length), new Float32Array(values));
      strings = wave([0, 1, .34, .09, .05, .012]);
      hammer = wave([0, .42, .6, .68, .26, .35, .13, .09]);
    }
    clearTimeout(closeTimer);
    if (audio.state !== 'running') audio.resume().catch(() => {});
    master = audio.createGain();
    master.connect(audio.destination);
    return true;
  }

  // A short, brighter strike gives way to the slightly detuned sustained string.
  function note(output, pitch, at, length, volume) {
    const hz = 440 * 2 ** ((pitch - 69) / 12);
    function layer(wave, frequency, peak, decay) {
      const source = audio.createOscillator();
      const envelope = audio.createGain();
      source.setPeriodicWave(wave);
      source.frequency.value = frequency;
      envelope.gain.setValueAtTime(0, at);
      envelope.gain.linearRampToValueAtTime(peak, at + .009);
      envelope.gain.exponentialRampToValueAtTime(peak * .004, at + decay);
      envelope.gain.linearRampToValueAtTime(0, at + decay + .04);
      source.connect(envelope).connect(output);
      source.onended = () => { source.disconnect(); envelope.disconnect(); };
      source.start(at);
      source.stop(at + decay + .05);
    }
    layer(strings, hz, volume, length);
    layer(hammer, hz * 1.002, volume * .43, .25);
  }

  function playBar(row, index, at, beat) {
    const [key, ...melody] = row;
    const [bass, low, mid, high] = chords[key];
    const waltz = mode === 'wedding';
    const strength = mode === 'longing' ? .72 : 1;
    const play = (pitch, offset, duration, velocity) =>
      note(piano, pitch, at + beat * offset, duration * beat, velocity * strength);
    play(bass, 0, 3.9, .059);
    if (waltz) {
      // A lightly rolled chord on beats two and three.
      for (const b of [1, 2]) {
        [low, mid, high].forEach((pitch, n) => play(pitch, b + n * .027, 1.55, b === 1 ? .031 : .024));
      }
      if (index % 4 === 3) play(high + 12, 2.5, 2.6, .036);
    } else {
      play(low, .52, 2.8, .031);
      play(mid, 1, 2.4, .036);
      play(high, 1.52, 2.5, .034);
      if (mode === 'date' && index % 2 === 0) play(mid, 2.5, 1.8, .027);
    }
    melody.forEach((pitch, i) => {
      if (!pitch) return;
      const rest = melody.slice(i + 1).findIndex(Boolean);
      const duration = rest === -1 ? 3.3 - i / 2 : (rest + 1) / 2;
      const offset = i / 2 + (i % 2 ? .041 : .016);
      play(pitch, offset, duration + 1.45, [ .091, .055, .072, .064, .068, .054 ][i]);
      if (waltz && !i) play(pitch + 12, .033, 2.9, .024);
    });
  }

  function fade(bus) {
    bus.gain.setTargetAtTime(0, audio.currentTime, .055);
    setTimeout(() => bus.disconnect(), 540);
  }

  function begin() {
    const [score, tempo] = scores[mode];
    piano = audio.createGain();
    piano.connect(master);
    let bar = 0, next = audio.currentTime + .035;
    function schedule() {
      if (audio.currentTime + .35 < next) return;
      next = Math.max(audio.currentTime + .015, next);
      const beat = 60 / tempo * (bar % 8 === 7 ? 1.075 : 1);
      playBar(score[bar], bar, next, beat);
      next += 3 * beat;
      bar = (bar + 1) % score.length;
    }
    schedule();
    timer = setInterval(schedule, 120);
  }

  return {
    get enabled() { return Boolean(master); },
    toggle() {
      if (master) {
        clearInterval(timer);
        fade(master);
        master = piano = null;
        closeTimer = setTimeout(() => { if (!master) audio.close().catch(() => {}); }, 600);
        return false;
      }
      try {
        if (!startAudio()) return false;
        begin();
        return true;
      } catch {
        master = piano = null;
        if (audio) audio.close().catch(() => {});
        return false;
      }
    },
    scene(next) {
      if (mode === next || !Object.hasOwn(scores, next)) return;
      mode = next;
      if (!master) return;
      clearInterval(timer);
      fade(piano);
      begin();
    },
    chime(kind) {
      if (!master || !Object.hasOwn(accents, kind)) return;
      const at = audio.currentTime + .01;
      accents[kind].forEach((pitch, i) =>
        note(master, pitch, at + i * (kind === 'notes' ? .23 : kind === 'ring' ? .115 : .062), kind === 'ring' ? 2.5 : .85, .055));
    },
  };
})();
