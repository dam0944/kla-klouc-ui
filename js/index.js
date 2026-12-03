const SYMBOLS = [
  { id: 'tiger',   kh: 'ខ្លា',   en: 'Tiger',   img: './assets/animals/p-1.webp', crop: 'translate(1.8%, 0%) scale(1.27)' },
  { id: 'gourd',   kh: 'ឃ្លោក', en: 'Gourd',   img: './assets/animals/p-2.webp', crop: 'translate(0.6%, -0.8%) scale(1.27)' },
  { id: 'rooster', kh: 'មាន់',  en: 'Rooster', img: './assets/animals/p-3.webp', crop: 'translate(0%, -0.4%) scale(1.26)' },
  { id: 'fish',    kh: 'ត្រី',   en: 'Fish',    img: './assets/animals/p-6.webp', crop: 'translate(-0.2%, -1.2%) scale(1.29)' },
  { id: 'crab',    kh: 'ក្ដាម',  en: 'Crab',    img: './assets/animals/p-5.webp', crop: 'translate(-0.5%, 0.2%) scale(1.27)' },
  { id: 'shrimp',  kh: 'បង្គា',  en: 'Shrimp',  img: './assets/animals/p-4.webp', crop: 'translate(-0.2%, -0.4%) scale(1.48)' }
];

function createAnimalImgHTML(sym, cropped = false) {
  if (cropped) {
    return `<img class="symbol-img" src="${sym.img}" alt="${sym.en}" style="transform:${sym.crop};" draggable="false" />`;
  }
  return `<img class="animal-thumb" src="${sym.img}" alt="${sym.en}" draggable="false" />`;
}

const KHMER_CHIPS = [
  { value: 1000,  label: '\u17E1\u1796\u17B6\u1793\u17CB',  svg: './assets/coins/coin4.svg', fontSize: 12.5 },
  { value: 2000,  label: '\u17E2\u1796\u17B6\u1793\u17CB',  svg: './assets/coins/coin2.svg', fontSize: 12.5 },
  { value: 5000,  label: '\u17E5\u1796\u17B6\u1793\u17CB',  svg: './assets/coins/coin5.svg', fontSize: 12.5 },
  { value: 10000, label: '\u17E1\u1798\u17C9\u17BA\u1793',  svg: './assets/coins/coin1.svg', fontSize: 12.5 },
  { value: 20000, label: '\u17E2\u1798\u17C9\u17BA\u1793',  svg: './assets/coins/coin3.svg', fontSize: 12.5 }
];

const LEFT_COMBOS = [
  ['tiger', 'rooster'],
  ['shrimp', 'gourd'],
  ['rooster', 'crab']
];
const RIGHT_COMBOS = [
  ['fish', 'rooster'],
  ['tiger', 'crab'],
  ['shrimp', 'tiger']
];

class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.hasUserInteracted = false;
    this.musicStartPending = false;
    this.noiseBuffer = null;
    this.music = new Audio('./assets/sound/Candy_Crush_Saga_OST_Mixed_Levels.mp3');
    this.music.loop = true;
    this.music.volume = 0.22;
    this.music.preload = 'auto';
    this.clickAudio = new Audio('./assets/sound/click_sound_only.mp3');
    this.clickAudio.volume = 0.55;
    this.clickAudio.preload = 'auto';
    this.moveCoinAudio = new Audio('./assets/sound/sound-move-coin.mp3');
    this.moveCoinAudio.volume = 0.7;
    this.moveCoinAudio.preload = 'auto';
    this.countdownBellAudio = new Audio('./assets/sound/bell_ding.mp3');
    this.countdownBellAudio.volume = 0.8;
    this.countdownBellAudio.preload = 'auto';
    this.winnerAudio = new Audio('./assets/sound/Candy_Crush_Saga_OST_Celebration.mp3');
    this.winnerAudio.volume = 0.8;
    this.winnerAudio.preload = 'auto';
  }
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.noiseBuffer) {
      const len = Math.floor(this.ctx.sampleRate * 0.15);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;
    }
  }
  tone(freq, type, dur, vol = 0.14, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }
  diceTap(delay, freq, q, dur, vol, bodyFreq = 0) {
    if (!this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime + delay;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.setValueAtTime(q, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now, Math.random() * 0.06, dur + 0.01);

    if (bodyFreq > 0) {
      const osc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(bodyFreq, now);
      osc.frequency.exponentialRampToValueAtTime(bodyFreq * 0.68, now + dur * 0.9);
      bGain.gain.setValueAtTime(vol * 0.42, now);
      bGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.95);
      osc.connect(bGain);
      bGain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    }
  }
  chip() {
    this.tone(780, 'triangle', 0.08, 0.15);
    this.tone(1160, 'sine', 0.06, 0.1, 0.03);
  }
  banner() {
    this.tone(392, 'triangle', 0.18, 0.15, 0);
    this.tone(523.25, 'triangle', 0.24, 0.16, 0.12);
  }
  shake(intensity = 1) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const hits = intensity > 0.6 ? 3 : 2;
    for (let i = 0; i < hits; i++) {
      const delay = i * 0.03 + Math.random() * 0.022;
      const isPorcelainHit = Math.random() < 0.55;
      const freq = isPorcelainHit
        ? 1250 + Math.random() * 750
        : 2350 + Math.random() * 1250;
      const q = isPorcelainHit ? 6.5 + Math.random() * 3 : 4.5 + Math.random() * 2.5;
      const dur = isPorcelainHit ? 0.024 + Math.random() * 0.012 : 0.014 + Math.random() * 0.008;
      const vol = (0.09 + Math.random() * 0.07) * intensity;
      const bodyFreq = isPorcelainHit ? 320 + Math.random() * 140 : 0;
      this.diceTap(delay, freq, q, dur, vol, bodyFreq);
    }
  }
  reveal() {
    this.tone(523.25, 'sine', 0.14, 0.16, 0);
    this.tone(659.25, 'sine', 0.14, 0.16, 0.09);
    this.tone(783.99, 'triangle', 0.28, 0.18, 0.18);
  }
  win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.tone(f, 'triangle', 0.24, 0.16, idx * 0.08);
    });
  }
  playMusic() {
    if (this.muted || !this.music.paused || this.musicStartPending) return;
    this.musicStartPending = true;
    this.music.play().then(() => {
      this.musicStartPending = false;
    }).catch(() => {
      this.musicStartPending = false;
    });
  }
  unlockAudio() {
    this.hasUserInteracted = true;
    if (this.muted) return;
    this.playMusic();
    if (!this.winnerAudio.paused) return;

    const winnerVolume = this.winnerAudio.volume;
    this.winnerAudio.volume = 0;
    this.winnerAudio.currentTime = 0;
    this.winnerAudio.play().then(() => {
      this.winnerAudio.pause();
      this.winnerAudio.currentTime = 0;
      this.winnerAudio.volume = winnerVolume;
    }).catch(() => {
      this.winnerAudio.volume = winnerVolume;
    });
  }
  winner() {
    if (this.muted) return;
    this.winnerAudio.currentTime = 0;
    this.winnerAudio.play().catch(() => {});
  }
  click() {
    if (this.muted) return;
    this.clickAudio.currentTime = 0;
    this.clickAudio.play().catch(() => {});
  }
  moveCoin() {
    if (this.muted) return;
    const playback = this.moveCoinAudio.cloneNode();
    playback.volume = this.moveCoinAudio.volume;
    playback.muted = this.muted;
    playback.play().catch(() => {});
  }
  countdownBell() {
    if (this.muted) return;
    const playback = this.countdownBellAudio.cloneNode();
    playback.volume = this.countdownBellAudio.volume;
    playback.muted = this.muted;
    playback.play().catch(() => {});
  }
  setMuted(muted) {
    this.muted = muted;
    this.music.muted = muted;
    this.winnerAudio.muted = muted;
    this.clickAudio.muted = muted;
    if (!muted) this.unlockAudio();
  }
  tick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    for (let i = 0; i < 6; i++) {
      const delay = i * 0.055;
      const bellFreq = i % 2 === 0 ? 1864.66 : 2093.0;
      this.tone(bellFreq, 'triangle', 0.075, 0.085, delay);
      this.tone(bellFreq * 1.5, 'sine', 0.055, 0.045, delay);
    }
  }
}
const sfx = new SoundFX();

const state = {
  phase: 'BETTING',
  autoPlay: false,
  botsAutoPlay: true,
  roundDuration: 15,
  timeLeft: 15,
  selectedChip: 5000,
  userBalance: 475000,
  mySymbolBets: { tiger: 0, gourd: 0, rooster: 0, fish: 0, crab: 0, shrimp: 0 },
  myComboBets: {},
  lastSymbolBets: null,
  lastComboBets: null,
  betStack: [],
  featuredPlayers: [
    { id: 'MTNASVNA349', balance: 196002, elBal: null, elCard: null, bets: {}, comboBets: {}, totalWon: 0 },
    { id: 'MTNASVPG301', balance: 134500, elBal: null, elCard: null, bets: {}, comboBets: {}, totalWon: 0 }
  ],
  sidePlayers: [
    { id: 'MTNAS...', balance: 30000, elBal: null, elCard: null, bets: {}, comboBets: {}, totalWon: 0 },
    { id: 'MTNAS...', balance: 70700, elBal: null, elCard: null, bets: {}, comboBets: {}, totalWon: 0 },
    { id: 'MTNAS...', balance: 39750, elBal: null, elCard: null, bets: {}, comboBets: {}, totalWon: 0 },
    { id: 'MTNAS...', balance: 10061, elBal: null, elCard: null, bets: {}, comboBets: {}, totalWon: 0 }
  ],
  playerRoster: [],
  rollHistory: [
    ['shrimp', 'tiger', 'rooster'],
    ['shrimp', 'shrimp', 'crab'],
    ['shrimp', 'gourd', 'fish']
  ],
  loopTimer: null,
  botBetTimers: [],
  shakeSoundInterval: null,
  sequenceTimeouts: []
};

function getAllTablePlayers() {
  return [...state.featuredPlayers, ...state.sidePlayers].filter(player => player.active !== false);
}

function getAllPlayerSlots() {
  return [...state.featuredPlayers, ...state.sidePlayers];
}

async function loadPlayerRoster() {
  try {
    const response = await fetch('./data/players.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Roster request failed: ${response.status}`);
    const roster = await response.json();
    if (!Array.isArray(roster) || roster.length < 6) {
      throw new Error('Player roster must contain at least six players.');
    }

    state.playerRoster = roster.map(profile => ({
      id: String(profile.id),
      balance: Math.max(0, Number(profile.balance) || 0),
      avatarIndex: Math.min(6, Math.max(1, Number(profile.avatarIndex) || 1))
    }));
  } catch (error) {
    console.warn('Using the built-in player roster:', error);
  }
}

function shuffledCopy(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function activatePlayersForRound() {
  const slots = getAllPlayerSlots();
  slots.forEach(slot => {
    if (slot.profile) slot.profile.balance = slot.balance;
    slot.active = false;
    if (slot.elCard) slot.elCard.style.display = 'none';
  });

  if (!state.playerRoster.length) {
    slots.forEach(slot => {
      slot.active = true;
      if (slot.elCard) slot.elCard.style.display = '';
    });
    return;
  }

  const playerCount = Math.random() < 0.5 ? 4 : 6;
  const activeSeatIndexes = playerCount === 6
    ? [0, 1, 2, 3, 4, 5]
    : [0, 1, 2 + Math.floor(Math.random() * 2), 4 + Math.floor(Math.random() * 2)];
  const selectedPlayers = shuffledCopy(state.playerRoster).slice(0, playerCount);

  activeSeatIndexes.forEach((seatIndex, playerIndex) => {
    const slot = slots[seatIndex];
    const profile = selectedPlayers[playerIndex];
    slot.profile = profile;
    slot.id = profile.id;
    slot.balance = profile.balance;
    slot.avatarIndex = profile.avatarIndex;
    slot.active = true;
    if (slot.elCard) {
      slot.elCard.style.display = '';
      const idEl = slot.elCard.querySelector('.hex-pid');
      if (idEl) idEl.textContent = profile.id;
      const avatarEl = slot.elCard.querySelector('.hex-avatar');
      if (avatarEl) avatarEl.innerHTML = createAvatarImgHTML(profile.avatarIndex - 1);
    }
  });
}

function clearBotTimers() {
  state.botBetTimers.forEach(t => clearTimeout(t));
  state.botBetTimers = [];
}

function clearSequenceTimeouts() {
  state.sequenceTimeouts.forEach(t => clearTimeout(t));
  state.sequenceTimeouts = [];
  clearBotTimers();
  if (state.shakeSoundInterval) {
    clearInterval(state.shakeSoundInterval);
    state.shakeSoundInterval = null;
  }
}

function scheduleSeq(fn, ms) {
  const id = setTimeout(fn, ms);
  state.sequenceTimeouts.push(id);
  return id;
}

function formatNum(n) {
  return Math.round(n).toLocaleString('en-US');
}

function formatKHR(n) {
  return formatNum(n) + '៛';
}

function formatKhmerChipAmount(amount) {
  const khmerDigits = '\u17E0\u17E1\u17E2\u17E3\u17E4\u17E5\u17E6\u17E7\u17E8\u17E9';
  const khmerThousand = '\u1796\u17B6\u1793\u17CB';
  const khmerTenThousand = '\u1798\u17C9\u17BA\u1793';
  const toKhmerDigits = value => String(Math.floor(value))
    .replace(/\d/g, digit => khmerDigits[Number(digit)]);
  const thousands = Math.floor(amount / 1000);
  if (thousands >= 10) {
    const tenThousands = Math.floor(thousands / 10);
    const remainingThousands = thousands % 10;
    return `${toKhmerDigits(tenThousands)}${khmerTenThousand}${remainingThousands ? `${toKhmerDigits(remainingThousands)}${khmerThousand}` : ''}`;
  }
  if (thousands > 0) return `${toKhmerDigits(thousands)}${khmerThousand}`;
  return toKhmerDigits(amount);
}
function createAvatarImgHTML(seed) {
  const idx = (seed % 6) + 1;
  return `<img src="./assets/users/pf-${idx}.webp" alt="Player Avatar" draggable="false" />`;
}

const DICE_SYM_ORDER = ['rooster', 'gourd', 'crab', 'tiger', 'fish', 'prawn'];
let diceManifestAssets = null;

function buildManifestFallback() {
  const assets = [];
  let id = 1;
  for (const top of DICE_SYM_ORDER) {
    for (const left of DICE_SYM_ORDER) {
      if (left === top) continue;
      for (const right of DICE_SYM_ORDER) {
        if (right === top || right === left) continue;
        const num = String(id++).padStart(3, '0');
        assets.push({
          id: id - 1,
          file: `dice_permutations/${num}_top-${top}_left-${left}_right-${right}.webp`,
          top,
          left,
          right
        });
      }
    }
  }
  return assets;
}

async function loadDiceManifest() {
  try {
    const res = await fetch('./assets/manifest.json');
    if (!res.ok) throw new Error('manifest fetch failed');
    const data = await res.json();
    if (Array.isArray(data.assets) && data.assets.length > 0) {
      diceManifestAssets = data.assets;
      return;
    }
  } catch (_) {}
  diceManifestAssets = buildManifestFallback();
}

function getIsometricDieSrc(topSymId) {
  const topName = topSymId === 'shrimp' ? 'prawn' : topSymId;
  const list = diceManifestAssets || (diceManifestAssets = buildManifestFallback());
  const matches = list.filter(a => a.top === topName);
  const picked = matches[Math.floor(Math.random() * matches.length)];
  return `./assets/${picked.file}`;
}

function createKhmerChipSVG(chip) {
  const svgPath = chip.svg || './assets/coins/coin5.svg';
  const labelSize = (chip.fontSize || 12.5) * 3.16;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 316 292" width="100%" height="100%" role="img" aria-label="${chip.label}">
    <image href="${svgPath}" xlink:href="${svgPath}" x="0" y="0" width="316" height="292" preserveAspectRatio="xMidYMid meet"/>
    <text x="158" y="128" text-anchor="middle" dominant-baseline="central" alignment-baseline="central" fill="#111111" font-family="'Moul', 'Battambang', sans-serif" font-weight="700" font-size="${labelSize}">${chip.label}</text>
  </svg>`;
}

function buildAlarmClockTicks() {
  const layer = document.getElementById('clockTicksLayer');
  if (!layer) return;
  let html = '';
  for (let i = 0; i < 60; i++) {
    const angle = (i * 6 - 90) * (Math.PI / 180);
    const isCardinal = i % 15 === 0;
    const isHourDash = i % 5 === 0 && !isCardinal;
    if (isCardinal) {
      const cx = 50 + Math.cos(angle) * 23.5;
      const cy = 56 + Math.sin(angle) * 23.5;
      html += `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="1.9" fill="#5c3500"/>`;
    } else if (isHourDash) {
      const x1 = 50 + Math.cos(angle) * 21.5;
      const y1 = 56 + Math.sin(angle) * 21.5;
      const x2 = 50 + Math.cos(angle) * 26.2;
      const y2 = 56 + Math.sin(angle) * 26.2;
      html += `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#5c3500" stroke-width="2" stroke-linecap="round"/>`;
    } else {
      const x1 = 50 + Math.cos(angle) * 25.2;
      const y1 = 56 + Math.sin(angle) * 25.2;
      const x2 = 50 + Math.cos(angle) * 27.2;
      const y2 = 56 + Math.sin(angle) * 27.2;
      const color = i % 2 === 0 ? '#b45309' : '#5c3500';
      html += `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${color}" stroke-width="0.9"/>`;
    }
  }
  layer.innerHTML = html;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toastMsg');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

function spawnFloatPopup(targetEl, amount) {
  if (!targetEl || amount <= 0) return;
  const rect = targetEl.getBoundingClientRect();
  if (!rect.width && !rect.height) return;
  const el = document.createElement('div');
  el.className = 'float-popup';
  el.textContent = '+' + formatKHR(amount);
  el.style.left = Math.min(window.innerWidth - 78, Math.max(76, rect.left + rect.width / 2)) + 'px';
  el.style.top = Math.max(8, rect.top - 4) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2180);
}

function pulseAvatarCollect(avatarEl) {
  if (!avatarEl) return;
  avatarEl.classList.remove('avatar-coin-hit');
  void avatarEl.offsetWidth;
  avatarEl.classList.add('avatar-coin-hit');
}

function flyChip(fromEl, toEl, chipVal = 5000, options = {}) {
  if (!fromEl || !toEl) return;
  const r1 = fromEl.getBoundingClientRect();
  const r2 = toEl.getBoundingClientRect();
  if (!r1.width || !r2.width) return;
  sfx.moveCoin();

  const {
    count = 1,
    stagger = 45,
    duration = 560,
    scatter = 8,
    onCollect = null
  } = options;

  const chipDef = KHMER_CHIPS.find(c => c.value === chipVal) || KHMER_CHIPS[2];
  const x0 = r1.left + r1.width / 2;
  const y0 = r1.top + r1.height / 2;
  const x1 = r2.left + r2.width / 2;
  const y1 = r2.top + r2.height / 2;
  const arcLift = Math.max(40, Math.abs(x1 - x0) * 0.18 + Math.abs(y1 - y0) * 0.12);

  for (let i = 0; i < count; i++) {
    const launchDelay = i * stagger;
    const tid = setTimeout(() => {
      const div = document.createElement('div');
      div.className = 'flying-chip';
      div.innerHTML = createKhmerChipSVG(chipDef);

      const jx = count > 1 ? (Math.random() - 0.5) * scatter * 2 : 0;
      const jy = count > 1 ? (Math.random() - 0.5) * scatter * 2 : 0;
      const dxEnd = (x1 - x0) + jx;
      const dyEnd = (y1 - y0) + jy;
      const ctrlX = dxEnd * 0.5 + (dxEnd >= 0 ? 16 : -16);
      const ctrlY = Math.min(0, dyEnd) - arcLift + (count > 1 ? (Math.random() - 0.5) * 14 : 0);

      div.style.left = `${x0 - 17}px`;
      div.style.top = `${y0 - 18}px`;
      document.body.appendChild(div);

      if (typeof div.animate === 'function') {
        const steps = 10;
        const frames = [];
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const omt = 1 - t;
          const px = 2 * omt * t * ctrlX + t * t * dxEnd;
          const py = 2 * omt * t * ctrlY + t * t * dyEnd;
          const scale = t < 0.5 ? (0.88 + t * 0.42) : (1.06 - (t - 0.5) * 0.62);
          const opacity = t < 0.86 ? 1 : Math.max(0, 1 - (t - 0.86) / 0.14);
          frames.push({
            transform: `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) scale(${scale.toFixed(2)})`,
            opacity: opacity.toFixed(2)
          });
        }
        const anim = div.animate(frames, {
          duration,
          easing: 'cubic-bezier(0.2, 0.65, 0.35, 1)',
          fill: 'forwards'
        });
        anim.onfinish = () => {
          div.remove();
          if (onCollect && i === count - 1) onCollect();
        };
      } else {
        requestAnimationFrame(() => {
          div.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
          div.style.transform = `translate(${dxEnd}px, ${dyEnd}px) scale(0.75)`;
          div.style.opacity = '0';
        });
        setTimeout(() => {
          div.remove();
          if (onCollect && i === count - 1) onCollect();
        }, duration + 40);
      }
    }, launchDelay);

    state.sequenceTimeouts.push(tid);
  }
}

function syncAutoPlayMenuButton() {
  const autoBtn = document.getElementById('autoPlayToggle');
  if (!autoBtn) return;
  autoBtn.setAttribute('aria-pressed', String(state.autoPlay));
  if (autoBtn.lastElementChild) {
    autoBtn.lastElementChild.textContent = state.autoPlay ? 'ON' : 'OFF';
  }
}

function attachChampionLayers(cardEl) {
  if (!cardEl || cardEl.querySelector('.hex-avatar-wrap')) return;
  const avatarEl = cardEl.querySelector('.hex-avatar');
  if (!avatarEl) return;

  const wrap = document.createElement('div');
  wrap.className = 'hex-avatar-wrap';
  cardEl.insertBefore(wrap, avatarEl);

  const sunburst = document.createElement('div');
  sunburst.className = 'champion-sunburst';
  sunburst.setAttribute('aria-hidden', 'true');

  const frameImg = document.createElement('img');
  frameImg.className = 'champion-frame-img';
  frameImg.src = './assets/users/champion-frame.webp';
  frameImg.alt = '';
  frameImg.draggable = false;
  frameImg.setAttribute('aria-hidden', 'true');

  wrap.appendChild(sunburst);
  wrap.appendChild(avatarEl);
  wrap.appendChild(frameImg);

  ['cs1', 'cs2', 'cs3', 'cs4'].forEach(cls => {
    const sp = document.createElement('span');
    sp.className = `champion-sparkle ${cls}`;
    sp.textContent = '✦';
    sp.setAttribute('aria-hidden', 'true');
    wrap.appendChild(sp);
  });
}

function updateTopWinnerChampion() {
  const players = getAllTablePlayers();
  let topPlayer = null;
  let maxWon = 0;

  players.forEach(p => {
    const won = p.totalWon || 0;
    if (won > maxWon) {
      maxWon = won;
      topPlayer = p;
    }
  });

  players.forEach(p => {
    if (!p.elCard) return;
    if (p === topPlayer && maxWon > 0) {
      p.elCard.classList.add('is-top-winner');
      p.elCard.classList.remove('champion-burst');
      void p.elCard.offsetWidth;
      p.elCard.classList.add('champion-burst');
    } else {
      p.elCard.classList.remove('is-top-winner', 'champion-burst');
    }
  });
}

function initBoardAndUI() {
  buildAlarmClockTicks();

  const setHtml = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  setHtml('featAvatar0', createAvatarImgHTML((state.featuredPlayers[0].avatarIndex || 2) - 1));
  setHtml('featAvatar1', createAvatarImgHTML((state.featuredPlayers[1].avatarIndex || 3) - 1));
  setHtml('dockUserAvatar', createAvatarImgHTML(0));

  state.featuredPlayers[0].elBal = document.getElementById('featBal0');
  state.featuredPlayers[0].elCard = document.getElementById('featPlayer0');
  state.featuredPlayers[1].elBal = document.getElementById('featBal1');
  state.featuredPlayers[1].elCard = document.getElementById('featPlayer1');
  state.featuredPlayers.forEach(player => {
    const idEl = player.elCard?.querySelector('.hex-pid');
    if (idEl) idEl.textContent = player.id;
  });

  state.sidePlayers.forEach((sp, i) => {
    const avatarSeed = sp.avatarIndex ? sp.avatarIndex - 1 : i + 3;
    setHtml(`sideAvatar${i}`, createAvatarImgHTML(avatarSeed));
    sp.elBal = document.getElementById(`sideBal${i}`);
    sp.elCard = document.getElementById(`sidePlayer${i}`);
    const idEl = sp.elCard?.querySelector('.hex-pid');
    if (idEl) idEl.textContent = sp.id;
  });

  getAllTablePlayers().forEach(p => attachChampionLayers(p.elCard));

  const mainBoardOffsets = [
    [1.0, -0.3],  [-0.1, -0.3], [-1.3, -0.2],
    [1.0, -2.2],  [-0.1, -2.2], [-1.3, -2.2]
  ];
  const mainBoard = document.getElementById('mainBoardFrame');
  SYMBOLS.forEach((sym, idx) => {
    const [offX, offY] = mainBoardOffsets[idx];
    const tile = document.createElement('div');
    tile.className = 'main-tile';
    tile.id = `mainTile_${sym.id}`;
    tile.dataset.symId = sym.id;
    tile.innerHTML = `
      <div class="medallion-wrap">
        <div class="symbol-disc" style="left:${offX}%;top:${offY}%;">${createAnimalImgHTML(sym, true)}</div>
      </div>
      <div class="dim-veil"></div>
      <div class="win-glow-frame"></div>
      <span class="star-sparkle s1">✦</span>
      <span class="star-sparkle s2">✦</span>
      <span class="star-sparkle s3">✦</span>
      <span class="star-sparkle s4">✦</span>
      <div class="tile-chips-layer" id="symChips_${sym.id}"></div>
      <div class="dark-bet-pill" id="symPill_${sym.id}"></div>
    `;
    tile.addEventListener('click', () => placeSymbolBet(sym.id));
    mainBoard.appendChild(tile);
  });

  const comboBoardOffsets = [
    [[0.2, -2.3], [-0.4, -2.3]],
    [[0.2, -2.7], [-0.3, -2.7]],
    [[0.2, -4.5], [-0.4, -4.4]]
  ];
  const buildComboPanel = (containerId, pairs, prefix) => {
    const container = document.getElementById(containerId);
    pairs.forEach((pair, idx) => {
      pair.forEach((symId, colIdx) => {
        const sym = SYMBOLS.find(s => s.id === symId);
        const [offX, offY] = comboBoardOffsets[idx][colIdx];
        const comboKey = `${prefix}_${idx}`;
        const cell = document.createElement('div');
        cell.className = 'combo-cell';
        cell.id = `comboCell_${prefix}_${idx}_${colIdx}`;
        cell.dataset.comboKey = comboKey;
        cell.dataset.pair = `${pair[0]},${pair[1]}`;
        cell.innerHTML = `
          <div class="medallion-wrap">
            <div class="symbol-disc" style="left:${offX}%;top:${offY}%;">${createAnimalImgHTML(sym, true)}</div>
          </div>
          <div class="dim-veil"></div>
          <div class="win-glow-frame"></div>
          <div class="tile-chips-layer" id="comboChips_${prefix}_${idx}_${colIdx}"></div>
          ${colIdx === 0 ? `<div class="dark-bet-pill combo-bet-pill" id="comboPill_${prefix}_${idx}"></div>` : ''}
        `;
        cell.addEventListener('click', () => placeComboBet(comboKey, pair));
        container.appendChild(cell);
      });
    });
  };

  buildComboPanel('leftComboBoard', LEFT_COMBOS, 'L');
  buildComboPanel('rightComboBoard', RIGHT_COMBOS, 'R');

  const chipRack = document.getElementById('khmerChipRack');
  KHMER_CHIPS.forEach(chip => {
    const btn = document.createElement('button');
    btn.className = 'kh-chip-btn' + (chip.value === state.selectedChip ? ' selected' : '');
    btn.dataset.val = chip.value;
    btn.title = `${chip.label} (${formatKHR(chip.value)})`;
    btn.innerHTML = createKhmerChipSVG(chip);
    btn.addEventListener('click', () => {
      sfx.init();
      document.querySelectorAll('.kh-chip-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.selectedChip = chip.value;
      sfx.chip();
    });
    chipRack.appendChild(btn);
  });

  document.getElementById('alarmClockWrap')?.addEventListener('click', () => {
    const modes = [15, 30, 50];
    const nextIdx = (modes.indexOf(state.roundDuration) + 1) % modes.length;
    state.roundDuration = modes[nextIdx];
    if (state.phase === 'BETTING') {
      state.timeLeft = state.roundDuration;
      updateClockUI();
    }
    showToast(`កំណត់ម៉ោងក្រឡុក: ${state.roundDuration}s`);
  });

  document.getElementById('userWalletDock')?.addEventListener('click', () => {
    state.userBalance += 200000;
    updateBalancesUI();
    spawnFloatPopup(document.getElementById('dockUserAvatar'), 200000);
    sfx.win();
    showToast('+200,000៛ KHR Added');
  });

  const closeAllDrawers = () => {
    document.getElementById('menuDrawer')?.classList.remove('open');
    document.getElementById('chatDrawer')?.classList.remove('open');
    document.getElementById('historyDrawer')?.classList.remove('open');
  };

  document.getElementById('btnMenuToggle')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = document.getElementById('menuDrawer').classList.contains('open');
    closeAllDrawers();
    if (!isOpen) {
      const menuDrawer = document.getElementById('menuDrawer');
      menuDrawer.scrollTop = 0;
      menuDrawer.classList.add('open');
    }
  });

  document.getElementById('btnChatToggle')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = document.getElementById('chatDrawer').classList.contains('open');
    closeAllDrawers();
    if (!isOpen) document.getElementById('chatDrawer').classList.add('open');
  });

  document.getElementById('dockHistoryTrigger')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = document.getElementById('historyDrawer').classList.contains('open');
    closeAllDrawers();
    if (!isOpen) {
      renderHistoryUI();
      document.getElementById('historyDrawer').classList.add('open');
    }
  });

  document.getElementById('closeMenuBtn')?.addEventListener('click', closeAllDrawers);
  document.getElementById('closeChatBtn')?.addEventListener('click', closeAllDrawers);
  document.getElementById('closeHistoryBtn')?.addEventListener('click', closeAllDrawers);

  document.getElementById('autoPlayToggle')?.addEventListener('click', () => {
    sfx.init();
    state.autoPlay = !state.autoPlay;
    syncAutoPlayMenuButton();
    showToast(state.autoPlay ? 'Auto play ON (ភ្នាល់ស្វ័យប្រវត្តិ)' : 'Auto play OFF');
    if (state.autoPlay && state.phase === 'BETTING') {
      executeUserAutoPlay();
    }
  });

  document.getElementById('menuReplayRevealBtn')?.addEventListener('click', () => {
    closeAllDrawers();
    runRevealSequence();
  });
  document.getElementById('menuRebetBtn')?.addEventListener('click', () => {
    closeAllDrawers();
    handleRebet();
  });
  document.getElementById('menuUndoBtn')?.addEventListener('click', () => {
    closeAllDrawers();
    handleUndo();
  });
  document.getElementById('menuClearBtn')?.addEventListener('click', () => {
    closeAllDrawers();
    handleClear();
  });
  document.getElementById('menuMuteBtn')?.addEventListener('click', () => {
    sfx.setMuted(!sfx.muted);
    const lbl = document.getElementById('menuSoundLabel');
    if (lbl) lbl.textContent = sfx.muted ? '🔇 សំឡេង (Sound: OFF)' : '🔊 សំឡេង (Sound: ON)';
    showToast(sfx.muted ? 'Muted' : 'Sound On');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.drawer-popover') && !e.target.closest('.teal-circle-btn') && !e.target.closest('.dock-right-history')) {
      closeAllDrawers();
    }
  });

  syncAutoPlayMenuButton();
  updateBalancesUI();
  renderHistoryUI();
}

function renderPlacedChipOnLayer(layerEl, amount, aggregateTotal = null) {
  if (!layerEl) return;
  const displayAmount = aggregateTotal ?? amount;
  const exactChip = KHMER_CHIPS.find(c => c.value === displayAmount);
  const baseChip = exactChip || KHMER_CHIPS.find(c => c.value === amount) || KHMER_CHIPS[2];
  const chipDef = aggregateTotal !== null
    ? {
        ...baseChip,
        label: formatKhmerChipAmount(displayAmount),
        fontSize: displayAmount >= 1000000 ? 8 : displayAmount >= 100000 ? 9 : 12.5
      }
    : baseChip;
  if (aggregateTotal !== null) layerEl.innerHTML = '';
  const existingCount = aggregateTotal !== null ? 0 : layerEl.children.length;
  const offsetX = 50 + ((existingCount % 3) - 1) * 14 + (Math.random() * 6 - 3);
  const offsetY = 54 + (Math.floor(existingCount / 3) - 0.5) * 14 + (Math.random() * 6 - 3);

  const disc = document.createElement('div');
  disc.className = `placed-chip-disc${aggregateTotal !== null ? ' aggregate' : ''}`;
  disc.style.left = `${Math.max(18, Math.min(82, offsetX))}%`;
  disc.style.top = `${Math.max(22, Math.min(78, offsetY))}%`;
  disc.innerHTML = createKhmerChipSVG(chipDef);
  layerEl.appendChild(disc);
}

function updateSymbolPill(symId) {
  const pill = document.getElementById(`symPill_${symId}`);
  if (!pill) return;
  const amt = state.mySymbolBets[symId] || 0;
  if (amt > 0) {
    pill.textContent = formatKHR(amt);
    pill.classList.add('visible');
  } else {
    pill.textContent = '';
    pill.classList.remove('visible');
  }
}

function updateComboPill(comboKey) {
  const pill = document.getElementById(`comboPill_${comboKey}`);
  if (!pill) return;
  const amount = state.myComboBets[comboKey]?.amount || 0;
  pill.textContent = amount > 0 ? formatKHR(amount) : '';
  pill.classList.toggle('visible', amount > 0);
}

function clearBoardBetDisplays() {
  document.querySelectorAll('.tile-chips-layer').forEach(layer => {
    layer.replaceChildren();
  });
  document.querySelectorAll('.dark-bet-pill').forEach(pill => {
    pill.textContent = '';
    pill.classList.remove('visible');
  });
}

function placeSymbolBet(symId, customAmt = null, silent = false) {
  if (state.phase !== 'BETTING') {
    if (!silent) showToast('ការភ្នាល់បានបិទ');
    return false;
  }
  const amt = customAmt || state.selectedChip;
  if (state.userBalance < amt) {
    if (!silent) showToast('ទឹកប្រាក់មិនគ្រប់គ្រាន់');
    return false;
  }
  state.userBalance -= amt;
  state.mySymbolBets[symId] += amt;
  state.betStack.push({ type: 'symbol', symId, amount: amt });

  if (!silent) sfx.chip();
  const selectedBtn = document.querySelector('.kh-chip-btn.selected') || document.getElementById('dockUserAvatar');
  const tileEl = document.getElementById(`mainTile_${symId}`);
  flyChip(selectedBtn, tileEl, amt, { count: 1, stagger: 0, duration: 540 });
  renderPlacedChipOnLayer(document.getElementById(`symChips_${symId}`), amt, state.mySymbolBets[symId]);
  updateSymbolPill(symId);
  updateBalancesUI();
  return true;
}

function placeComboBet(comboKey, pair, customAmt = null, silent = false) {
  if (state.phase !== 'BETTING') {
    if (!silent) showToast('ការភ្នាល់បានបិទ');
    return false;
  }
  const amt = customAmt || state.selectedChip;
  if (state.userBalance < amt) {
    if (!silent) showToast('ទឹកប្រាក់មិនគ្រប់គ្រាន់');
    return false;
  }
  state.userBalance -= amt;
  state.myComboBets[comboKey] = {
    amount: (state.myComboBets[comboKey]?.amount || 0) + amt,
    pair
  };
  state.betStack.push({ type: 'combo', comboKey, pair, amount: amt });

  if (!silent) sfx.chip();
  const selectedBtn = document.querySelector('.kh-chip-btn.selected') || document.getElementById('dockUserAvatar');
  const [prefix, idxStr] = comboKey.split('_');
  const idx = parseInt(idxStr, 10);
  const cell0 = document.getElementById(`comboCell_${prefix}_${idx}_0`);
  flyChip(selectedBtn, cell0, amt, { count: 1, stagger: 0, duration: 540 });
  renderPlacedChipOnLayer(document.getElementById(`comboChips_${prefix}_${idx}_0`), amt, state.myComboBets[comboKey].amount);
  renderPlacedChipOnLayer(document.getElementById(`comboChips_${prefix}_${idx}_1`), amt, state.myComboBets[comboKey].amount);
  updateComboPill(comboKey);
  updateBalancesUI();
  return true;
}

function executeUserAutoPlay() {
  if (!state.autoPlay || state.phase !== 'BETTING') return;

  const hasCurrentBets =
    Object.values(state.mySymbolBets).some(v => v > 0) ||
    Object.keys(state.myComboBets).length > 0;
  if (hasCurrentBets) return;

  const hasLastSymbols = state.lastSymbolBets && Object.values(state.lastSymbolBets).some(v => v > 0);
  const hasLastCombos = state.lastComboBets && Object.values(state.lastComboBets).some(v => v.amount > 0);

  if (hasLastSymbols || hasLastCombos) {
    let placedAny = false;
    if (hasLastSymbols) {
      Object.entries(state.lastSymbolBets).forEach(([symId, amt]) => {
        if (amt > 0 && state.userBalance >= amt) {
          if (placeSymbolBet(symId, amt, true)) placedAny = true;
        }
      });
    }
    if (hasLastCombos) {
      Object.entries(state.lastComboBets).forEach(([comboKey, entry]) => {
        if (entry.amount > 0 && state.userBalance >= entry.amount) {
          if (placeComboBet(comboKey, entry.pair, entry.amount, true)) placedAny = true;
        }
      });
    }
    if (placedAny) {
      sfx.chip();
      showToast('Auto-Rebet រួចរាល់!');
      return;
    }
  }

  if (state.userBalance < 500) {
    state.autoPlay = false;
    syncAutoPlayMenuButton();
    showToast('ទឹកប្រាក់អស់ - Auto play បានបិទ');
    return;
  }

  const count = Math.random() < 0.45 ? 2 : 1;
  for (let i = 0; i < count; i++) {
    const betAmt = state.userBalance >= state.selectedChip ? state.selectedChip : 500;
    if (state.userBalance < betAmt) break;
    const sym = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    placeSymbolBet(sym.id, betAmt, i > 0);
  }
}

function scheduleAllPlayersAutoBets() {
  clearBotTimers();
  const allPlayers = getAllTablePlayers();

  allPlayers.forEach((player, pIdx) => {
    player.bets = {};
    player.comboBets = {};

    if (player.balance < 1000) {
      player.balance += 50000 + Math.floor(Math.random() * 5) * 10000;
    }

    const numActions = 1 + Math.floor(Math.random() * 3);
    for (let action = 0; action < numActions; action++) {
      const maxWindowMs = Math.max(2500, (state.roundDuration - 2.5) * 1000);
      const delayMs = 700 + (pIdx * 220) + Math.floor(Math.random() * (maxWindowMs - 700));

      const timerId = setTimeout(() => {
        if (state.phase !== 'BETTING' || !state.botsAutoPlay) return;

        const affordableChips = KHMER_CHIPS.filter(c => c.value <= player.balance);
        if (affordableChips.length === 0) return;

        const isFeatured = pIdx < 2;
        const pool = isFeatured
          ? affordableChips
          : affordableChips.slice(0, Math.min(3, affordableChips.length));
        const chosenChip = pool[Math.floor(Math.random() * pool.length)].value;

        player.balance -= chosenChip;

        const botAvatar = player.elCard?.querySelector('.hex-avatar') || player.elCard;

        if (Math.random() < 0.8) {
          const sym = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
          player.bets[sym.id] = (player.bets[sym.id] || 0) + chosenChip;

          const targetTile = document.getElementById(`mainTile_${sym.id}`);
          flyChip(botAvatar, targetTile, chosenChip, { count: 1, stagger: 0, duration: 580 });
          renderPlacedChipOnLayer(document.getElementById(`symChips_${sym.id}`), chosenChip);
        } else {
          const isLeft = Math.random() < 0.5;
          const prefix = isLeft ? 'L' : 'R';
          const list = isLeft ? LEFT_COMBOS : RIGHT_COMBOS;
          const idx = Math.floor(Math.random() * list.length);
          const pair = list[idx];
          const comboKey = `${prefix}_${idx}`;

          player.comboBets[comboKey] = {
            amount: (player.comboBets[comboKey]?.amount || 0) + chosenChip,
            pair
          };

          const cell0 = document.getElementById(`comboCell_${prefix}_${idx}_0`);
          flyChip(botAvatar, cell0, chosenChip, { count: 1, stagger: 0, duration: 580 });
          renderPlacedChipOnLayer(document.getElementById(`comboChips_${prefix}_${idx}_0`), chosenChip);
          renderPlacedChipOnLayer(document.getElementById(`comboChips_${prefix}_${idx}_1`), chosenChip);
        }

        updateBalancesUI();
      }, delayMs);

      state.botBetTimers.push(timerId);
    }
  });
}

function handleUndo() {
  if (state.phase !== 'BETTING' || state.betStack.length === 0) return;
  const last = state.betStack.pop();
  state.userBalance += last.amount;
  if (last.type === 'symbol') {
    state.mySymbolBets[last.symId] -= last.amount;
    const layer = document.getElementById(`symChips_${last.symId}`);
    const remaining = state.mySymbolBets[last.symId];
    if (remaining > 0) renderPlacedChipOnLayer(layer, remaining, remaining);
    else if (layer) layer.innerHTML = '';
    updateSymbolPill(last.symId);
  } else {
    const entry = state.myComboBets[last.comboKey];
    if (entry) {
      entry.amount -= last.amount;
      if (entry.amount <= 0) delete state.myComboBets[last.comboKey];
    }
    updateComboPill(last.comboKey);
    const [prefix, idxStr] = last.comboKey.split('_');
    const idx = parseInt(idxStr, 10);
    const l0 = document.getElementById(`comboChips_${prefix}_${idx}_0`);
    const l1 = document.getElementById(`comboChips_${prefix}_${idx}_1`);
    const remaining = state.myComboBets[last.comboKey]?.amount || 0;
    if (remaining > 0) {
      renderPlacedChipOnLayer(l0, remaining, remaining);
      renderPlacedChipOnLayer(l1, remaining, remaining);
    } else {
      if (l0) l0.innerHTML = '';
      if (l1) l1.innerHTML = '';
    }
  }
  sfx.chip();
  updateBalancesUI();
}

function handleClear() {
  if (state.phase !== 'BETTING') return;
  let refunded = 0;
  SYMBOLS.forEach(s => {
    refunded += state.mySymbolBets[s.id];
    state.mySymbolBets[s.id] = 0;
    document.getElementById(`symChips_${s.id}`).innerHTML = '';
    updateSymbolPill(s.id);
  });
  Object.values(state.myComboBets).forEach(v => { refunded += v.amount; });
  state.myComboBets = {};
  [0, 1, 2].forEach(idx => {
    ['L', 'R'].forEach(prefix => {
      document.getElementById(`comboChips_${prefix}_${idx}_0`).innerHTML = '';
      document.getElementById(`comboChips_${prefix}_${idx}_1`).innerHTML = '';
      updateComboPill(`${prefix}_${idx}`);
    });
  });
  state.betStack = [];
  state.userBalance += refunded;
  if (refunded > 0) {
    sfx.chip();
    updateBalancesUI();
    showToast('លុបការភ្នាល់រួចរាល់');
  }
}

function handleRebet() {
  if (state.phase !== 'BETTING') return;
  if (!state.lastSymbolBets && !state.lastComboBets) {
    showToast('គ្មានការភ្នាល់ជុំមុន');
    return;
  }
  let totalNeeded = 0;
  if (state.lastSymbolBets) {
    totalNeeded += Object.values(state.lastSymbolBets).reduce((a, b) => a + b, 0);
  }
  if (state.lastComboBets) {
    totalNeeded += Object.values(state.lastComboBets).reduce((a, b) => a + b.amount, 0);
  }
  if (totalNeeded <= 0) return;
  if (state.userBalance < totalNeeded) {
    showToast('ទឹកប្រាក់មិនគ្រប់គ្រាន់');
    return;
  }

  if (state.lastSymbolBets) {
    Object.entries(state.lastSymbolBets).forEach(([symId, amt]) => {
      if (amt > 0) placeSymbolBet(symId, amt, true);
    });
  }
  if (state.lastComboBets) {
    Object.entries(state.lastComboBets).forEach(([comboKey, entry]) => {
      if (entry.amount > 0) placeComboBet(comboKey, entry.pair, entry.amount, true);
    });
  }
  sfx.chip();
  showToast('ភ្នាល់ម្ដងទៀតរួចរាល់!');
}

function updateBalancesUI() {
  const userBalEl = document.getElementById('userBalanceText');
  if (userBalEl) userBalEl.textContent = formatNum(state.userBalance);
  state.featuredPlayers.forEach(p => {
    if (p.elBal) p.elBal.textContent = formatKHR(p.balance);
  });
  state.sidePlayers.forEach(p => {
    if (p.elBal) p.elBal.textContent = formatKHR(p.balance);
  });
}

function updateClockUI() {
  const el = document.getElementById('clockDigitsText');
  if (el) el.textContent = state.timeLeft;
  const clockWrap = document.getElementById('alarmClockWrap');
  if (clockWrap) {
    const isUrgent = state.phase === 'BETTING' && state.timeLeft > 0 && state.timeLeft <= 5;
    clockWrap.classList.toggle('ringing', isUrgent);
  }
}

function renderHistoryUI() {
  const miniIds = ['miniHist0', 'miniHist1', 'miniHist2'];
  for (let i = 0; i < 3; i++) {
    const roll = state.rollHistory[i] || ['shrimp'];
    const firstSym = SYMBOLS.find(s => s.id === roll[0]) || SYMBOLS[5];
    const el = document.getElementById(miniIds[i]);
    if (el) el.innerHTML = `<div class="mini-hist-disc">${createAnimalImgHTML(firstSym, true)}</div>`;
  }

  const listEl = document.getElementById('fullHistoryList');
  if (!listEl) return;
  listEl.innerHTML = '';
  state.rollHistory.forEach((roll, idx) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.07);padding:5px 8px;border-radius:7px;';
    const icons = roll.map(id => {
      const s = SYMBOLS.find(x => x.id === id);
      return `<span style="width:22px;height:22px;background:#fff;border-radius:4px;padding:1px;display:inline-flex;">${createAnimalImgHTML(s)}</span>`;
    }).join('');
    row.innerHTML = `<span>#${state.rollHistory.length - idx}</span><span style="display:flex;gap:4px;">${icons}</span>`;
    listEl.appendChild(row);
  });
}

const BANNER_ASSETS = {
  start:  { src: './assets/banner/b-2.webp', alt: 'ចាប់ផ្ដើម' },
  closed: { src: './assets/banner/b-1.webp', alt: 'ការភ្នាល់ត្រូវបានបិទ' }
};

function showRibbon(type, ms = 1650) {
  const overlay = document.getElementById('ribbonOverlay');
  const img = document.getElementById('bannerPopupImg');
  if (!overlay || !img) return;
  const banner = BANNER_ASSETS[type] || BANNER_ASSETS.start;

  overlay.classList.remove('show');
  overlay.style.setProperty('--banner-dur', `${ms}ms`);
  img.src = banner.src;
  img.alt = banner.alt;
  void overlay.offsetWidth;
  overlay.classList.add('show');
  sfx.banner();
  scheduleSeq(() => overlay.classList.remove('show'), ms);
}
function startBettingRound() {
  clearSequenceTimeouts();
  if (state.loopTimer) clearInterval(state.loopTimer);

  state.phase = 'BETTING';
  state.timeLeft = state.roundDuration;
  updateClockUI();

  document.getElementById('bowlRevealStage')?.classList.remove('active');
  const plateEl = document.getElementById('goldGreekPlate');
  plateEl?.classList.remove('pre-open-wobble', 'shaking', 'moving-right');
  const bowlEl = document.getElementById('invertedBowl');
  bowlEl?.classList.remove('shaking', 'lifting-up', 'tilted-open', 'closing', 'moving-right');
  document.querySelectorAll('.iso-die').forEach(d => d.classList.remove('revealed', 'rolling-settle'));

  document.querySelectorAll('.main-tile, .combo-cell').forEach(el => {
    el.classList.remove('board-revealing', 'is-winner');
  });

  SYMBOLS.forEach(s => {
    state.mySymbolBets[s.id] = 0;
    const layer = document.getElementById(`symChips_${s.id}`);
    if (layer) layer.innerHTML = '';
    updateSymbolPill(s.id);
  });
  state.myComboBets = {};
  [0, 1, 2].forEach(idx => {
    ['L', 'R'].forEach(prefix => {
      const c0 = document.getElementById(`comboChips_${prefix}_${idx}_0`);
      const c1 = document.getElementById(`comboChips_${prefix}_${idx}_1`);
      if (c0) c0.innerHTML = '';
      if (c1) c1.innerHTML = '';
      updateComboPill(`${prefix}_${idx}`);
    });
  });
  state.betStack = [];

  activatePlayersForRound();
  updateBalancesUI();

  showRibbon('start', 1650);

  scheduleAllPlayersAutoBets();

  if (state.autoPlay) {
    scheduleSeq(() => {
      executeUserAutoPlay();
    }, 850);
  }

  state.loopTimer = setInterval(() => {
    if (state.phase !== 'BETTING') return;
    if (state.timeLeft > 0) {
      state.timeLeft -= 1;
      updateClockUI();
      if (state.timeLeft === 5 || state.timeLeft === 1) {
        sfx.countdownBell();
      }
      if (state.timeLeft === 0) {
        clearInterval(state.loopTimer);
        runRevealSequence();
      }
    }
  }, 1000);
}

function runRevealSequence() {
  clearSequenceTimeouts();
  if (state.loopTimer) clearInterval(state.loopTimer);

  state.phase = 'CLOSED';
  state.timeLeft = 0;
  updateClockUI();

  if (Object.values(state.mySymbolBets).some(v => v > 0) || Object.keys(state.myComboBets).length > 0) {
    state.lastSymbolBets = { ...state.mySymbolBets };
    state.lastComboBets = JSON.parse(JSON.stringify(state.myComboBets));
  }

  showRibbon('closed', 1600);

  scheduleSeq(() => {
    state.phase = 'SHAKING';
    const stage = document.getElementById('bowlRevealStage');
    const plate = document.getElementById('goldGreekPlate');
    const bowl = document.getElementById('invertedBowl');
    plate?.classList.remove('pre-open-wobble');
    bowl?.classList.remove('lifting-up', 'tilted-open');
    bowl?.classList.add('shaking');
    document.querySelectorAll('.iso-die').forEach(d => d.classList.remove('revealed', 'rolling-settle'));
    stage?.classList.add('active');

    const rolled = [
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
    ];

    document.getElementById('isoDieTop').innerHTML = `<img class="iso-die-img" src="${getIsometricDieSrc(rolled[0].id)}" alt="${rolled[0].en}" draggable="false" />`;
    document.getElementById('isoDieLeft').innerHTML = `<img class="iso-die-img" src="${getIsometricDieSrc(rolled[1].id)}" alt="${rolled[1].en}" draggable="false" />`;
    document.getElementById('isoDieRight').innerHTML = `<img class="iso-die-img" src="${getIsometricDieSrc(rolled[2].id)}" alt="${rolled[2].en}" draggable="false" />`;

    let shakeStep = 0;
    sfx.shake(1);
    state.shakeSoundInterval = setInterval(() => {
      shakeStep += 1;
      const intensity = shakeStep > 8 ? 0.55 : 1;
      sfx.shake(intensity);
    }, 115);

    scheduleSeq(() => {
      if (state.shakeSoundInterval) {
        clearInterval(state.shakeSoundInterval);
        state.shakeSoundInterval = null;
      }

      // 1. ផ្អៀងផ្អងចានទាំងមូលបន្តិចមុនពេលបើក
      bowl?.classList.remove('shaking');
      plate?.classList.remove('pre-open-wobble');
      void plate?.offsetWidth;
      plate?.classList.add('pre-open-wobble');

      // 2. បើកគម្របចាន + គ្រាប់ខ្លាឃ្លោករមៀលច្បាស់
      scheduleSeq(() => {
        plate?.classList.remove('pre-open-wobble');
        bowl?.classList.add('lifting-up');
        document.querySelectorAll('.iso-die').forEach(d => {
          d.classList.remove('rolling-settle');
          void d.offsetWidth;
          d.classList.add('rolling-settle');
        });
        sfx.reveal();

        scheduleSeq(() => {
          bowl?.classList.remove('lifting-up');
          bowl?.classList.add('tilted-open');
          document.querySelectorAll('.iso-die').forEach(d => d.classList.add('revealed'));

          state.rollHistory.unshift(rolled.map(r => r.id));
          if (state.rollHistory.length > 15) state.rollHistory.pop();
          renderHistoryUI();

          scheduleSeq(() => {
            state.phase = 'REVEAL';
            document.querySelectorAll('.main-tile, .combo-cell').forEach(el => {
              el.classList.add('board-revealing');
            });

            const rolledIds = new Set(rolled.map(r => r.id));
            const counts = {};
            rolled.forEach(r => {
              counts[r.id] = (counts[r.id] || 0) + 1;
              document.getElementById(`mainTile_${r.id}`)?.classList.add('is-winner');
            });

            document.querySelectorAll('.combo-cell').forEach(cell => {
              const [a, b] = (cell.dataset.pair || '').split(',');
              if (rolledIds.has(a) && rolledIds.has(b)) {
                cell.classList.add('is-winner');
              }
            });

            const userAvatar = document.getElementById('dockUserAvatar');
            let totalWin = 0;
            Object.entries(counts).forEach(([symId, matchCount]) => {
              const bet = state.mySymbolBets[symId] || 0;
              if (bet > 0) {
                const winAmt = bet + (bet * matchCount);
                totalWin += winAmt;
                flyChip(document.getElementById(`mainTile_${symId}`), userAvatar, 5000, {
                  count: 8,
                  stagger: 50,
                  duration: 720,
                  scatter: 10,
                  onCollect: () => pulseAvatarCollect(userAvatar)
                });
              }
            });

            Object.entries(state.myComboBets).forEach(([comboKey, entry]) => {
              const [a, b] = entry.pair;
              if (rolledIds.has(a) && rolledIds.has(b)) {
                const winAmt = entry.amount * 6;
                totalWin += winAmt;
                const [prefix, idxStr] = comboKey.split('_');
                flyChip(document.getElementById(`comboCell_${prefix}_${idxStr}_0`), userAvatar, 10000, {
                  count: 8,
                  stagger: 50,
                  duration: 720,
                  scatter: 10,
                  onCollect: () => pulseAvatarCollect(userAvatar)
                });
              }
            });

            if (totalWin > 0) {
              state.userBalance += totalWin;
              spawnFloatPopup(userAvatar, totalWin);
            }

            let roundHasWinner = totalWin > 0;
            getAllTablePlayers().forEach(player => {
              let botWin = 0;
              const botAvatar = player.elCard?.querySelector('.hex-avatar') || player.elCard;
              Object.entries(player.bets || {}).forEach(([symId, amount]) => {
                const matches = counts[symId] || 0;
                if (matches > 0) {
                  botWin += amount * (matches + 1);
                  flyChip(document.getElementById(`mainTile_${symId}`), botAvatar, 5000, {
                    count: 8,
                    stagger: 50,
                    duration: 720,
                    scatter: 10,
                    onCollect: () => pulseAvatarCollect(botAvatar)
                  });
                }
              });
              Object.entries(player.comboBets || {}).forEach(([comboKey, entry]) => {
                const [a, b] = entry.pair;
                if (rolledIds.has(a) && rolledIds.has(b)) {
                  botWin += entry.amount * 6;
                  const [prefix, idxStr] = comboKey.split('_');
                  flyChip(document.getElementById(`comboCell_${prefix}_${idxStr}_0`), botAvatar, 5000, {
                    count: 8,
                    stagger: 50,
                    duration: 720,
                    scatter: 10,
                    onCollect: () => pulseAvatarCollect(botAvatar)
                  });
                }
              });
              if (botWin > 0) {
                roundHasWinner = true;
                player.balance += botWin;
                player.totalWon = (player.totalWon || 0) + botWin;
                spawnFloatPopup(botAvatar, botWin);
              }
            });

            if (roundHasWinner) sfx.winner();
            updateBalancesUI();
            updateTopWinnerChampion();

            scheduleSeq(() => {
              startBettingRound();
            }, 4200);
          }, 600);
        }, 420);
      }, 650);
    }, 1450);
  }, 1600);
}

function runRevealSequence() {
  clearSequenceTimeouts();
  if (state.loopTimer) clearInterval(state.loopTimer);

  state.phase = 'CLOSED';
  state.timeLeft = 0;
  updateClockUI();

  if (Object.values(state.mySymbolBets).some(v => v > 0) || Object.keys(state.myComboBets).length > 0) {
    state.lastSymbolBets = { ...state.mySymbolBets };
    state.lastComboBets = JSON.parse(JSON.stringify(state.myComboBets));
  }

  showRibbon('closed', 1600);

  scheduleSeq(() => {
    state.phase = 'SHAKING';
    const stage = document.getElementById('bowlRevealStage');
    const plate = document.getElementById('goldGreekPlate');
    const bowl = document.getElementById('invertedBowl');
    bowl?.classList.remove('pre-open-wobble', 'lifting-up', 'tilted-open', 'closing');
    plate?.classList.remove('moving-right');
    plate?.classList.remove('pre-open-wobble', 'shaking');
    plate?.classList.add('shaking');
    bowl?.classList.add('shaking');
    stage?.classList.add('active');

    const rolled = [
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
    ];

    document.getElementById('isoDieTop').innerHTML = `<img class="iso-die-img" src="${getIsometricDieSrc(rolled[0].id)}" alt="${rolled[0].en}" draggable="false" />`;
    document.getElementById('isoDieLeft').innerHTML = `<img class="iso-die-img" src="${getIsometricDieSrc(rolled[1].id)}" alt="${rolled[1].en}" draggable="false" />`;
    document.getElementById('isoDieRight').innerHTML = `<img class="iso-die-img" src="${getIsometricDieSrc(rolled[2].id)}" alt="${rolled[2].en}" draggable="false" />`;

    let shakeStep = 0;
    sfx.shake(1);
    state.shakeSoundInterval = setInterval(() => {
      shakeStep += 1;
      const intensity = shakeStep > 8 ? 0.55 : 1;
      sfx.shake(intensity);
    }, 115);

    scheduleSeq(() => {
      if (state.shakeSoundInterval) {
        clearInterval(state.shakeSoundInterval);
        state.shakeSoundInterval = null;
      }

      // ផ្អៀងផ្អងចានបន្តិចមុនពេលបើក
      bowl?.classList.remove('shaking', 'lifting-up', 'tilted-open', 'pre-open-wobble');
      plate?.classList.remove('shaking', 'pre-open-wobble');
      void bowl?.offsetWidth;
      void plate?.offsetWidth;
      bowl?.classList.add('pre-open-wobble');
      plate?.classList.add('pre-open-wobble');

      scheduleSeq(() => {
        bowl?.classList.remove('pre-open-wobble');
        plate?.classList.remove('pre-open-wobble');
        bowl?.classList.add('lifting-up');
        document.querySelectorAll('.iso-die').forEach(d => {
          d.classList.remove('rolling-settle');
          void d.offsetWidth;
          d.classList.add('rolling-settle');
        });
        sfx.reveal();

        scheduleSeq(() => {
          bowl?.classList.remove('lifting-up');
          bowl?.classList.add('tilted-open');

          // Leave the dice visible for two seconds, then close the bowl and
          // slide it off to the right before the next betting round.
          scheduleSeq(() => {
            bowl?.classList.remove('tilted-open');
            bowl?.classList.add('closing');
            scheduleSeq(() => {
              plate?.classList.add('moving-right');
            }, 460);
          }, 2000);

          document.querySelectorAll('.iso-die').forEach(d => {
            d.classList.add('revealed');
          });

          state.rollHistory.unshift(rolled.map(r => r.id));
          if (state.rollHistory.length > 15) state.rollHistory.pop();
          renderHistoryUI();

          scheduleSeq(() => {
            state.phase = 'REVEAL';
            document.querySelectorAll('.main-tile, .combo-cell').forEach(el => {
              el.classList.add('board-revealing');
            });

            const rolledIds = new Set(rolled.map(r => r.id));
            const counts = {};
            rolled.forEach(r => {
              counts[r.id] = (counts[r.id] || 0) + 1;
              document.getElementById(`mainTile_${r.id}`)?.classList.add('is-winner');
            });

            document.querySelectorAll('.combo-cell').forEach(cell => {
              const [a, b] = (cell.dataset.pair || '').split(',');
              if (rolledIds.has(a) && rolledIds.has(b)) {
                cell.classList.add('is-winner');
              }
            });

            // Run three winner blinks after the bowl has left, then pay players.
            scheduleSeq(() => {
            const userAvatar = document.getElementById('dockUserAvatar');
            let payoutFlightCount = 0;
            let payoutDispatchComplete = false;
            const launchPayoutChip = (fromEl, toEl, amount, options) => {
              const fromRect = fromEl?.getBoundingClientRect();
              const toRect = toEl?.getBoundingClientRect();
              if (!fromRect?.width || !toRect?.width) return;

              payoutFlightCount += 1;
              flyChip(fromEl, toEl, amount, {
                ...options,
                onCollect: () => {
                  options.onCollect?.();
                  payoutFlightCount -= 1;
                  if (payoutDispatchComplete && payoutFlightCount === 0) clearBoardBetDisplays();
                }
              });
            };
            let totalWin = 0;
            Object.entries(counts).forEach(([symId, matchCount]) => {
              const bet = state.mySymbolBets[symId] || 0;
              if (bet > 0) {
                const winAmt = bet + (bet * matchCount);
                totalWin += winAmt;
                launchPayoutChip(document.getElementById(`mainTile_${symId}`), userAvatar, 5000, {
                  count: 8,
                  stagger: 50,
                  duration: 720,
                  scatter: 10,
                  onCollect: () => pulseAvatarCollect(userAvatar)
                });
              }
            });

            Object.entries(state.myComboBets).forEach(([comboKey, entry]) => {
              const [a, b] = entry.pair;
              if (rolledIds.has(a) && rolledIds.has(b)) {
                const winAmt = entry.amount * 6;
                totalWin += winAmt;
                const [prefix, idxStr] = comboKey.split('_');
                launchPayoutChip(document.getElementById(`comboCell_${prefix}_${idxStr}_0`), userAvatar, 10000, {
                  count: 8,
                  stagger: 50,
                  duration: 720,
                  scatter: 10,
                  onCollect: () => pulseAvatarCollect(userAvatar)
                });
              }
            });

            if (totalWin > 0) {
              state.userBalance += totalWin;
              spawnFloatPopup(userAvatar, totalWin);
            }

            let roundHasWinner = totalWin > 0;
            getAllTablePlayers().forEach(player => {
              let botWin = 0;
              const botAvatar = player.elCard?.querySelector('.hex-avatar') || player.elCard;
              Object.entries(player.bets || {}).forEach(([symId, amount]) => {
                const matches = counts[symId] || 0;
                if (matches > 0) {
                  botWin += amount * (matches + 1);
                  launchPayoutChip(document.getElementById(`mainTile_${symId}`), botAvatar, 5000, {
                    count: 8,
                    stagger: 50,
                    duration: 720,
                    scatter: 10,
                    onCollect: () => pulseAvatarCollect(botAvatar)
                  });
                }
              });
              Object.entries(player.comboBets || {}).forEach(([comboKey, entry]) => {
                const [a, b] = entry.pair;
                if (rolledIds.has(a) && rolledIds.has(b)) {
                  botWin += entry.amount * 6;
                  const [prefix, idxStr] = comboKey.split('_');
                  launchPayoutChip(document.getElementById(`comboCell_${prefix}_${idxStr}_0`), botAvatar, 5000, {
                    count: 8,
                    stagger: 50,
                    duration: 720,
                    scatter: 10,
                    onCollect: () => pulseAvatarCollect(botAvatar)
                  });
                }
              });
              if (botWin > 0) {
                roundHasWinner = true;
                player.balance += botWin;
                player.totalWon = (player.totalWon || 0) + botWin;
                spawnFloatPopup(botAvatar, botWin);
              }
            });

            if (roundHasWinner) sfx.winner();
            updateBalancesUI();
            updateTopWinnerChampion();

            // Remove bet chips as soon as every payout coin has arrived.
            payoutDispatchComplete = true;
            if (payoutFlightCount === 0) clearBoardBetDisplays();

            scheduleSeq(() => {
              startBettingRound();
            }, 4200);
            }, 2250);
          }, 3040);
        }, 500);
      }, 580);
    }, 1450);
  }, 1600);
}

window.addEventListener('DOMContentLoaded', async () => {
  const menuControl = document.querySelector('.menu-control');
  const menuDrawer = document.getElementById('menuDrawer');
  if (menuControl && menuDrawer) menuControl.append(menuDrawer);

  document.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button && !button.disabled && !button.matches('.kh-chip-btn')) sfx.click();
  }, true);

  const unlockAudioOnce = () => sfx.unlockAudio();
  const resumeBackgroundMusic = () => sfx.playMusic();
  // Start music as soon as the game is ready; mobile browsers may defer it until interaction.
  sfx.playMusic();
  document.addEventListener('pointerdown', unlockAudioOnce, { once: true });
  document.addEventListener('keydown', unlockAudioOnce, { once: true });
  document.addEventListener('pointerdown', resumeBackgroundMusic, { passive: true });
  document.addEventListener('keydown', resumeBackgroundMusic);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && sfx.hasUserInteracted) {
      sfx.playMusic();
    }
  });
  window.addEventListener('pageshow', () => {
    if (sfx.hasUserInteracted) sfx.playMusic();
  });

  const prompt = document.getElementById('orientationPrompt');
  const landscapeButton = document.getElementById('enableLandscapeBtn');
  const isSmallScreen = window.matchMedia('(max-width: 900px)').matches;
  if (isSmallScreen && window.matchMedia('(orientation: portrait)').matches && !sessionStorage.getItem('landscapePromptSeen')) {
    prompt.classList.add('visible');
  }
  landscapeButton.addEventListener('click', async () => {
    sessionStorage.setItem('landscapePromptSeen', 'true');
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
      if (screen.orientation?.lock) await screen.orientation.lock('landscape');
    } catch (_) {}
    prompt.classList.remove('visible');
  });

  await loadPlayerRoster();
  loadDiceManifest();
  initBoardAndUI();
  startBettingRound();
});
