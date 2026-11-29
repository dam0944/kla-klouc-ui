const ANIMAL_SVGS = {
  crab: `
        <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow">
          <path d="M22 52 L8 42 M20 62 L6 60 M24 72 L10 78 M78 52 L92 42 M80 62 L94 60 M76 72 L90 78" stroke="#7c2d12" stroke-width="5" stroke-linecap="round"/>
          <path d="M30 40 C14 28, 12 12, 28 14 C34 15, 34 24, 28 26 C35 26, 38 34, 34 40 Z" fill="#dc2626" stroke="#450a0a" stroke-width="3"/>
          <path d="M70 40 C86 28, 88 12, 72 14 C66 15, 66 24, 72 26 C65 26, 62 34, 66 40 Z" fill="#dc2626" stroke="#450a0a" stroke-width="3"/>
          <ellipse cx="50" cy="58" rx="28" ry="20" fill="#ea580c" stroke="#450a0a" stroke-width="3.5"/>
          <ellipse cx="50" cy="55" rx="20" ry="12" fill="#f97316"/>
          <circle cx="41" cy="40" r="4" fill="#ffffff" stroke="#450a0a" stroke-width="2"/>
          <circle cx="41" cy="40" r="2" fill="#000000"/>
          <circle cx="59" cy="40" r="4" fill="#ffffff" stroke="#450a0a" stroke-width="2"/>
          <circle cx="59" cy="40" r="2" fill="#000000"/>
        </svg>`,
  fish: `
        <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow">
          <polygon points="72,50 94,30 88,50 94,70" fill="#f97316" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/>
          <path d="M40 30 Q52 14 62 32 Z" fill="#fb923c" stroke="#7c2d12" stroke-width="2.5"/>
          <path d="M42 70 Q52 84 62 68 Z" fill="#fb923c" stroke="#7c2d12" stroke-width="2.5"/>
          <path d="M12 50 C24 26, 62 26, 76 50 C62 74, 24 74, 12 50 Z" fill="#fbbf24" stroke="#78350f" stroke-width="3.5"/>
          <path d="M36 42 Q42 50 36 58 M48 38 Q54 50 48 62 M60 42 Q66 50 60 58" stroke="#d97706" stroke-width="2.5" fill="none"/>
          <path d="M30 38 Q34 50 30 62" stroke="#78350f" stroke-width="2.5" fill="none"/>
          <circle cx="22" cy="46" r="4.5" fill="#ffffff" stroke="#000" stroke-width="2"/>
          <circle cx="21" cy="46" r="2" fill="#000000"/>
        </svg>`,
  gourd: `
        <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow">
          <path d="M50 18 Q54 8 62 10" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>
          <ellipse cx="40" cy="18" rx="9" ry="5" transform="rotate(-20 40 18)" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
          <circle cx="50" cy="34" r="15" fill="#f97316" stroke="#7c2d12" stroke-width="3.5"/>
          <circle cx="50" cy="66" r="24" fill="#ea580c" stroke="#7c2d12" stroke-width="3.5"/>
          <ellipse cx="50" cy="65" rx="17" ry="18" fill="#fb923c"/>
          <rect x="36" y="44" width="28" height="6" rx="3" fill="#dc2626" stroke="#450a0a" stroke-width="2"/>
          <path d="M46 47 L36 56 M54 47 L64 56" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`,
  tiger: `
        <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow">
          <circle cx="26" cy="26" r="10" fill="#f59e0b" stroke="#451a03" stroke-width="3"/>
          <circle cx="74" cy="26" r="10" fill="#f59e0b" stroke="#451a03" stroke-width="3"/>
          <ellipse cx="50" cy="52" rx="32" ry="28" fill="#fbbf24" stroke="#451a03" stroke-width="3.5"/>
          <path d="M40 30 L60 30 M43 36 L57 36 M50 26 L50 40" stroke="#1c1917" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M20 48 L30 50 M20 56 L30 56 M80 48 L70 50 M80 56 L70 56" stroke="#1c1917" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="38" cy="46" r="4.5" fill="#ffffff" stroke="#000" stroke-width="2"/>
          <circle cx="38" cy="46" r="2.2" fill="#000"/>
          <circle cx="62" cy="46" r="4.5" fill="#ffffff" stroke="#000" stroke-width="2"/>
          <circle cx="62" cy="46" r="2.2" fill="#000"/>
          <ellipse cx="50" cy="63" rx="14" ry="10" fill="#fef3c7"/>
          <polygon points="45,56 55,56 50,62" fill="#ec4899" stroke="#451a03" stroke-width="2"/>
          <path d="M43 66 Q50 72 57 66" stroke="#451a03" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        </svg>`,
  rooster: `
        <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow">
          <path d="M32 54 C12 36, 10 18, 26 24 C18 32, 24 44, 36 50 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.5"/>
          <path d="M30 58 C8 48, 6 32, 22 36 C16 44, 22 50, 34 54 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
          <path d="M32 56 C32 38, 62 36, 68 54 C72 68, 56 76, 42 74 C32 72, 32 64, 32 56 Z" fill="#f97316" stroke="#7c2d12" stroke-width="3"/>
          <path d="M56 26 C56 18, 62 18, 64 22 C66 16, 72 18, 70 26 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
          <polygon points="70,30 82,34 70,38" fill="#facc15" stroke="#713f12" stroke-width="2"/>
          <circle cx="68" cy="41" r="4" fill="#dc2626"/>
          <circle cx="63" cy="31" r="2.5" fill="#000000"/>
          <path d="M46 74 L46 86 M56 74 L56 86" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
  prawn: `
        <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow">
          <path d="M26 32 Q10 16 14 10 M28 36 Q8 26 10 18" stroke="#15803d" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <path d="M26 34 C44 20, 76 28, 76 54 C76 72, 58 80, 44 76 L50 66 C60 66, 64 58, 62 48 C60 38, 44 36, 32 44 Z" fill="#22c55e" stroke="#14532d" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M46 27 L44 38 M60 32 L54 42 M70 46 L60 50 M68 62 L58 58" stroke="#14532d" stroke-width="2.5"/>
          <polygon points="44,76 30,84 36,72 28,68" fill="#4ade80" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="28" cy="36" r="3.5" fill="#000000"/>
        </svg>`,
};

const ANIMAL_IMAGES = {
  tiger: "./assets/animals/p-1.png",
  gourd: "./assets/animals/p-2.png",
  rooster: "./assets/animals/p-3.png",
  prawn: "./assets/animals/p-4.png",
  crab: "./assets/animals/p-5.png",
  fish: "./assets/animals/p-6.png",
};

/**
 * 2. GAME BOARD, CHIPS (1K, 2K, 5K, 10K, 50K), & 6-SEAT CONFIGURATION
 */
const GAME_CONFIG = {
  roundDuration: 15,
  symbols: [
    {
      key: "crab",
      km: "ក្ដាម",
      en: "Crab",
      basePayout: 1,
      tileClass: "tile-crab",
      badgeType: "gold",
      hotStar: false,
    },
    {
      key: "fish",
      km: "ត្រី",
      en: "Fish",
      basePayout: 2,
      tileClass: "tile-fish",
      badgeType: "red",
      hotStar: true,
    },
    {
      key: "gourd",
      km: "ឃ្លោក",
      en: "Gourd",
      basePayout: 2,
      tileClass: "tile-gourd",
      badgeType: "red",
      hotStar: true,
    },
    {
      key: "tiger",
      km: "ខ្លា",
      en: "Tiger",
      basePayout: 2,
      tileClass: "tile-tiger",
      badgeType: "red",
      hotStar: true,
    },
    {
      key: "rooster",
      km: "មាន់",
      en: "Rooster",
      basePayout: 1,
      tileClass: "tile-rooster",
      badgeType: "gold",
      hotStar: false,
    },
    {
      key: "prawn",
      km: "បង្កង",
      en: "Prawn",
      basePayout: 1,
      tileClass: "tile-prawn",
      badgeType: "gold",
      hotStar: false,
    },
  ],
  leftCombos: [
    {
      id: "combo_crab_gourd",
      symbols: ["crab", "gourd"],
      payout: 5,
      bgClass: "combo-green",
    },
    {
      id: "combo_crab_rooster",
      symbols: ["crab", "rooster"],
      payout: 10,
      bgClass: "combo-yellow",
    },
    {
      id: "combo_tiger_prawn",
      symbols: ["tiger", "prawn"],
      payout: 10,
      bgClass: "combo-blue",
    },
    {
      id: "combo_fish_tiger",
      symbols: ["fish", "tiger"],
      payout: 10,
      bgClass: "combo-orange",
    },
  ],
  rightCombos: [
    {
      id: "combo_gourd_rooster",
      symbols: ["gourd", "rooster"],
      payout: 10,
      bgClass: "combo-green",
    },
    {
      id: "combo_gourd_tiger",
      symbols: ["gourd", "tiger"],
      payout: 10,
      bgClass: "combo-yellow",
    },
    {
      id: "combo_fish_prawn",
      symbols: ["fish", "prawn"],
      payout: 10,
      bgClass: "combo-blue",
    },
    {
      id: "combo_crab_prawn",
      symbols: ["crab", "prawn"],
      payout: 10,
      bgClass: "combo-orange",
    },
  ],
  chips: [
    {
      value: 1000,
      short: "1K",
      km: "1K",
      ringColor: "#9ca3af",
      baseColor: "#ffffff",
    },
    {
      value: 2000,
      short: "2K",
      km: "2K",
      ringColor: "#dc2626",
      baseColor: "#ffffff",
    },
    {
      value: 3000,
      short: "3K",
      km: "3K",
      ringColor: "#f97316",
      baseColor: "#ffffff",
    },
    {
      value: 4000,
      short: "4K",
      km: "4K",
      ringColor: "#3b82f6",
      baseColor: "#ffffff",
    },
    {
      value: 5000,
      short: "5K",
      km: "5K",
      ringColor: "#facc15",
      baseColor: "#ffffff",
    },
    {
      value: 6000,
      short: "6K",
      km: "6K",
      ringColor: "#a855f7",
      baseColor: "#ffffff",
    },
    {
      value: 7000,
      short: "7K",
      km: "7K",
      ringColor: "#ec4899",
      baseColor: "#ffffff",
    },
    {
      value: 8000,
      short: "8K",
      km: "8K",
      ringColor: "#14b8a6",
      baseColor: "#ffffff",
    },
    {
      value: 9000,
      short: "9K",
      km: "9K",
      ringColor: "#18181b",
      baseColor: "#ffffff",
    },
    {
      value: 10000,
      short: "10K",
      km: "10K",
      ringColor: "#22c55e",
      baseColor: "#ffffff",
    },
  ],
  seats: [
    {
      id: "s1",
      occupied: true,
      name: "*jus**",
      balance: 118569.81,
      side: "left",
      style: "boy",
      avatar: "./assets/users/pf-1.png",
    },
    {
      id: "s2",
      occupied: true,
      name: "*pra**",
      balance: 111431.78,
      side: "left",
      style: "girl1",
      avatar: "./assets/users/pf-2.png",
    },
    {
      id: "s3",
      occupied: true,
      name: "*luk**",
      balance: 511347.12,
      side: "left",
      style: "boy2",
      avatar: "./assets/users/pf-3.png",
    },
    {
      id: "s4",
      occupied: true,
      name: "*aus**",
      balance: 224066.12,
      side: "right",
      style: "man",
      avatar: "./assets/users/pf-4.png",
    },
    {
      id: "s5",
      occupied: true,
      name: "*gin**",
      balance: 119302.64,
      side: "right",
      style: "girl3",
      avatar: "./assets/users/pf-6.png",
      hasStar: true,
    },
  ],
  tables: [
    { id: 1, name: "តុទី ១ (VIP ភ្នំពេញ)", players: 6, max: 6, minBet: "1K" },
    { id: 2, name: "តុទី ២ (សៀមរាប)", players: 4, max: 6, minBet: "1K" },
    { id: 3, name: "តុទី ៣ (បាត់ដំបង)", players: 5, max: 6, minBet: "2K" },
    { id: 4, name: "តុទី ៤ (កំពង់សោម)", players: 3, max: 6, minBet: "1K" },
  ],
};

/**
 * 3. WEB AUDIO SYNTHESIZED CASINO SOUND ENGINE
 */
const SoundEngine = {
  ctx: null,
  muted: false,
  unlockBound: false,
  rattleNoiseBuffer: null,
  init() {
    if (this.ctx) return this.ctx;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    try {
      this.ctx = new AudioContextClass();
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    } catch (error) {
      console.warn(
        "Web Audio is unavailable; the game will continue without sound.",
        error,
      );
      return null;
    }
  },
  bindUnlock() {
    if (this.unlockBound) return;
    this.unlockBound = true;
    document.addEventListener(
      "click",
      (event) => this.handleButtonClick(event),
      true,
    );
    const unlockFromGesture = () => {
      const context = this.init();
      if (context?.state === "suspended") context.resume().catch(() => {});
      document.removeEventListener("pointerdown", unlockFromGesture, true);
      document.removeEventListener("touchstart", unlockFromGesture, true);
      document.removeEventListener("keydown", unlockFromGesture, true);
    };
    document.addEventListener("pointerdown", unlockFromGesture, true);
    document.addEventListener("touchstart", unlockFromGesture, true);
    document.addEventListener("keydown", unlockFromGesture, true);
  },
  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted) {
      const context = this.init();
      if (context?.state === "suspended") context.resume().catch(() => {});
    }
    document.getElementById("sound-icon").textContent = this.muted
      ? "🔇"
      : "🔊";
    const soundIcon = document.getElementById("sound-icon");
    if (soundIcon)
      soundIcon.textContent = this.muted
        ? String.fromCodePoint(0x1f507)
        : String.fromCodePoint(0x1f50a);
  },
  playChipClick() {
    if (this.muted) return;
    if (!this.init()) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(980, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      1650,
      this.ctx.currentTime + 0.055,
    );
    gain.gain.setValueAtTime(0.16, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.065);
  },
  handleButtonClick(event) {
    const control = event.target.closest("button, [role='button'], [onclick]");
    if (!control) return;
    if (control.id === "sound-toggle-btn") {
      if (!this.muted) this.playButtonSound("toggle");
      return;
    }
    if (this.muted) return;

    if (control.matches(".ref-casino-chip")) {
      this.playChipClick();
    } else if (control.matches(".tile-cell, .combo-cell")) {
      this.playButtonSound("bet");
    } else if (control.matches(".dock-btn-clear")) {
      this.playButtonSound("clear");
    } else if (control.matches(".dock-btn-x2")) {
      this.playButtonSound("boost");
    } else if (
      control.matches(".dock-btn-repeat, #eye-toggle-btn")
    ) {
      this.playButtonSound("toggle");
    } else {
      this.playButtonSound("tap");
    }
  },
  playButtonSound(kind = "tap") {
    if (this.muted || !this.init()) return;
    const sounds = {
      tap: { from: 620, to: 430, duration: 0.055, volume: 0.055, wave: "sine" },
      bet: { from: 390, to: 185, duration: 0.09, volume: 0.085, wave: "triangle" },
      clear: { from: 520, to: 230, duration: 0.12, volume: 0.075, wave: "triangle" },
      boost: { from: 460, to: 860, duration: 0.1, volume: 0.07, wave: "sine" },
      toggle: { from: 540, to: 720, duration: 0.075, volume: 0.06, wave: "sine" },
    };
    const sound = sounds[kind] || sounds.tap;
    const context = this.ctx;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = sound.wave;
    oscillator.frequency.setValueAtTime(sound.from, now);
    oscillator.frequency.exponentialRampToValueAtTime(sound.to, now + sound.duration);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(sound.volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + sound.duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + sound.duration + 0.01);
  },
  playShakeRattle() {
    if (this.muted) return;
    if (!this.init()) return;
    const context = this.ctx;
    if (!this.rattleNoiseBuffer) {
      const sampleCount = Math.floor(context.sampleRate * 0.14);
      this.rattleNoiseBuffer = context.createBuffer(
        1,
        sampleCount,
        context.sampleRate,
      );
      const samples = this.rattleNoiseBuffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        samples[i] = Math.random() * 2 - 1;
      }
    }

    const startAt = context.currentTime + 0.015;
    const endAt = startAt + 1.75;
    let nextHitAt = startAt;
    while (nextHitAt < endAt) {
      const burstHits = 2 + Math.floor(Math.random() * 3);
      for (let hit = 0; hit < burstHits && nextHitAt < endAt; hit++) {
        const duration = 0.045 + Math.random() * 0.035;
        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const gain = context.createGain();
        source.buffer = this.rattleNoiseBuffer;
        source.playbackRate.value = 0.8 + Math.random() * 0.65;
        filter.type = "bandpass";
        filter.frequency.value = 850 + Math.random() * 1100;
        filter.Q.value = 0.7 + Math.random() * 0.8;
        gain.gain.setValueAtTime(0.001, nextHitAt);
        gain.gain.exponentialRampToValueAtTime(
          0.055 + Math.random() * 0.035,
          nextHitAt + 0.004,
        );
        gain.gain.exponentialRampToValueAtTime(0.001, nextHitAt + duration);
        source.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);
        source.start(nextHitAt, Math.random() * 0.025, duration);
        source.stop(nextHitAt + duration + 0.005);

        if (Math.random() < 0.7) {
          const thud = context.createOscillator();
          const thudGain = context.createGain();
          thud.type = "sine";
          thud.frequency.setValueAtTime(135 + Math.random() * 75, nextHitAt);
          thud.frequency.exponentialRampToValueAtTime(58, nextHitAt + 0.055);
          thudGain.gain.setValueAtTime(0.035, nextHitAt);
          thudGain.gain.exponentialRampToValueAtTime(0.001, nextHitAt + 0.06);
          thud.connect(thudGain);
          thudGain.connect(context.destination);
          thud.start(nextHitAt);
          thud.stop(nextHitAt + 0.065);
        }
        nextHitAt += 0.035 + Math.random() * 0.055;
      }
      nextHitAt += 0.07 + Math.random() * 0.13;
    }
  },
  playWinChime() {
    if (this.muted) return;
    if (!this.init()) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const t = this.ctx.currentTime + idx * 0.09;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.35);
    });
  },
};

/**
 * 4. CORE MULTIPLAYER GAME STATE & ROUND LOOP
 */
const GameEngine = {
  roundNumber: 74586967,
  phase: "BETTING",
  timeLeft: 15,
  selectedChip: 1000,
  autoPlay: true,
  userBalance: 999994,
  myBets: {},
  previousBets: {},
  tableBets: {},
  botBetsBySeat: {},
  history: [],
  timerInterval: null,
  lastRoundTickAt: 0,

  init() {
    SoundEngine.bindUnlock();
    this.seed60RoundHistory();
    this.renderRecentResultsStrip();
    this.renderSeats();
    this.renderBoard();
    this.renderStatsBar();
    this.renderChips();
    this.updateAutoPlayButton();
    this.updateHUDTotals();
    this.startRoundLoop();
  },

  seed60RoundHistory() {
    const keys = GAME_CONFIG.symbols.map((s) => s.key);
    this.history.push({
      round: "GB74586967",
      dice: ["crab", "gourd", "prawn"],
    });
    for (let i = 1; i < 60; i++) {
      this.history.push({
        round: "GB" + (74586967 - i),
        dice: [
          keys[Math.floor(Math.random() * keys.length)],
          keys[Math.floor(Math.random() * keys.length)],
          keys[Math.floor(Math.random() * keys.length)],
        ],
      });
    }
  },

  renderRecentResultsStrip() {
    const container = document.getElementById("recent-results-strip");
    const latest = this.history[0];
    container.innerHTML = latest.dice
      .map((sym) => {
        const label =
          GAME_CONFIG.symbols.find((symbol) => symbol.key === sym)?.km || "";
        return `
          <div class="recent-result-picture-frame w-6 h-6 sm:w-7 sm:h-7 rounded bg-white border border-amber-500 flex items-center justify-center shadow-sm">
            <img class="recent-result-picture" src="${ANIMAL_IMAGES[sym]}" alt="${label}" />
          </div>
        `;
      })
      .join("");
  },

  formatMoney(num) {
    return Number(num || 0).toLocaleString("en-US", {
      minimumFractionDigits: num % 1 !== 0 ? 2 : 0,
      maximumFractionDigits: 2,
    });
  },

  formatShortK(num) {
    if (num >= 1000) return num / 1000 + "K";
    return String(num);
  },

  showToast(msg) {
    const el = document.getElementById("toast-banner");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
  },

  getPermutationImagePath(dice) {
    const order = ["rooster", "gourd", "crab", "tiger", "fish", "prawn"];
    let id = 0;
    for (const top of order) {
      for (const left of order) {
        if (left === top) continue;
        for (const right of order) {
          if (right === top || right === left) continue;
          id++;
          if (top === dice[0] && left === dice[1] && right === dice[2]) {
            const filename = `${String(id).padStart(3, "0")}_top-${top}_left-${left}_right-${right}.png`;
            return `./assets/dice_permutations/${filename}`;
          }
        }
      }
    }
    return "./assets/dice_permutations/000_blank_die.png";
  },

  /* Left & Right Multiplayer Seats (Max 6 Players Total) */
  buildSeatAvatarSVG(s) {
    if (s.style === "girl1") {
      return `
            <svg viewBox="0 0 80 80" class="w-full h-full">
              <defs>
                <radialGradient id="bg-${s.id}" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stop-color="#fffef5"/>
                  <stop offset="75%" stop-color="#f5e7b2"/>
                  <stop offset="100%" stop-color="#dfca82"/>
                </radialGradient>
              </defs>
              <rect width="80" height="80" fill="url(#bg-${s.id})"/>
              <path d="M16 74 C13 48, 17 14, 40 12 C63 14, 67 48, 64 74 Z" fill="#0f1e4a"/>
              <path d="M21 72 C19 46, 23 18, 40 16 C57 18, 61 46, 59 72 Z" fill="#1d3578"/>
              <rect x="34" y="52" width="12" height="14" rx="4" fill="#fed7aa"/>
              <path d="M24 78 C25 65, 55 65, 56 78 Z" fill="#172038"/>
              <path d="M26 35 C26 23, 54 23, 54 35 C54 49, 47 57, 40 57 C33 57, 26 49, 26 35 Z" fill="#ffedd5"/>
              <ellipse cx="31" cy="44" rx="3.5" ry="2" fill="#fda4af" opacity="0.55"/>
              <ellipse cx="49" cy="44" rx="3.5" ry="2" fill="#fda4af" opacity="0.55"/>
              <path d="M29 35 Q33 33 37 35" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
              <path d="M43 35 Q47 33 51 35" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
              <ellipse cx="33" cy="39" rx="3" ry="2.2" fill="#271710"/>
              <circle cx="32.2" cy="38.2" r="0.9" fill="#ffffff"/>
              <ellipse cx="47" cy="39" rx="3" ry="2.2" fill="#271710"/>
              <circle cx="46.2" cy="38.2" r="0.9" fill="#ffffff"/>
              <path d="M39.5 42 L38.8 45.5 L40.5 46" stroke="#d99b78" stroke-width="1.3" fill="none" stroke-linecap="round"/>
              <path d="M36.5 50.5 Q40 49 43.5 50.5 Q40 52.8 36.5 50.5 Z" fill="#f43f5e"/>
              <path d="M43 66 L47 54 C47.8 52, 50 52.5, 49.3 55 L46.5 64 L52 57 C53 55.8, 54.8 56.8, 53.8 58.6 L47 69 Z" fill="#fed7aa" stroke="#e5a97c" stroke-width="0.9"/>
              <path d="M23 36 C22 18, 58 18, 57 36 C54 27, 49 25, 45 31 C42 25, 37 25, 34 31 C30 25, 26 27, 23 36 Z" fill="#172b66"/>
              <path d="M27 25 C33 19, 47 19, 53 25" stroke="#60a5fa" stroke-width="1.5" fill="none" opacity="0.65" stroke-linecap="round"/>
            </svg>
          `;
    }

    if (s.style === "man") {
      return `
            <svg viewBox="0 0 80 80" class="w-full h-full">
              <rect width="80" height="80" fill="#f5ecc4"/>
              <path d="M22 78 C24 60, 62 60, 65 78 Z" fill="#eab308" stroke="#854d0e" stroke-width="1.5"/>
              <path d="M36 62 L44 78 L52 62 Z" fill="#ffffff"/>
              <rect x="37" y="50" width="12" height="14" rx="4" fill="#f6c29f"/>
              <path d="M29 34 C29 21, 57 21, 57 34 C57 48, 50 56, 43 56 C36 56, 29 48, 29 34 Z" fill="#fed7aa"/>
              <path d="M33 32 Q37 29 41 32" stroke="#18181b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
              <path d="M46 32 Q50 29 54 32" stroke="#18181b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
              <ellipse cx="37" cy="36" rx="3" ry="2.5" fill="#1e293b"/>
              <circle cx="36.2" cy="35.2" r="1" fill="#ffffff"/>
              <ellipse cx="50" cy="36" rx="3" ry="2.5" fill="#1e293b"/>
              <circle cx="49.2" cy="35.2" r="1" fill="#ffffff"/>
              <path d="M36 45 Q43 47 51 44 C50 50, 38 51, 36 45 Z" fill="#ffffff" stroke="#7c2d12" stroke-width="1.4"/>
              <line x1="37" y1="47" x2="50" y2="46.5" stroke="#cbd5e1" stroke-width="0.9"/>
              <path d="M16 41 L28 36 C30 35, 31 37, 29 38 L21 43 L26 46 C27 48, 25 50, 23 49 L16 45 Z" fill="#fed7aa" stroke="#d99b78" stroke-width="1.1"/>
              <path d="M27 34 C25 16, 42 10, 56 15 C62 18, 63 29, 59 37 C58 27, 52 24, 46 27 C42 22, 34 24, 27 34 Z" fill="#18181b"/>
            </svg>
          `;
    }

    if (s.style === "girl3") {
      return `
            <svg viewBox="0 0 80 80" class="w-full h-full">
              <rect width="80" height="80" fill="#eef6c8"/>
              <path d="M20 78 C22 60, 58 60, 60 78 Z" fill="#f43f5e" stroke="#be123c" stroke-width="1.4"/>
              <path d="M32 62 L40 74 L48 62 Z" fill="#fde047"/>
              <rect x="35" y="50" width="10" height="14" rx="4" fill="#ffedd5"/>
              <path d="M27 34 C27 21, 55 21, 55 34 C55 48, 48 56, 41 56 C34 56, 27 48, 27 34 Z" fill="#ffedd5"/>
              <ellipse cx="35" cy="36" rx="3.2" ry="2.5" fill="#1d4ed8"/>
              <circle cx="34.2" cy="35.2" r="1" fill="#ffffff"/>
              <ellipse cx="48" cy="36" rx="3.2" ry="2.5" fill="#1d4ed8"/>
              <circle cx="47.2" cy="35.2" r="1" fill="#ffffff"/>
              <path d="M37 45 Q41 49 46 45 C44 48, 39 48, 37 45 Z" fill="#fb7185" stroke="#be123c" stroke-width="1.2"/>
              <circle cx="26" cy="46" r="2.5" fill="#facc15" stroke="#a16207" stroke-width="1"/>
              <circle cx="55" cy="46" r="2.5" fill="#facc15" stroke="#a16207" stroke-width="1"/>
              <path d="M25 35 C24 16, 56 16, 56 35 C52 24, 30 24, 25 35 Z" fill="#271710"/>
              <path d="M29 19 L34 12 L40 17 L46 12 L51 19 Z" fill="#facc15" stroke="#a16207" stroke-width="1.2"/>
            </svg>
          `;
    }

    return `
          <svg viewBox="0 0 80 80" class="w-full h-full">
            <rect width="80" height="80" fill="#f7ecc2"/>
            <circle cx="40" cy="33" r="15" fill="#ffedd5"/>
            <path d="M22 33 C22 15, 58 15, 58 33 C53 25, 27 25, 22 33 Z" fill="${s.hair}"/>
            <ellipse cx="34" cy="34" rx="2.4" ry="2.2" fill="#1e293b"/>
            <circle cx="33.3" cy="33.3" r="0.8" fill="#ffffff"/>
            <ellipse cx="46" cy="34" rx="2.4" ry="2.2" fill="#1e293b"/>
            <circle cx="45.3" cy="33.3" r="0.8" fill="#ffffff"/>
            <path d="M36 42 Q40 45 44 42" stroke="#e11d48" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <path d="M20 76 C21 54, 59 54, 60 76 Z" fill="${s.shirt}"/>
          </svg>
        `;
  },

  renderSeats() {
    const leftRail = document.getElementById("left-players-rail");
    const rightRail = document.getElementById("right-players-rail");

    const occupiedOthers = GAME_CONFIG.seats.filter((s) => s.occupied).length;
    const totalInRoom = occupiedOthers + 1;
    document.getElementById("seat-count-badge").textContent =
      `${totalInRoom}/6`;

    const createSeatHTML = (s) => {
      if (!s.occupied) {
        return `
          <button id="seat-${s.id}" onclick="GameEngine.fillEmptySeat('${s.id}')" class="flex flex-col items-center group cursor-pointer w-full" title="ចុចដើម្បីអញ្ជើញអ្នកលេង ឬចូលកៅអីនេះ">
                <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-amber-100/75 border-2 border-dashed border-amber-700 flex flex-col items-center justify-center text-amber-900 shadow-sm group-hover:scale-105 transition">
                  <span class="text-base sm:text-lg font-black leading-none">+</span>
                  <span class="text-[8px] font-extrabold">ចូលលេង</span>
                </div>
                <span class="seat-username-text mt-0.5 text-[10px] sm:text-[11px] font-extrabold leading-tight">
                  ទំនេរ
                </span>
                <div class="seat-balance-pill px-2 py-0.5 mt-0.5">
                  <span class="gold-metallic-balance text-[9px] sm:text-[10px] font-black block leading-none">+ 0.00</span>
                </div>
              </button>
            `;
      }

      const starBadge = s.hasStar
        ? `<span class="hot-star-badge absolute -top-1 -left-0.5 z-10">☆</span>`
        : "";

      return `
            <div id="seat-${s.id}" class="flex flex-col items-center relative w-full">
              <div class="relative">
                ${starBadge}
                <div class="seat-portrait-ring w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden flex items-center justify-center">
                  ${s.avatar ? `<img src="${s.avatar}" alt="${s.name} profile" class="h-full w-full object-cover object-top" />` : this.buildSeatAvatarSVG(s)}
                </div>
              </div>
              <div class="seat-username-text mt-0.5 text-[10px] sm:text-[11px] font-extrabold leading-tight text-center truncate max-w-full">
                ${s.name}
              </div>
              <div class="seat-balance-pill px-2 sm:px-2.5 py-0.5 mt-0.5 shadow">
                <div id="bal-${s.id}" class="gold-metallic-balance text-[9px] sm:text-[11px] font-black leading-none tracking-tight whitespace-nowrap">
                  ${this.formatMoney(s.balance)}៛
                </div>
              </div>
            </div>
          `;
    };

    leftRail.innerHTML = GAME_CONFIG.seats
      .filter((s) => s.side === "left")
      .map(createSeatHTML)
      .join("");

    const timerBlockHTML = `
          <div id="countdown-badge" class="flex flex-col items-center justify-center shrink-0">
          <span id="phase-label-en" class="text-[10px] sm:text-xs font-black text-[#49b835] tracking-wide leading-none mb-1 drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">កំពុងភ្នាល់</span>
            <div class="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
              <div class="countdown-betting-face absolute inset-0 flex items-center justify-center">
                <svg class="w-full h-full -rotate-90 drop-shadow" viewBox="0 0 40 40" aria-hidden="true">
                  <circle cx="20" cy="20" r="13.5" fill="#46ba38" stroke="#2d7a22" stroke-width="1.5"></circle>
                  <circle id="timer-progress-ring" cx="20" cy="20" r="17" fill="none" stroke="#65f538" stroke-width="3.2"
                    stroke-dasharray="106.8" stroke-dashoffset="0" stroke-linecap="round"></circle>
                </svg>
                <span id="countdown-seconds" class="absolute text-base sm:text-lg font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">${this.timeLeft}</span>
              </div>
              <svg class="countdown-opening-clock hidden absolute inset-0 w-full h-full drop-shadow" viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="20" r="17.5" fill="#fff8df" fill-opacity="0.78" stroke="#fffdf2" stroke-opacity="0.65" stroke-width="1.2"></circle>
                <path d="M20 8.5 V20 L12.5 15.8" fill="none" stroke="#796f5c" stroke-opacity="0.72" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path>
                <circle cx="20" cy="20" r="1.1" fill="#796f5c" fill-opacity="0.72"></circle>
              </svg>
            </div>
            <span id="phase-label-km" class="hidden">កំពុងចាក់</span>
          </div>
        `;

    const eyeButtonHTML = `
          <button onclick="GameEngine.toggleHideOtherChips()" id="eye-toggle-btn" class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-b from-[#b88c60] via-[#966c44] to-[#734f2d] border-2 border-[#f7e7ce] shadow-[0_3px_6px_rgba(40,20,4,0.45),inset_0_1px_1px_rgba(255,255,255,0.5)] flex items-center justify-center cursor-pointer hover:brightness-105 active:translate-y-0.5 shrink-0" title="បង្ហាញ ឬលាក់កាក់ភ្នាល់លើតុ">
            <svg viewBox="0 0 36 24" class="w-6 h-4 sm:w-7 sm:h-5" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 13 C8 5, 28 5, 33 13 C28 21, 8 21, 3 13 Z"/>
              <circle cx="18" cy="13" r="4.5" fill="#ffffff"/>
              <circle cx="19.3" cy="12" r="1.8" fill="#734f2d" stroke="none"/>
              <line x1="18" y1="5.5" x2="18" y2="2.5"/>
              <line x1="11.5" y1="7" x2="9.5" y2="4.2"/>
              <line x1="24.5" y1="7" x2="26.5" y2="4.2"/>
            </svg>
          </button>
        `;

    rightRail.innerHTML =
      timerBlockHTML +
      GAME_CONFIG.seats
        .filter((s) => s.side === "right")
        .map(createSeatHTML)
        .join("");
    const headerViewToggle = document.getElementById("header-view-toggle");
    if (headerViewToggle) headerViewToggle.innerHTML = eyeButtonHTML;
  },

  hideOtherChips: false,
  toggleHideOtherChips() {
    this.hideOtherChips = !this.hideOtherChips;
    document.getElementById("eye-toggle-btn").style.opacity = this
      .hideOtherChips
      ? "0.55"
      : "1";
    Object.keys(this.tableBets).forEach((slotId) =>
      this.updateTileChipStack(slotId),
    );
    this.showToast(
      this.hideOtherChips
        ? "បានលាក់កាក់ភ្នាល់របស់អ្នកលេងផ្សេង"
        : "បានបង្ហាញកាក់ភ្នាល់ទាំងអស់",
    );
  },

  fillEmptySeat(seatId) {
    const seat = GAME_CONFIG.seats.find((s) => s.id === seatId);
    if (!seat || seat.occupied) return;
    seat.occupied = true;
    seat.balance = 120000 + Math.floor(Math.random() * 250000);
    this.renderSeats();
    this.showToast(`អ្នកលេង ${seat.name} បានចូលរួមតុហើយ (៦/៦ នាក់)`);
  },

  /* 3. Main Board (Center 2x3 Symbols + Left & Right Combo Columns) */
  renderBoard() {
    const leftCol = document.getElementById("left-combo-col");
    leftCol.innerHTML = GAME_CONFIG.leftCombos
      .map((c) => this.buildComboTileHTML(c))
      .join("");

    const centerGrid = document.getElementById("center-animals-grid");
    centerGrid.innerHTML = GAME_CONFIG.symbols
      .map((s) => this.buildMainTileHTML(s))
      .join("");

    const rightCol = document.getElementById("right-combo-col");
    rightCol.innerHTML = GAME_CONFIG.rightCombos
      .map((c) => this.buildComboTileHTML(c))
      .join("");
  },

  buildMainTileHTML(s) {
    const starHTML = s.hotStar
      ? `<span class="hot-star-badge" title="សត្វចេញញឹកញាប់"></span>`
      : `<span></span>`;
    const animalVisual = `<div class="animal-card-art-layer"><img src="${ANIMAL_IMAGES[s.key]}" alt="${s.km}" class="animal-card-art" /></div>`;

    return `
          <div id="tile-${s.key}" onclick="GameEngine.placeUserBet('${s.key}')" class="tile-cell ${s.tileClass} p-1.5 sm:p-2 flex flex-col justify-between">
            <div class="flex items-start justify-between z-10 pointer-events-none">
              ${starHTML}
              <span class="text-xs sm:text-base font-black text-stone-900 bg-white/85 px-1.5 py-0.5 rounded border border-amber-500 shadow-sm">
                ${s.km}
              </span>
            </div>

            ${animalVisual}

            <div id="bet-indicator-${s.key}" class="z-10 flex items-center justify-center min-h-[24px] pointer-events-none"></div>
          </div>
        `;
  },

  buildComboTileHTML(c) {
    const visibleComboSymbols = c.symbols;
    const comboAnimals = `<div class="combo-pair-picture">${visibleComboSymbols
      .map((key) => {
        const label =
          GAME_CONFIG.symbols.find((symbol) => symbol.key === key)?.km || "";
        return `<div class="combo-pair-half"><img src="${ANIMAL_IMAGES[key]}" alt="${label}" /></div>`;
      })
      .join("")}</div>`;

    return `
          <div id="tile-${c.id}" onclick="GameEngine.placeUserBet('${c.id}')" class="combo-cell ${c.bgClass} px-1 py-0.5 flex flex-col items-center justify-center">
            <div class="flex items-center justify-center gap-1 w-full min-h-0 pointer-events-none">
              ${comboAnimals}
            </div>
            <div id="bet-indicator-${c.id}" class="relative z-10 min-h-[16px] flex items-center justify-center pointer-events-none"></div>
          </div>
        `;
  },

  updateTileChipStack(slotId) {
    const indicator = document.getElementById("bet-indicator-" + slotId);
    if (!indicator) return;
    const total = this.tableBets[slotId] || 0;
    const mine = this.myBets[slotId] || 0;
    const displayAmt = this.hideOtherChips ? mine : total;

    if (displayAmt <= 0) {
      indicator.innerHTML = "";
      return;
    }

    const displayedValue = this.formatShortK(mine > 0 ? mine : displayAmt);
    indicator.innerHTML = `
          <div class="tile-mybet-pill flex items-center justify-center px-1 py-0.5">
            <div class="chip-stack-wrap bet-chip-wrap">
              <div class="stack-disc"><span>${displayedValue}</span></div>
            </div>
          </div>
        `;
  },

  renderStatsBar() {
    const counts = {
      crab: 0,
      fish: 0,
      gourd: 0,
      tiger: 0,
      rooster: 0,
      prawn: 0,
    };
    let totalDice = 0;
    this.history.slice(0, 60).forEach((r) => {
      r.dice.forEach((d) => {
        if (counts[d] !== undefined) {
          counts[d]++;
          totalDice++;
        }
      });
    });

    const container = document.getElementById("stats-bar-items");
    container.innerHTML = GAME_CONFIG.symbols
      .filter((s) => s.key !== "tiger")
      .map((s) => {
        const pct =
          totalDice > 0 ? Math.round((counts[s.key] / totalDice) * 100) : 17;
        const isHot = pct >= 20;
        return `
            <div class="flex items-center gap-1">
              <div class="stats-animal-picture-frame"><img class="stats-animal-picture" src="${ANIMAL_IMAGES[s.key]}" alt="${s.km}" /></div>
              <span class="text-[10px] sm:text-xs font-black ${isHot ? "text-red-600" : "text-stone-800"}">${pct}%</span>
            </div>
          `;
      })
      .join("");
  },

  /* 4. Selectable Casino Chips (1K, 2K, 5K, 10K, 50K) */
  renderChips() {
    const rack = document.getElementById("chip-rack");
    rack.innerHTML = GAME_CONFIG.chips
      .map((c, idx) => {
        const isSelected = this.selectedChip === c.value;
        const conicPattern = `conic-gradient(
            from -15deg,
            #899197 0deg 15deg, #f7f6f2 15deg 30deg,
            #899197 30deg 45deg, #f7f6f2 45deg 60deg,
            #899197 60deg 75deg, #f7f6f2 75deg 90deg,
            #899197 90deg 105deg, #f7f6f2 105deg 120deg,
            #899197 120deg 135deg, #f7f6f2 135deg 150deg,
            #899197 150deg 165deg, #f7f6f2 165deg 180deg,
            #899197 180deg 195deg, #f7f6f2 195deg 210deg,
            #899197 210deg 225deg, #f7f6f2 225deg 240deg,
            #899197 240deg 255deg, #f7f6f2 255deg 270deg,
            #899197 270deg 285deg, #f7f6f2 285deg 300deg,
            #899197 300deg 315deg, #f7f6f2 315deg 330deg,
            #899197 330deg 345deg, #f7f6f2 345deg 360deg
          )`;

        return `
            <button type="button"
              role="radio"
              aria-checked="${isSelected}"
              onclick="GameEngine.selectChip(${c.value})"
              style="background: ${conicPattern}; --chip-ring: ${c.ringColor}; z-index: ${idx + 1};"
              class="ref-casino-chip w-[52px] h-[52px] sm:w-[64px] sm:h-[64px] ${isSelected ? "chip-active" : ""}"
              title="${c.short} (${c.km})">
              <span class="chip-center-disc">
                <span class="text-xs sm:text-base font-black text-stone-900 leading-none tracking-tight">${c.short}</span>
                <span class="text-[7px] sm:text-[9px] font-extrabold text-stone-700 leading-none mt-0.5">${c.km}</span>
              </span>
            </button>
          `;
      })
      .join("");
  },

  selectChip(val) {
    this.selectedChip = val;
    this.renderChips();
  },

  updateHUDTotals() {
    document.getElementById("user-balance-display").textContent =
      this.formatMoney(this.userBalance) + "៛";
    const playerWagered = Object.values(this.myBets).reduce((a, b) => a + b, 0);
    document.getElementById("player-total-bet").textContent =
      this.formatMoney(playerWagered) + "៛";
  },

  /* Flying Chip Animation (Web Animations API) */
  animateChipFlight(
    sourceEl,
    targetEl,
    chipColor = "#dc2626",
    label = "5K",
    onArrive = null,
  ) {
    if (!sourceEl || !targetEl) return;
    const fxLayer = document.getElementById("fx-layer");
    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = targetEl.getBoundingClientRect();

    const token = document.createElement("div");
    token.className = "flying-chip-token fixed z-50";
    token.style.setProperty("--flying-chip-color", chipColor);
    token.textContent = label;
    fxLayer.appendChild(token);

    const startX = srcRect.left + srcRect.width / 2 - 12;
    const startY = srcRect.top + srcRect.height / 2 - 12;
    const endX =
      dstRect.left + dstRect.width / 2 - 12 + (Math.random() - 0.5) * 18;
    const endY =
      dstRect.top + dstRect.height / 2 - 12 + (Math.random() - 0.5) * 14;
    const midX = (startX + endX) / 2;
    const distance = Math.hypot(endX - startX, endY - startY);
    const arcHeight = Math.max(12, Math.min(30, distance * 0.13));
    const midY = Math.min(startY, endY) - arcHeight;

    const finishFlight = () => {
      token.remove();
      if (onArrive) onArrive();
    };

    try {
      if (typeof token.animate === "function") {
        const anim = token.animate(
          [
            {
              transform: `translate3d(${startX}px, ${startY}px, 0) rotate(-7deg) scale(0.78)`,
              opacity: 0.9,
              easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
            },
            {
              transform: `translate3d(${midX}px, ${midY}px, 0) rotate(5deg) scale(1.14)`,
              opacity: 1,
              offset: 0.52,
              easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            },
            {
              transform: `translate3d(${endX}px, ${endY}px, 0) rotate(0deg) scale(0.84)`,
              opacity: 0.96,
            },
          ],
          {
            duration: 500,
            fill: "forwards",
          },
        );
        anim.onfinish = finishFlight;
        return;
      }
    } catch (error) {
      console.warn(
        "Chip animation API failed; using a simple transition.",
        error,
      );
    }

    token.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(-7deg) scale(0.78)`;
    fxLayer.appendChild(token);
    const startFallbackFlight = () => {
      token.style.transition =
        "transform 260ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 260ms ease";
      token.style.transform = `translate3d(${midX}px, ${midY}px, 0) rotate(5deg) scale(1.14)`;
      token.style.opacity = "1";
      setTimeout(() => {
        token.style.transition =
          "transform 240ms cubic-bezier(0.4, 0, 0.2, 1), opacity 240ms ease";
        token.style.transform = `translate3d(${endX}px, ${endY}px, 0) rotate(0deg) scale(0.84)`;
        token.style.opacity = "0.96";
      }, 260);
    };
    if (typeof requestAnimationFrame === "function")
      requestAnimationFrame(startFallbackFlight);
    else setTimeout(startFallbackFlight, 16);
    setTimeout(finishFlight, 520);
  },

  placeUserBet(slotId) {
    if (this.phase !== "BETTING") {
      this.showToast("សូមរង់ចាំជុំបន្ទាប់! កំពុងបើកលទ្ធផល...");
      return;
    }
    if (this.userBalance < this.selectedChip) {
      this.showToast("ទឹកប្រាក់មិនគ្រប់គ្រាន់! សូមបន្ថែមកាក់ក្នុងម៉ឺនុយ");
      return;
    }

    this.userBalance -= this.selectedChip;
    this.myBets[slotId] = (this.myBets[slotId] || 0) + this.selectedChip;
    this.tableBets[slotId] = (this.tableBets[slotId] || 0) + this.selectedChip;
    this.updateHUDTotals();

    const chipObj = GAME_CONFIG.chips.find(
      (c) => c.value === this.selectedChip,
    );
    const userEl = document.getElementById("user-profile-seat");
    const tileEl = document.getElementById("tile-" + slotId);

    this.animateChipFlight(
      userEl,
      tileEl,
      chipObj.ringColor,
      chipObj.short,
      () => {
        this.updateTileChipStack(slotId);
      },
    );
  },

  doubleBets() {
    if (this.phase !== "BETTING") return;
    const currentTotal = Object.values(this.myBets).reduce((a, b) => a + b, 0);
    if (currentTotal === 0) {
      this.showToast("សូមចាក់លើរូបសត្វជាមុនសិន!");
      return;
    }
    if (this.userBalance < currentTotal) {
      this.showToast("ទឹកប្រាក់មិនគ្រប់គ្រាន់សម្រាប់គុណ ២!");
      return;
    }

    Object.keys(this.myBets).forEach((slotId) => {
      const addAmt = this.myBets[slotId];
      this.userBalance -= addAmt;
      this.myBets[slotId] += addAmt;
      this.tableBets[slotId] = (this.tableBets[slotId] || 0) + addAmt;
      const userEl = document.getElementById("user-profile-seat");
      const tileEl = document.getElementById("tile-" + slotId);
      this.animateChipFlight(userEl, tileEl, "#7c3aed", "x2", () => {
        this.updateTileChipStack(slotId);
      });
    });
    this.updateHUDTotals();
  },

  repeatLastRound() {
    if (this.phase !== "BETTING") return;
    const entries = Object.entries(this.previousBets).filter(
      ([, amt]) => amt > 0,
    );
    if (entries.length === 0) {
      this.showToast("មិនមានការចាក់ពីជុំមុនទេ!");
      return;
    }
    const needed = entries.reduce((sum, [, amt]) => sum + amt, 0);
    if (this.userBalance < needed) {
      this.showToast("ទឹកប្រាក់មិនគ្រប់គ្រាន់សម្រាប់ការភ្នាល់ម្តងទៀត!");
      return;
    }

    entries.forEach(([slotId, amt]) => {
      this.userBalance -= amt;
      this.myBets[slotId] = (this.myBets[slotId] || 0) + amt;
      this.tableBets[slotId] = (this.tableBets[slotId] || 0) + amt;
      const userEl = document.getElementById("user-profile-seat");
      const tileEl = document.getElementById("tile-" + slotId);
      this.animateChipFlight(
        userEl,
        tileEl,
        "#16a34a",
        this.formatShortK(amt),
        () => {
          this.updateTileChipStack(slotId);
        },
      );
    });
    this.updateHUDTotals();
  },

  updateAutoPlayButton() {
    const button = document.getElementById("autoplay-toggle-btn");
    if (!button) return;
    button.classList.toggle("auto-play-active", this.autoPlay);
    button.setAttribute("aria-pressed", String(this.autoPlay));
    button.title = this.autoPlay
      ? "បិទការក្រឡុកស្វ័យប្រវត្តិ"
      : "បើកការក្រឡុកស្វ័យប្រវត្តិ";
  },

  toggleAutoPlay() {
    this.autoPlay = !this.autoPlay;
    this.updateAutoPlayButton();
    this.showToast(
      this.autoPlay
        ? "បានបើកការក្រឡុកស្វ័យប្រវត្តិ"
        : "បានផ្អាកការក្រឡុកស្វ័យប្រវត្តិ",
    );
    if (this.autoPlay && this.phase === "BETTING" && this.timeLeft <= 0) {
      this.enterOpeningPhase();
    }
  },

  clearMyBets() {
    if (this.phase !== "BETTING") return;
    const refund = Object.values(this.myBets).reduce((a, b) => a + b, 0);
    if (refund === 0) return;

    Object.keys(this.myBets).forEach((slotId) => {
      this.tableBets[slotId] = Math.max(
        0,
        (this.tableBets[slotId] || 0) - this.myBets[slotId],
      );
      delete this.myBets[slotId];
      this.updateTileChipStack(slotId);
    });
    this.userBalance += refund;
    this.updateHUDTotals();
    this.showToast("បានសម្អាតការចាក់របស់អ្នក");
  },

  simulateOtherPlayersBetting() {
    if (this.phase !== "BETTING" || this.timeLeft <= 2) return;
    const activeSeats = GAME_CONFIG.seats.filter((s) => s.occupied);
    if (activeSeats.length === 0) return;

    const allSlots = [
      ...GAME_CONFIG.symbols.map((s) => s.key),
      ...GAME_CONFIG.leftCombos.map((c) => c.id),
      ...GAME_CONFIG.rightCombos.map((c) => c.id),
    ];

    const burst = Math.random() > 0.45 ? 2 : 1;
    for (let i = 0; i < burst; i++) {
      const seat = activeSeats[Math.floor(Math.random() * activeSeats.length)];
      const slotId = allSlots[Math.floor(Math.random() * allSlots.length)];
      const chip = GAME_CONFIG.chips[Math.floor(Math.random() * 3)];

      if (seat.balance >= chip.value) {
        seat.balance -= chip.value;
        const balEl = document.getElementById("bal-" + seat.id);
        if (balEl) balEl.textContent = this.formatMoney(seat.balance) + "៛";

        this.tableBets[slotId] = (this.tableBets[slotId] || 0) + chip.value;
        this.botBetsBySeat[seat.id] = this.botBetsBySeat[seat.id] || {};
        this.botBetsBySeat[seat.id][slotId] =
          (this.botBetsBySeat[seat.id][slotId] || 0) + chip.value;

        const seatEl = document.getElementById("seat-" + seat.id);
        const tileEl = document.getElementById("tile-" + slotId);
        this.animateChipFlight(
          seatEl,
          tileEl,
          chip.ringColor,
          chip.short,
          () => {
            this.updateTileChipStack(slotId);
          },
        );
      }
    }
  },

  /* 5. Continuous Game Loop: PLACE BETS -> OPENING -> PAYOUT */
  startRoundLoop() {
    const circumference = 106.8;
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.lastRoundTickAt = Date.now();

    this.timerInterval = setInterval(() => {
      try {
        const now = Date.now();
        const elapsedSeconds = Math.floor((now - this.lastRoundTickAt) / 1000);
        if (elapsedSeconds < 1) return;
        this.lastRoundTickAt += elapsedSeconds * 1000;

        if (this.phase === "BETTING") {
          const previousTimeLeft = this.timeLeft;
          this.timeLeft = Math.max(0, this.timeLeft - elapsedSeconds);
          const secondsElapsed = previousTimeLeft - this.timeLeft;
          const secEl = document.getElementById("countdown-seconds");
          const ringEl = document.getElementById("timer-progress-ring");
          const phaseEnEl = document.getElementById("phase-label-en");
          if (secEl) secEl.textContent = this.timeLeft;

          const progressOffset =
            circumference * (1 - this.timeLeft / GAME_CONFIG.roundDuration);
          if (ringEl) ringEl.style.strokeDashoffset = progressOffset;

          if (this.timeLeft <= 4 && this.timeLeft > 0) {
            if (secEl) secEl.classList.add("text-amber-200");
            if (ringEl) ringEl.style.stroke = "#dc2626";
            if (phaseEnEl) {
              phaseEnEl.textContent = "បិទការភ្នាល់";
              phaseEnEl.className =
                "text-[10px] sm:text-xs font-black text-red-700 uppercase tracking-wide leading-none mb-1";
            }
          }

          if (this.timeLeft === 0 && !this.autoPlay && phaseEnEl) {
            phaseEnEl.textContent = "បានផ្អាក";
            phaseEnEl.className =
              "text-[10px] sm:text-xs font-black text-stone-600 uppercase tracking-wide leading-none mb-1";
          }

          if (secondsElapsed > 0) {
            try {
              this.simulateOtherPlayersBetting();
            } catch (error) {
              console.warn(
                "Bot bet animation failed; countdown continues.",
                error,
              );
            }
          }

          if (this.timeLeft <= 0 && this.autoPlay) {
            this.enterOpeningPhase();
          }
        }
      } catch (error) {
        console.error(
          "Round clock update failed; retrying on the next tick.",
          error,
        );
      }
    }, 250);
  },

  enterOpeningPhase() {
    this.phase = "OPENING";
    document.getElementById("countdown-badge")?.classList.add("is-opening");
    const phaseEnEl = document.getElementById("phase-label-en");
    if (phaseEnEl) {
      phaseEnEl.textContent = "កំពុងក្រឡុក";
      phaseEnEl.className =
        "text-[10px] sm:text-xs font-black text-red-700 uppercase tracking-wide leading-none mb-1";
    }
    const phaseKmEl = document.getElementById("phase-label-km");
    if (phaseKmEl) phaseKmEl.textContent = "កំពុងក្រឡុក";

    const topStage = document.getElementById("top-dealer-stage");
    const bambooLid = document.getElementById("top-bamboo-lid");
    const topDiceBox = document.getElementById("top-revealed-dice");
    const bowlDice = [1, 2, 3].map((number) =>
      document.getElementById(`bowl-die-${number}`),
    );

    topDiceBox?.classList.add("hidden");
    bowlDice.forEach((die) => {
      die?.classList.remove("is-result", "is-rolling");
    });
    const symbolKeys = GAME_CONFIG.symbols.map((symbol) => symbol.key);
    const rolled = Array.from({ length: 3 }, () =>
      symbolKeys[Math.floor(Math.random() * symbolKeys.length)],
    );
    bowlDice.forEach((die, index) => {
      const topSymbol = rolled[index];
      const sideSymbols = symbolKeys
        .filter((symbol) => symbol !== topSymbol)
        .sort(() => Math.random() - 0.5);
      die?.setAttribute(
        "href",
        this.getPermutationImagePath([topSymbol, sideSymbols[0], sideSymbols[1]]),
      );
      die?.classList.add("is-rolling");
    });
    if (bambooLid) {
      bambooLid.style.opacity = "0.82";
      bambooLid.style.transform = "translateY(0) scale(1)";
    }

    topStage?.classList.add("dealer-grabbing");
    setTimeout(() => {
      if (this.phase !== "OPENING") return;
      topStage?.classList.add("top-dealer-shaking");
      try {
        SoundEngine.playShakeRattle();
      } catch (error) {
        console.warn("Opening sound failed; continuing the round.", error);
      }
    }, 220);

    setTimeout(() => {
      topStage?.classList.remove("top-dealer-shaking");
      topStage?.classList.remove("dealer-grabbing");
      try {
        this.enterPayoutPhase(rolled);
      } catch (error) {
        console.error("Round payout failed; starting the next round.", error);
        this.startNextRound();
      }
    }, 2200);
  },

  enterPayoutPhase(rolled) {
    this.phase = "PAYOUT";
    const phaseEnEl = document.getElementById("phase-label-en");
    if (phaseEnEl) {
      phaseEnEl.textContent = "ទូទាត់ប្រាក់";
      phaseEnEl.className =
        "text-[10px] sm:text-xs font-black text-amber-800 uppercase tracking-wide leading-none mb-1";
    }
    document.getElementById("phase-label-km").textContent = "ទូទាត់ប្រាក់";

    const topDiceBox = document.getElementById("top-revealed-dice");
    const bambooLid = document.getElementById("top-bamboo-lid");
    const bowlDice = [1, 2, 3].map((number) =>
      document.getElementById(`bowl-die-${number}`),
    );
    bowlDice.forEach((die) => {
      die?.classList.remove("is-rolling");
      die?.classList.add("is-result");
    });
    topDiceBox.classList.add("hidden");
    bambooLid.style.transform = "translateY(-36px) scale(0.8)";
    bambooLid.style.opacity = "0";

    this.history.unshift({ round: "GB" + this.roundNumber, dice: rolled });
    if (this.history.length > 60) this.history.pop();
    this.renderRecentResultsStrip();
    this.renderStatsBar();

    const counts = {};
    rolled.forEach((s) => (counts[s] = (counts[s] || 0) + 1));

    const winningMultipliers = {};
    GAME_CONFIG.symbols.forEach((s) => {
      const hits = counts[s.key] || 0;
      if (hits > 0) {
        const profitMult = s.badgeType === "red" ? hits * 2 : hits * 1;
        winningMultipliers[s.key] = profitMult + 1;
        document.getElementById("tile-" + s.key)?.classList.add("tile-winner");
      }
    });

    [...GAME_CONFIG.leftCombos, ...GAME_CONFIG.rightCombos].forEach((c) => {
      if (counts[c.symbols[0]] >= 1 && counts[c.symbols[1]] >= 1) {
        winningMultipliers[c.id] = c.payout + 1;
        document.getElementById("tile-" + c.id)?.classList.add("tile-winner");
      }
    });

    const bankEl = document.getElementById("top-dealer-stage");

    Object.keys(this.tableBets).forEach((slotId) => {
      if (!winningMultipliers[slotId] && this.tableBets[slotId] > 0) {
        const tileEl = document.getElementById("tile-" + slotId);
        this.animateChipFlight(tileEl, bankEl, "#ef4444", "ចាញ់");
      }
    });

    setTimeout(() => {
      let userTotalReturn = 0;
      Object.keys(this.myBets).forEach((slotId) => {
        if (winningMultipliers[slotId]) {
          const ret = this.myBets[slotId] * winningMultipliers[slotId];
          userTotalReturn += ret;
          const tileEl = document.getElementById("tile-" + slotId);
          const userEl = document.getElementById("user-profile-seat");
          this.animateChipFlight(
            bankEl,
            userEl,
            "#eab308",
            "+" + this.formatShortK(ret),
          );
          this.animateChipFlight(tileEl, userEl, "#16a34a", "ឈ្នះ");
        }
      });

      if (userTotalReturn > 0) {
        SoundEngine.playWinChime();
        this.userBalance += userTotalReturn;
        this.updateHUDTotals();
        this.spawnFloatingWinText(
          "user-profile-seat",
          "+" + this.formatMoney(userTotalReturn) + "៛",
        );
      }

      GAME_CONFIG.seats.forEach((seat) => {
        if (!seat.occupied) return;
        const sBets = this.botBetsBySeat[seat.id] || {};
        let seatReturn = 0;
        Object.keys(sBets).forEach((slotId) => {
          if (winningMultipliers[slotId]) {
            seatReturn += sBets[slotId] * winningMultipliers[slotId];
          }
        });
        if (seatReturn > 0) {
          seat.balance += seatReturn;
          const balEl = document.getElementById("bal-" + seat.id);
          if (balEl) balEl.textContent = this.formatMoney(seat.balance) + "៛";
          const seatEl = document.getElementById("seat-" + seat.id);
          this.animateChipFlight(
            bankEl,
            seatEl,
            "#eab308",
            "+" + this.formatShortK(seatReturn),
          );
          this.spawnFloatingWinText(
            "seat-" + seat.id,
            "+" + this.formatMoney(seatReturn) + "៛",
          );
        }
      });
    }, 450);

    setTimeout(() => {
      this.startNextRound();
    }, 3800);
  },

  spawnFloatingWinText(targetId, text) {
    const target = document.getElementById(targetId);
    if (!target) return;
    const badge = document.createElement("div");
    badge.className = "win-float-text absolute -top-7 left-1/2 whitespace-nowrap z-40";
    badge.textContent = text;
    target.appendChild(badge);
    setTimeout(() => badge.remove(), 2400);
  },

  startNextRound() {
    document.getElementById("countdown-badge")?.classList.remove("is-opening");
    const topDiceBox = document.getElementById("top-revealed-dice");
    const bambooLid = document.getElementById("top-bamboo-lid");
    if (topDiceBox) topDiceBox.classList.add("hidden");
    if (bambooLid) {
      bambooLid.style.opacity = "1";
      bambooLid.style.transform = "translateY(0) scale(1)";
    }
    document
      .querySelectorAll(".tile-winner")
      .forEach((el) => el.classList.remove("tile-winner"));

    if (Object.values(this.myBets).some((v) => v > 0)) {
      this.previousBets = { ...this.myBets };
    }
    this.myBets = {};
    this.tableBets = {};
    this.botBetsBySeat = {};
    this.roundNumber++;
    document.getElementById("round-id-label").textContent =
      "#GB" + this.roundNumber;
    document
      .querySelectorAll('[id^="bet-indicator-"]')
      .forEach((el) => (el.innerHTML = ""));

    this.timeLeft = GAME_CONFIG.roundDuration;
    this.phase = "BETTING";

    const secEl = document.getElementById("countdown-seconds");
    const ringEl = document.getElementById("timer-progress-ring");
    if (secEl) {
      secEl.textContent = this.timeLeft;
      secEl.classList.remove("text-amber-200");
    }
    if (ringEl) {
      ringEl.style.stroke = "#65f538";
      ringEl.style.strokeDashoffset = "0";
    }

    const phaseEnEl = document.getElementById("phase-label-en");
    if (phaseEnEl) {
      phaseEnEl.textContent = "កំពុងភ្នាល់";
      phaseEnEl.className =
        "text-[10px] sm:text-xs font-black text-[#49b835] uppercase tracking-wide leading-none mb-1 drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]";
    }
    document.getElementById("phase-label-km").textContent = "កំពុងចាក់";
    this.updateHUDTotals();
    this.updateAutoPlayButton();
  },

  topUpDemoBalance() {
    this.userBalance += 500000;
    this.updateHUDTotals();
    closeMenuModal();
    this.showToast("បានបន្ថែម 500,000៛ ទៅក្នុងគណនីរបស់អ្នក!");
  },
};

/**
 * 6. TABLE SWITCHER, MENU & EXTENDED HISTORY DRAWER CONTROLS
 */
function openTableModal() {
  const modal = document.getElementById("table-modal");
  const grid = document.getElementById("table-list-grid");
  grid.innerHTML = GAME_CONFIG.tables
    .map((t) => {
      const isFull = t.players >= t.max;
      return `
          <div class="bg-stone-800 border-2 ${isFull ? "border-red-500" : "border-emerald-500"} rounded-xl p-3 flex items-center justify-between">
            <div>
              <div class="text-sm font-black text-white">${t.name}</div>
              <div class="text-xs text-stone-300">អ្នកលេង៖ <span class="font-bold text-amber-300">${t.players}/${t.max} នាក់</span> • ភ្នាល់អប្បបរមា ${t.minBet}៛</div>
            </div>
            <button onclick="switchTable(${t.id}, ${isFull})" class="btn-3d px-3 py-1.5 text-xs ${isFull ? "bg-red-800 text-red-200 cursor-not-allowed" : "bg-amber-400 text-stone-950 border-b-4 border-amber-700"}">
              ${isFull ? "ពេញ" : "ចូលតុ"}
            </button>
          </div>
        `;
    })
    .join("");
  modal.classList.remove("hidden");
}

function closeTableModal() {
  document.getElementById("table-modal").classList.add("hidden");
}

function openMenuModal() {
  document.getElementById("menu-modal").classList.remove("hidden");
}

function closeMenuModal() {
  document.getElementById("menu-modal").classList.add("hidden");
}

function switchTable(id, isFull) {
  if (isFull) {
    GameEngine.showToast("តុនេះពេញ ៦/៦ នាក់ហើយ! សូមរើសតុផ្សេង");
    return;
  }
  document.getElementById("current-table-num").textContent = id;
  closeTableModal();
  GameEngine.startNextRound();
  GameEngine.showToast("បានចូលរួមក្នុង តុទី " + id + " ជោគជ័យ!");
}

function createPrivateRoom() {
  const newId = Math.floor(100 + Math.random() * 899);
  document.getElementById("current-table-num").textContent = "VIP-" + newId;
  GAME_CONFIG.seats.forEach((s, idx) => {
    s.occupied = idx < 2;
  });
  GameEngine.renderSeats();
  closeTableModal();
  GameEngine.startNextRound();
  GameEngine.showToast("បានបង្កើតតុឯកជនលេខ " + newId + " (មានកៅអីទំនេរ)");
}

function toggleHistoryDrawer() {
  const drawer = document.getElementById("history-drawer");
  drawer.classList.toggle("hidden");
  if (!drawer.classList.contains("hidden")) {
    const list = document.getElementById("history-list-rows");
    list.innerHTML = GameEngine.history
      .slice(0, 15)
      .map(
        (item, idx) => `
          <div class="flex items-center justify-between bg-stone-800 px-2.5 py-1.5 rounded-lg border ${idx === 0 ? "border-amber-400" : "border-stone-700"}">
            <span class="text-[11px] font-bold text-stone-300">#${item.round}</span>
            <div class="flex items-center gap-1.5">
              ${item.dice
                .map((d) => {
                  const label =
                    GAME_CONFIG.symbols.find((symbol) => symbol.key === d)
                      ?.km || "";
                  return `<div class="history-result-picture-frame w-5 h-5 bg-amber-100 rounded"><img class="history-result-picture" src="${ANIMAL_IMAGES[d]}" alt="${label}" /></div>`;
                })
                .join("")}
            </div>
          </div>
        `,
      )
      .join("");
  }
}

async function requestLandscapeFullscreen() {
  const statusEl = document.getElementById("orientation-status");
  const showStatus = (message) => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.remove("hidden");
  };

  let fullscreenActive = Boolean(document.fullscreenElement);
  const requestFullscreen = document.documentElement?.requestFullscreen;
  if (!fullscreenActive && typeof requestFullscreen === "function") {
    try {
      await requestFullscreen.call(document.documentElement);
    } catch (error) {
      console.info("Fullscreen is unavailable in this browser.", error);
    }
  }

  const orientation = screen.orientation;
  if (typeof orientation?.lock === "function") {
    try {
      await orientation.lock("landscape");
      if (statusEl) statusEl.classList.add("hidden");
      return;
    } catch (error) {
      console.info("Orientation lock is unavailable in this browser.", error);
    }
  }

  showStatus(
    "កម្មវិធីរុករកនេះមិនអាចបង្វិលអេក្រង់ដោយស្វ័យប្រវត្តិបានទេ។ សូមបើកការបង្វិលស្វ័យប្រវត្តិ រួចបង្វិលទូរស័ព្ទផ្តេក។",
  );
}

window.onload = () => {
  GameEngine.init();
};
