import React, { useState, useEffect, useMemo } from 'react';
import {
  Car,
  Trophy,
  ShieldAlert,
  Lock,
  Unlock,
  Phone,
  PhoneCall,
  Volume2,
  VolumeX,
  Zap,
  Star,
  Flame,
  RefreshCw,
  LogOut,
  KeyRound,
  CheckCircle2,
  Sparkles,
  Crown,
  Sliders,
  Database,
  Play,
  X,
  Crosshair,
  Radio,
  Eye,
  Search
} from 'lucide-react';

// ============================================================================
// 1. SYNTHESIZED WEB AUDIO API SOUND ENGINE (ZERO EXTERNAL AUDIO FILES)
// ============================================================================
class ViceSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.radioTimer = null;
    this.radioStep = 0;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stopRadio();
    }
  }

  playChime(freqStart = 523.25, freqEnd = 783.99, duration = 0.14) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playConstellationArp(isGold = false) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = isGold
      ? [523.25, 659.25, 783.99, 1046.5, 1318.51]
      : [440, 554.37, 659.25, 830.61, 1108.73, 1318.51];

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1900, now + idx * 0.075);

      osc.frequency.setValueAtTime(freq, now + idx * 0.075);
      gain.gain.setValueAtTime(0.11, now + idx * 0.075);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + idx * 0.075);
      osc.stop(now + idx * 0.075 + 0.36);
    });
  }

  playPoliceSiren() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';

    osc.frequency.setValueAtTime(620, now);
    osc.frequency.linearRampToValueAtTime(980, now + 0.32);
    osc.frequency.linearRampToValueAtTime(620, now + 0.64);
    osc.frequency.linearRampToValueAtTime(980, now + 0.96);
    osc.frequency.linearRampToValueAtTime(620, now + 1.28);

    gain.gain.setValueAtTime(0.13, now);
    gain.gain.setValueAtTime(0.13, now + 1.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.32);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 1.35);
  }

  startRadio(station) {
    this.stopRadio();
    if (this.muted || !station || station === 'OFF') return;
    this.init();
    if (!this.ctx) return;

    const patterns = {
      'FLASH FM': [110, 110, 130.81, 146.83, 164.81, 146.83, 130.81, 98],
      'V-ROCK': [82.41, 82.41, 98, 82.41, 110, 98, 73.42, 82.41],
      'FEVER 105': [130.81, 164.81, 196, 220, 196, 164.81, 146.83, 130.81]
    };

    const seq = patterns[station] || patterns['FLASH FM'];
    this.radioStep = 0;

    const triggerStep = () => {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const freq = seq[this.radioStep % seq.length];
      this.radioStep += 1;

      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = station === 'V-ROCK' ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(station === 'FEVER 105' ? 950 : 720, now);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.2);
    };

    triggerStep();
    this.radioTimer = setInterval(triggerStep, 210);
  }

  stopRadio() {
    if (this.radioTimer) {
      clearInterval(this.radioTimer);
      this.radioTimer = null;
    }
  }

  playEngineRev() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(65, now);
    osc1.frequency.exponentialRampToValueAtTime(210, now + 0.28);
    osc1.frequency.exponentialRampToValueAtTime(110, now + 0.42);
    osc1.frequency.exponentialRampToValueAtTime(320, now + 0.85);
    osc1.frequency.exponentialRampToValueAtTime(85, now + 1.15);

    osc2.frequency.setValueAtTime(130, now);
    osc2.frequency.exponentialRampToValueAtTime(420, now + 0.28);
    osc2.frequency.exponentialRampToValueAtTime(220, now + 0.42);
    osc2.frequency.exponentialRampToValueAtTime(640, now + 0.85);
    osc2.frequency.exponentialRampToValueAtTime(170, now + 1.15);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.85);
    filter.frequency.exponentialRampToValueAtTime(400, now + 1.15);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.12);
    gain.gain.setValueAtTime(0.2, now + 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.18);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.2);
    osc2.stop(now + 1.2);
  }

  playNitroBoost() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.7;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(400, now);
    bandpass.frequency.exponentialRampToValueAtTime(3800, now + 0.65);
    bandpass.Q.value = 2.5;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.01, now);
    noiseGain.gain.linearRampToValueAtTime(0.24, now + 0.2);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.65);
    oscGain.gain.setValueAtTime(0.14, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);

    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);

    noise.start(now);
    osc.start(now);
    noise.stop(now + 0.7);
    osc.stop(now + 0.7);
  }

  playArmCharge() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [0, 0.34, 0.68].forEach((offset, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(920 + i * 240, now + offset);
      gain.gain.setValueAtTime(0.1, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.13);
    });
  }

  playVaultExplosion(isCrit = false) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const duration = isCrit ? 1.15 : 0.85;

    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.28));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isCrit ? 1400 : 950, now);
    filter.frequency.exponentialRampToValueAtTime(65, now + duration);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(isCrit ? 0.38 : 0.28, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(isCrit ? 145 : 110, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.55);
    subGain.gain.setValueAtTime(0.35, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);

    sub.connect(subGain);
    subGain.connect(this.ctx.destination);

    noise.start(now);
    sub.start(now);
    noise.stop(now + duration);
    sub.stop(now + 0.62);

    if (isCrit) {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const chordOsc = this.ctx.createOscillator();
        const chordGain = this.ctx.createGain();
        chordOsc.type = 'sawtooth';
        chordOsc.frequency.setValueAtTime(freq, now + idx * 0.055);
        chordGain.gain.setValueAtTime(0.11, now + idx * 0.055);
        chordGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.35);
        chordOsc.connect(chordGain);
        chordGain.connect(this.ctx.destination);
        chordOsc.start(now + idx * 0.055);
        chordOsc.stop(now + idx * 0.055 + 0.36);
      });
    }
  }

  playPayphoneRing() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(440, now);
    osc2.frequency.setValueAtTime(480, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.03);
    gain.gain.setValueAtTime(0.13, now + 0.38);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.42);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.54);
    gain.gain.setValueAtTime(0.13, now + 0.92);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.96);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.0);
    osc2.stop(now + 1.0);
  }
}

const soundEngine = new ViceSoundEngine();

// ============================================================================
// 2. CAMPAIGN DATA: ALL 24 JB HI-FI WA STORES, VAULT LOCKS & PAYPHONE HITS
// ============================================================================
const SHEET_ID = '1uih-mqj_7EzXvQDDh4zlMX-clOdwAw_zZPGFJQVtMc4';
const REGISTER_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent('Fleet Register')}`;
const SALES_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=230027`;

const INITIAL_FLEET = [
  { id: 'WA-01', name: 'Perth City', car: 'Infernus White V12', img: '/wa-01.png', carStyle: 'wedge', passcode: '1981', cutInTarget: 120000, fullTarget: 180000, currentSales: 221400 },
  { id: 'WA-02', name: 'Carousel', car: 'Cheetah Rosso GT', img: '/wa-02.png', carStyle: 'ferrari', passcode: '1982', cutInTarget: 115000, fullTarget: 175000, currentSales: 189000 },
  { id: 'WA-03', name: 'Karrinyup', car: 'Banshee Solar Yellow', img: '/wa-03.png', carStyle: 'ferrari', passcode: '1983', cutInTarget: 110000, fullTarget: 165000, currentSales: 171600 },
  { id: 'WA-04', name: 'Joondalup', car: 'Turismo Cyan Interceptor', img: '/wa-04.png', carStyle: 'lotus', passcode: '1984', cutInTarget: 105000, fullTarget: 160000, currentSales: 147200 },
  { id: 'WA-05', name: 'Booragoon (Garden City)', car: 'Stinger Cobalt Pantera', img: '/wa-05.png', carStyle: 'lotus', passcode: '1985', cutInTarget: 105000, fullTarget: 155000, currentSales: 158100 },
  { id: 'WA-06', name: 'Midland', car: 'Vice Neon Countach', img: '/wa-06.png', carStyle: 'wedge', passcode: '1986', cutInTarget: 95000, fullTarget: 145000, currentSales: 181250 },
  { id: 'WA-07', name: 'Morley Galleria', car: 'Sunset Blaze Diablo', img: '/wa-07.png', carStyle: 'wedge', passcode: '1987', cutInTarget: 95000, fullTarget: 140000, currentSales: 112000 },
  { id: 'WA-08', name: 'Innaloo', car: 'Midnight Ultraviolet V12', img: '/wa-08.png', carStyle: 'wedge', passcode: '1988', cutInTarget: 90000, fullTarget: 135000, currentSales: 137700 },
  { id: 'WA-09', name: 'Cockburn Gateway', car: 'Ocean Drive Mint Esprit', img: '/wa-09.png', carStyle: 'lotus', passcode: '1989', cutInTarget: 90000, fullTarget: 135000, currentSales: 105300 },
  { id: 'WA-10', name: 'Mandurah', car: 'Silver Bullet Turbo', img: '/wa-10.png', carStyle: 'lotus', passcode: '1990', cutInTarget: 85000, fullTarget: 130000, currentSales: 98800 },
  { id: 'WA-11', name: 'Rockingham', car: 'Star Island Amethyst GT', img: '/wa-11.png', carStyle: 'wedge', passcode: '1991', cutInTarget: 85000, fullTarget: 130000, currentSales: 132600 },
  { id: 'WA-12', name: 'Whitford City', car: 'Emerald Coast Lotus', img: '/wa-12.png', carStyle: 'lotus', passcode: '1992', cutInTarget: 80000, fullTarget: 125000, currentSales: 93750 },
  { id: 'WA-13', name: 'Belmont Forum', car: 'Copper Sunset Jalpa', img: '/wa-13.png', carStyle: 'wedge', passcode: '1993', cutInTarget: 75000, fullTarget: 115000, currentSales: 92000 },
  { id: 'WA-14', name: 'Cannington', car: 'Miami Sky Testarossa', img: '/wa-14.png', carStyle: 'ferrari', passcode: '1994', cutInTarget: 75000, fullTarget: 115000, currentSales: 116150 },
  { id: 'WA-15', name: 'Osborne Park', car: 'Cream & Coral Countach', img: '/wa-15.png', carStyle: 'wedge', passcode: '1995', cutInTarget: 75000, fullTarget: 110000, currentSales: 82500 },
  { id: 'WA-16', name: 'Myaree', car: 'Acid Lime Miura', img: '/wa-16.png', carStyle: 'stratos', passcode: '1996', cutInTarget: 70000, fullTarget: 105000, currentSales: 71400 },
  { id: 'WA-17', name: 'Claremont Quarter', car: 'Velvet Crimson Esprit', img: '/wa-17.png', carStyle: 'lotus', passcode: '1997', cutInTarget: 70000, fullTarget: 105000, currentSales: 128100 },
  { id: 'WA-18', name: 'Armadale', car: 'Comet Gold 959 Turbo', img: '/wa-18.png', carStyle: 'porsche', flipX: true, passcode: '1998', cutInTarget: 65000, fullTarget: 100000, currentSales: 56000 },
  { id: 'WA-19', name: 'Fremantle', car: 'Neon Orchid V12', img: '/wa-19.png', carStyle: 'wedge', passcode: '1999', cutInTarget: 65000, fullTarget: 100000, currentSales: 79000 },
  { id: 'WA-20', name: 'Baldivis', car: 'Gulf Midnight & Orange GT', img: '/wa-20.png', carStyle: 'wedge', passcode: '2001', cutInTarget: 60000, fullTarget: 95000, currentSales: 96900 },
  { id: 'WA-21', name: 'Ellenbrook', car: 'Flamingo Coral Testarossa', img: '/wa-21.png', carStyle: 'ferrari', passcode: '2002', cutInTarget: 60000, fullTarget: 95000, currentSales: 58900 },
  { id: 'WA-22', name: 'Bunbury', car: 'Chrome Phantom GT', img: '/wa-22.png', carStyle: 'lotus', passcode: '2003', cutInTarget: 55000, fullTarget: 85000, currentSales: 66300 },
  { id: 'WA-23', name: 'Albany', car: 'Teal Wave Interceptor', img: '/wa-23.png', carStyle: 'wedge', passcode: '2004', cutInTarget: 50000, fullTarget: 80000, currentSales: 44000 },
  { id: 'WA-24', name: 'Geraldton', car: 'Pacific Mist Lotus', img: '/wa-24.png', carStyle: 'lotus', passcode: '2005', cutInTarget: 50000, fullTarget: 80000, currentSales: 64800 }
];

const VAULT_MAX_HP = 60000;

const TOP5_FYF_SPLIT = [
  { rank: 1, label: '1ST PLACE', fyf: 450 },
  { rank: 2, label: '2ND PLACE', fyf: 350 },
  { rank: 3, label: '3RD PLACE', fyf: 250 },
  { rank: 4, label: '4TH PLACE', fyf: 200 },
  { rank: 5, label: '5TH PLACE', fyf: 150 }
];

const INITIAL_VAULT_LOCKS = [
  {
    id: 1,
    name: 'LOCK 01: OUTER PERIMETER GATE',
    thresholdMin: 40000,
    briefcasePrize: 'BRIEFCASE #1: $250 SAMSUNG MERCH DROP'
  },
  {
    id: 2,
    name: 'LOCK 02: BIOMETRIC LASER GRID',
    thresholdMin: 20000,
    briefcasePrize: 'BRIEFCASE #2: TM COFFEE & DONUTS RUN'
  },
  {
    id: 3,
    name: 'LOCK 03: STAR ISLAND MAIN VAULT',
    thresholdMin: 0,
    briefcasePrize: 'BRIEFCASE #3: UNLOCKS $1,400 FYF POOL!'
  }
];

const INITIAL_PAYPHONE_HITS = {
  1: {
    week: 1,
    codename: 'OPERATION: HOTLINE MIAMI',
    caller: 'UNKNOWN VOICE // OCEAN DRIVE PAYPHONE',
    target: 'First 5 WA crews to ignite Cut-In Target earn +2 Bonus Nitro Heist Charges for the Star Island Vault.',
    reward: '+2 NITRO CHARGES + $25K REP'
  },
  2: {
    week: 2,
    codename: 'OPERATION: TURBO SUNSET',
    caller: 'THE FIXER // STAR ISLAND PIER',
    target: 'Attach Galaxy Buds or Watch with 3+ Next-Gen S-Series units this week to double your crew Wanted Star progress.',
    reward: '2X WANTED MULTIPLIER + +1 NITRO'
  },
  3: {
    week: 3,
    codename: 'OPERATION: GOLD CHROME RUSH',
    caller: 'VICE SYNDICATE // DOWNTOWN BOOTH',
    target: 'Highest % growth from Friday to Sunday across WA unlocks Gold Chrome trim & +2 Bonus Nitro Charges.',
    reward: '+2 NITRO CHARGES + GOLD CHROME'
  },
  4: {
    week: 4,
    codename: 'OPERATION: FINAL GETAWAY',
    caller: 'BOSS // STAR ISLAND VAULT ROOF',
    target: 'All hands on deck before June 27: breach the remaining Star Island Vault HP to unlock the $1,400 FYF Top-5 Pool!',
    reward: '$1,400 FILL YOUR FRIDGE POOL'
  }
};

// ============================================================================
// 3. CUSTOM VISUAL COMPONENTS (BRAND LOGOS, FULL-SKY BACKDROP & SUPERCARS)
// ============================================================================
const BrandLogosBar = () => {
  const [samsungErr, setSamsungErr] = useState(false);
  const [jbErr, setJbErr] = useState(false);

  return (
    <div className="flex items-center gap-2 bg-[#1a0b30]/90 border border-white/15 px-3 py-1.5 rounded-full backdrop-blur-md">
      {!samsungErr ? (
        <img
          src="/samsung-logo.png"
          alt="Samsung"
          onError={() => setSamsungErr(true)}
          className="h-3.5 sm:h-4 w-auto object-contain"
        />
      ) : (
        <span className="font-vice text-base sm:text-lg tracking-wider text-white">SAMSUNG</span>
      )}
      <span className="text-[#ff2a85] font-bold text-xs">×</span>
      {!jbErr ? (
        <img
          src="/jbhifi-logo.png"
          alt="JB Hi-Fi"
          onError={() => setJbErr(true)}
          className="h-4 sm:h-5 w-auto object-contain rounded-[2px]"
        />
      ) : (
        <span className="font-vice text-base sm:text-lg tracking-wider text-[#ffcc00]">
          JB HI-FI WA
        </span>
      )}
    </div>
  );
};

const ViceCityBackdrop = ({
  nightVision = false,
  orionStep = 0,
  orionUnlocked = false,
  onOrionStarTap,
  onChopperTap,
  onSpeedboatTap,
  onBillboardTap,
  speedboatBoosted = false,
  shootingStarKey = 0,
  cheatCashRain = false
}) => {
  const orionBeltStars = [
    { id: 0, name: 'Alnitak', x: 22, y: 20 },
    { id: 1, name: 'Alnilam', x: 25.5, y: 18 },
    { id: 2, name: 'Mintaka', x: 29, y: 16 }
  ];
  const orionOuterStars = [
    { x: 16, y: 10 },
    { x: 33, y: 11 },
    { x: 19, y: 28 },
    { x: 35, y: 26 }
  ];

  return (
    <div
      className={`fixed inset-0 overflow-hidden z-0 transition-all duration-500 ${
        nightVision ? 'hue-rotate-[110deg] saturate-150 brightness-110' : ''
      }`}
    >
      {/* Full-Screen Hero Sunset Wallpaper Layer */}
      <img
        src="/hero-banner.png"
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-60 pointer-events-none"
      />

      {/* Deep Twilight Purple & Sunset Atmospheric Gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 4, 22, 0.80) 0%, rgba(18, 8, 34, 0.52) 42%, rgba(255, 42, 133, 0.16) 72%, rgba(11, 4, 22, 0.90) 100%)'
        }}
      />

      {/* Synthwave Striped Sunset Sun */}
      <svg
        className="absolute top-14 left-1/2 -translate-x-1/2 w-[340px] sm:w-[480px] opacity-35 pointer-events-none"
        viewBox="0 0 400 220"
        fill="none"
      >
        <defs>
          <linearGradient id="viceSun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffcc00" />
            <stop offset="50%" stopColor="#ff5e62" />
            <stop offset="100%" stopColor="#ff2a85" />
          </linearGradient>
          <mask id="sunStripes">
            <rect width="400" height="220" fill="white" />
            <rect y="115" width="400" height="4" fill="black" />
            <rect y="132" width="400" height="6" fill="black" />
            <rect y="150" width="400" height="8" fill="black" />
            <rect y="170" width="400" height="10" fill="black" />
            <rect y="192" width="400" height="14" fill="black" />
          </mask>
        </defs>
        <circle cx="200" cy="185" r="155" fill="url(#viceSun)" mask="url(#sunStripes)" />
      </svg>

      {/* Shooting Star Streak */}
      {shootingStarKey > 0 && (
        <div
          key={shootingStarKey}
          className="absolute top-16 left-16 w-32 h-[2px] bg-gradient-to-r from-transparent via-white to-[#ffcc00] rounded-full animate-shooting-star pointer-events-none z-10"
        />
      )}

      {/* Cheat Code Cash Rain Particles */}
      {cheatCashRain && (
        <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <span
              key={i}
              style={{ left: `${6 + i * 9.5}%`, animationDelay: `${i * 0.16}s` }}
              className="absolute -top-4 font-vice text-sm px-1.5 py-0.5 rounded bg-[#00f0ff] text-[#120822] animate-cash-fall shadow"
            >
              $1,400 FYF
            </span>
          ))}
        </div>
      )}

      {/* SINGLE ORION'S BELT CONSTELLATION IN THE FULL SKY */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {orionUnlocked && (
          <g stroke="#00f0ff" strokeWidth="0.22" strokeOpacity="0.65">
            <line x1="16" y1="10" x2="22" y2="20" />
            <line x1="33" y1="11" x2="29" y2="16" />
            <line x1="22" y1="20" x2="19" y2="28" />
            <line x1="29" y1="16" x2="35" y2="26" />
            <line x1="16" y1="10" x2="33" y2="11" />
            <line x1="19" y1="28" x2="35" y2="26" />
          </g>
        )}
        {orionStep >= 2 && (
          <line x1="22" y1="20" x2="25.5" y2="18" stroke="#ffcc00" strokeWidth="0.45" />
        )}
        {orionStep >= 3 && (
          <line x1="25.5" y1="18" x2="29" y2="16" stroke="#ffcc00" strokeWidth="0.45" />
        )}
      </svg>

      {orionOuterStars.map((st, idx) => (
        <span
          key={`orion-outer-${idx}`}
          style={{ left: `${st.x}%`, top: `${st.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-200/75 pointer-events-none z-10"
        />
      ))}

      {orionBeltStars.map((star) => {
        const lit = orionStep > star.id || orionUnlocked;
        return (
          <button
            key={`belt-${star.id}`}
            onClick={() => onOrionStarTap && onOrionStarTap(star.id)}
            style={{ left: `${star.x}%`, top: `${star.y}%` }}
            aria-label={`Orion Star ${star.name}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center z-10 cursor-pointer group"
          >
            <span
              className={`rounded-full transition-all ${
                lit
                  ? 'w-2.5 h-2.5 bg-[#ffcc00] shadow-[0_0_12px_#ffcc00]'
                  : 'w-2 h-2 bg-white/95 group-hover:scale-150 shadow-[0_0_8px_#00f0ff]'
              }`}
            />
          </button>
        );
      })}

      {/* SCENIC FLOATING & STATIC PROPS IN SKY, WATER & BOULEVARD */}
      {/* 1. VCPD Helicopter hovering mid-air above the downtown skyline */}
      <button
        onClick={() => onChopperTap && onChopperTap()}
        aria-label="Police Chopper"
        title="Tap Chopper for 5-Star Pursuit Siren"
        className="hidden md:block absolute top-[17%] right-[16%] z-10 animate-heli-hover cursor-pointer group opacity-90 hover:opacity-100 transition-opacity"
      >
        <img
          src="/chopper.png"
          alt="VCPD Chopper"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="h-9 lg:h-11 w-auto object-contain drop-shadow-[0_0_12px_rgba(0,240,255,0.65)] group-hover:scale-110 transition-transform"
        />
      </button>

      {/* 2. Speedboat gently bobbing on the bay water on the lower left */}
      <button
        onClick={() => onSpeedboatTap && onSpeedboatTap()}
        aria-label="Ocean Drive Speedboat"
        title="Tap Speedboat for Hydro-Boost"
        className={`hidden md:block absolute bottom-[18%] left-[12%] z-10 animate-boat-bob cursor-pointer opacity-90 hover:opacity-100 transition-all ${
          speedboatBoosted ? 'brightness-150 scale-110' : ''
        }`}
      >
        <img
          src="/speedboat.png"
          alt="Vice Speedboat"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="h-8 lg:h-10 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,240,255,0.6)] group-hover:scale-105 transition-transform"
        />
      </button>

      {/* 3. Galaxy Billboard mounted along the Ocean Drive boulevard on the lower right */}
      <button
        onClick={() => onBillboardTap && onBillboardTap()}
        aria-label="Galaxy Rooftop Billboard"
        title="Tap Billboard for Galaxy AI Night-Vision Shader"
        className="hidden md:block absolute bottom-[22%] right-[11%] z-10 cursor-pointer group opacity-90 hover:opacity-100 transition-opacity"
      >
        <img
          src="/billboard-galaxy.png"
          alt="Galaxy Billboard"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="h-12 lg:h-14 w-auto object-contain drop-shadow-[0_0_14px_rgba(255,42,133,0.75)] group-hover:scale-105 transition-transform"
        />
      </button>

      {/* Palm Tree Silhouettes Left & Right */}
      <svg
        className="absolute bottom-14 left-0 w-36 sm:w-56 h-60 opacity-40 text-[#080212] pointer-events-none"
        viewBox="0 0 200 260"
        fill="currentColor"
      >
        <path d="M32 260 C38 190, 48 130, 74 75 L84 79 C60 135, 52 192, 46 260 Z" />
        <path d="M78 78 C52 55, 22 62, 5 82 C25 74, 48 73, 74 84 Z" />
        <path d="M79 76 C65 42, 35 32, 12 40 C36 42, 58 53, 76 80 Z" />
        <path d="M81 76 C88 38, 118 28, 144 38 C118 40, 96 52, 83 80 Z" />
        <path d="M82 79 C112 58, 142 66, 162 88 C139 78, 114 76, 84 85 Z" />
        <path d="M80 82 C98 96, 114 116, 120 138 C108 118, 94 100, 78 86 Z" />
      </svg>

      <svg
        className="absolute bottom-14 right-0 w-36 sm:w-56 h-60 opacity-40 text-[#080212] scale-x-[-1] pointer-events-none"
        viewBox="0 0 200 260"
        fill="currentColor"
      >
        <path d="M32 260 C38 190, 48 130, 74 75 L84 79 C60 135, 52 192, 46 260 Z" />
        <path d="M78 78 C52 55, 22 62, 5 82 C25 74, 48 73, 74 84 Z" />
        <path d="M79 76 C65 42, 35 32, 12 40 C36 42, 58 53, 76 80 Z" />
        <path d="M81 76 C88 38, 118 28, 144 38 C118 40, 96 52, 83 80 Z" />
        <path d="M82 79 C112 58, 142 66, 162 88 C139 78, 114 76, 84 85 Z" />
        <path d="M80 82 C98 96, 114 116, 120 138 C108 118, 94 100, 78 86 Z" />
      </svg>

      {/* Perspective Synthwave Floor Grid */}
      <div
        className="absolute bottom-0 inset-x-0 h-36 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0, 240, 255, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 42, 133, 0.55) 1px, transparent 1px)',
          backgroundSize: '36px 18px',
          transform: 'perspective(260px) rotateX(62deg)',
          transformOrigin: 'bottom center'
        }}
      />
    </div>
  );
};

const SupercarVisual = ({
  imgSrc,
  flipX = false,
  styleType = 'wedge',
  cutInReached,
  stretchReached,
  size = 'card'
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const glowColor = stretchReached
    ? 'rgba(255, 204, 0, 0.72)'
    : cutInReached
    ? 'rgba(0, 240, 255, 0.68)'
    : 'rgba(255, 42, 133, 0.35)';

  const underglowBg = stretchReached
    ? 'radial-gradient(ellipse at center, rgba(255,204,0,0.65) 0%, transparent 72%)'
    : cutInReached
    ? 'radial-gradient(ellipse at center, rgba(0,240,255,0.65) 0%, transparent 72%)'
    : 'radial-gradient(ellipse at center, rgba(255,42,133,0.28) 0%, transparent 72%)';

  const heightClass = size === 'hero' ? 'h-20 sm:h-24' : 'h-14 sm:h-16';

  if (imgSrc && !imgFailed) {
    return (
      <div className={`relative w-full ${heightClass} flex items-center justify-center my-1`}>
        <div
          className="absolute bottom-0.5 w-4/5 h-3.5 rounded-full blur-[4px] transition-all duration-300"
          style={{ background: underglowBg }}
        />
        <img
          src={imgSrc}
          alt="Exotic Supercar"
          onError={() => setImgFailed(true)}
          className={`relative z-10 h-full w-auto max-w-full object-contain transition-transform duration-300 ${
            flipX ? 'scale-x-[-1]' : ''
          }`}
          style={{
            filter: `drop-shadow(0 4px 10px ${glowColor})`
          }}
        />
      </div>
    );
  }

  const strokeColor = stretchReached ? '#ffcc00' : cutInReached ? '#00f0ff' : '#ff2a85';

  return (
    <svg
      viewBox="0 0 160 56"
      className="w-full h-12 overflow-visible transition-all duration-300"
      style={{ filter: `drop-shadow(0 4px 10px ${glowColor})` }}
    >
      <ellipse
        cx="80"
        cy="47"
        rx="62"
        ry="4.5"
        fill={strokeColor}
        opacity={cutInReached || stretchReached ? 0.55 : 0.18}
      />
      {styleType === 'stratos' ? (
        <path
          d="M10 38 L20 26 L54 15 L96 16 L124 25 L150 31 L148 40 L12 40 Z"
          fill="#1b0d33"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ) : styleType === 'porsche' ? (
        <path
          d="M12 38 L18 24 L48 16 L90 16 L122 26 L148 31 L147 40 L12 40 Z"
          fill="#1b0d33"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M12 38 L22 28 L58 17 L102 17 L134 26 L150 32 L148 40 L12 40 Z"
          fill="#1b0d33"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      <path
        d="M56 20 L96 20 L114 27 L46 27 Z"
        fill={stretchReached ? '#ffcc00' : '#00f0ff'}
        fillOpacity="0.28"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path d="M14 27 L10 19 L24 19 L22 27" fill="none" stroke={strokeColor} strokeWidth="2" />
      <circle cx="38" cy="40" r="9.5" fill="#0b0416" stroke={strokeColor} strokeWidth="2.3" />
      <circle cx="38" cy="40" r="4" fill={strokeColor} />
      <circle cx="122" cy="40" r="9.5" fill="#0b0416" stroke={strokeColor} strokeWidth="2.3" />
      <circle cx="122" cy="40" r="4" fill={strokeColor} />
    </svg>
  );
};

// ============================================================================
// 4. CSV PARSER HELPER FOR GOOGLE SHEETS SYNC
// ============================================================================
function parseCSV(text) {
  const rows = [];
  let currentRow = [];
  let currentVal = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentVal += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      currentRow.push(currentVal.trim());
      currentVal = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      currentRow.push(currentVal.trim());
      if (currentRow.some((cell) => cell !== '')) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentVal = '';
    } else {
      currentVal += char;
    }
  }
  if (currentVal !== '' || currentRow.length > 0) {
    currentRow.push(currentVal.trim());
    if (currentRow.some((cell) => cell !== '')) {
      rows.push(currentRow);
    }
  }
  return rows;
}

function parseNumeric(val, fallback = 0) {
  if (val === undefined || val === null) return fallback;
  const cleaned = String(val).replace(/[^0-9.-]/g, '');
  const parsed = parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : fallback;
}

// ============================================================================
// 5. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const STORAGE_KEY = 'vice_city_hustle_wa_v3';

  const loadSavedState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const saved = useMemo(() => loadSavedState(), []);

  // Navigation & UI State
  const [enteredCity, setEnteredCity] = useState(saved?.enteredCity ?? false);
  const [activeTab, setActiveTab] = useState('fleet');
  const [muted, setMuted] = useState(false);

  // Fleet & Store State
  const [stores, setStores] = useState(saved?.stores ?? INITIAL_FLEET);
  const [loggedStoreId, setLoggedStoreId] = useState(saved?.loggedStoreId ?? null);
  const [searchQuery, setSearchQuery] = useState('');

  // Login Gate & Store Detail Modal State
  const [loginModalStore, setLoginModalStore] = useState(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [detailStoreId, setDetailStoreId] = useState(null);

  // Nitro Heist Charges Tracking
  const [bonusCharges, setBonusCharges] = useState(saved?.bonusCharges ?? {});
  const [spentCharges, setSpentCharges] = useState(saved?.spentCharges ?? {});
  const [dailyCheckIns, setDailyCheckIns] = useState(saved?.dailyCheckIns ?? {});

  // Star Island Vault Boss State (60,000 HP calibrated for May 3 - June 27)
  const [vaultHp, setVaultHp] = useState(saved?.vaultHp ?? VAULT_MAX_HP);
  const [plantedCharges, setPlantedCharges] = useState([]);
  const [lockBreakers, setLockBreakers] = useState(saved?.lockBreakers ?? {});
  const [battleLog, setBattleLog] = useState(
    saved?.battleLog ?? [
      {
        id: 'init-1',
        storeName: 'Perth City',
        car: 'Infernus White V12',
        lockName: 'OUTER PERIMETER GATE',
        damage: 200,
        isCrit: true,
        timestamp: '19:86'
      },
      {
        id: 'init-2',
        storeName: 'Midland',
        car: 'Vice Neon Countach',
        lockName: 'OUTER PERIMETER GATE',
        damage: 100,
        isCrit: false,
        timestamp: '19:85'
      }
    ]
  );

  // Floating combat text & shake
  const [floatingHits, setFloatingHits] = useState([]);
  const [vaultShaking, setVaultShaking] = useState(false);

  // Image fallback flags for Vault & Payphone PNGs
  const [vaultClosedErr, setVaultClosedErr] = useState(false);
  const [vaultOpenErr, setVaultOpenErr] = useState(false);
  const [payphoneImgErr, setPayphoneImgErr] = useState(false);
  const [c4ImgErr, setC4ImgErr] = useState(false);
  const [briefcaseImgErr, setBriefcaseImgErr] = useState(false);
  const [fixerImgErr, setFixerImgErr] = useState(false);

  // Landing & Sky Easter Eggs State
  const [orionStep, setOrionStep] = useState(0);
  const [orionUnlocked, setOrionUnlocked] = useState(false);
  const [chopperSirenActive, setChopperSirenActive] = useState(false);
  const [speedboatBoosted, setSpeedboatBoosted] = useState(false);
  const [nightVisionMode, setNightVisionMode] = useState(false);
  const [cheatTapCount, setCheatTapCount] = useState(0);
  const [cheatCashRain, setCheatCashRain] = useState(false);
  const [radioStation, setRadioStation] = useState('OFF');
  const [easterToast, setEasterToast] = useState('');
  const [shootingStarKey, setShootingStarKey] = useState(0);
  const [intelIndex, setIntelIndex] = useState(0);

  // Payphone Hits State
  const [activePayphoneWeek, setActivePayphoneWeek] = useState(saved?.activePayphoneWeek ?? 1);
  const [payphoneHits, setPayphoneHits] = useState(saved?.payphoneHits ?? INITIAL_PAYPHONE_HITS);
  const [payphoneModalOpen, setPayphoneModalOpen] = useState(false);
  const [payphoneUnread, setPayphoneUnread] = useState(true);

  // TM Admin Console State
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminPinError, setAdminPinError] = useState('');
  const [syncStatus, setSyncStatus] = useState({
    state: 'idle',
    message: 'Ready to sync with Google Sheets',
    lastSynced: saved?.lastSynced ?? null,
    rowsParsed: 0
  });
  const [adminGrantStoreId, setAdminGrantStoreId] = useState('WA-01');
  const [adminToast, setAdminToast] = useState('');

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          enteredCity,
          stores,
          loggedStoreId,
          bonusCharges,
          spentCharges,
          dailyCheckIns,
          vaultHp,
          lockBreakers,
          battleLog,
          activePayphoneWeek,
          payphoneHits,
          lastSynced: syncStatus.lastSynced
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    enteredCity,
    stores,
    loggedStoreId,
    bonusCharges,
    spentCharges,
    dailyCheckIns,
    vaultHp,
    lockBreakers,
    battleLog,
    activePayphoneWeek,
    payphoneHits,
    syncStatus.lastSynced
  ]);

  // Weekend Double-Heat Happy Hour Check (Sat & Sun 10am-4pm AWST)
  const isDoubleHeatActive = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const hr = now.getHours();
    return (day === 0 || day === 6) && hr >= 10 && hr < 16;
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.playChime(587.33, 880, 0.12);
    }
  };

  // Enrich stores with calculated campaign metrics
  const enrichedStores = useMemo(() => {
    return stores.map((s) => {
      const pct = s.fullTarget > 0 ? Math.round((s.currentSales / s.fullTarget) * 1000) / 10 : 0;
      const cutInReached = s.currentSales >= s.cutInTarget;
      const fullReached = pct >= 100;
      const stretchReached = pct >= 120;

      const wantedStars = Math.min(5, Math.floor(pct / 25));
      const repScore = Math.round((s.currentSales / s.fullTarget) * 1000);

      const bonus = bonusCharges[s.id] || 0;
      const spent = spentCharges[s.id] || 0;
      const totalEarnedCharges = wantedStars + bonus;
      const availableCharges = Math.max(0, totalEarnedCharges - spent);

      return {
        ...s,
        pct,
        cutInReached,
        fullReached,
        stretchReached,
        wantedStars,
        repScore,
        bonusCharges: bonus,
        spentCharges: spent,
        availableCharges
      };
    });
  }, [stores, bonusCharges, spentCharges]);

  const loggedStore = useMemo(
    () => enrichedStores.find((s) => s.id === loggedStoreId) || null,
    [enrichedStores, loggedStoreId]
  );

  const detailStore = useMemo(
    () => enrichedStores.find((s) => s.id === detailStoreId) || null,
    [enrichedStores, detailStoreId]
  );

  const rankedStores = useMemo(() => {
    return [...enrichedStores].sort((a, b) => b.pct - a.pct || b.currentSales - a.currentSales);
  }, [enrichedStores]);

  // Compact Live Rival Alert Headlines (cycles cleanly inside main column)
  const tickerHeadlines = useMemo(() => {
    const top1 = rankedStores[0];
    const top2 = rankedStores[1];
    const recentStrike = battleLog[0];
    const items = [];
    if (top1 && top2) {
      const gap = Math.max(0.1, Math.round((top1.pct - top2.pct) * 10) / 10);
      items.push(
        `TURF LEADER: ${top1.name.toUpperCase()} (${top1.pct}%) LEADS ${top2.name.toUpperCase()} BY +${gap}%`
      );
    }
    if (recentStrike && recentStrike.damage > 0) {
      items.push(
        `VAULT STRIKE: ${recentStrike.storeName.toUpperCase()} DEALT ${recentStrike.damage} DMG ON ${recentStrike.lockName}`
      );
    }
    items.push('BREACH THE 60,000 HP VAULT BY JUNE 27 TO UNLOCK THE $1,400 FYF POOL');
    items.push(
      isDoubleHeatActive
        ? 'WEEKEND DOUBLE-HEAT: 25% CRITICAL HIT ODDS ON ALL VAULT CHARGES!'
        : 'DAILY SHIFT CHECK-IN: LOG IN EACH SHIFT FOR +1 FREE RECON NITRO'
    );
    return items;
  }, [rankedStores, battleLog, isDoubleHeatActive]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIntelIndex((prev) => (prev + 1) % Math.max(1, tickerHeadlines.length));
    }, 4500);
    return () => clearInterval(timer);
  }, [tickerHeadlines.length]);

  const filteredStores = useMemo(() => {
    return enrichedStores.filter((s) => {
      const q = searchQuery.trim().toLowerCase();
      return !q || s.name.toLowerCase().includes(q) || s.car.toLowerCase().includes(q);
    });
  }, [enrichedStores, searchQuery]);

  // ============================================================================
  // HANDLERS: LANDING, EASTER EGGS, LOGIN GATE, STORE ACTIONS
  // ============================================================================
  const triggerEasterToast = (msg) => {
    setEasterToast(msg);
    setTimeout(() => setEasterToast(''), 3600);
  };

  const handleEnterViceCity = () => {
    soundEngine.stopRadio();
    setRadioStation('OFF');
    soundEngine.playEngineRev();
    setEnteredCity(true);
  };

  const handleOrionStarTap = (starIdx) => {
    soundEngine.playChime(523.25 + starIdx * 130, 783.99 + starIdx * 150, 0.14);
    if (orionUnlocked) {
      setShootingStarKey((k) => k + 1);
      soundEngine.playConstellationArp(false);
      triggerEasterToast("ORION'S BELT // GALAXY S-SERIES OVERDRIVE");
      return;
    }

    if (starIdx === orionStep) {
      const nextStep = orionStep + 1;
      setOrionStep(nextStep);
      if (nextStep === 3) {
        setOrionUnlocked(true);
        setShootingStarKey((k) => k + 1);
        soundEngine.playConstellationArp(false);
        triggerEasterToast("ORION'S BELT LOCKED // GALAXY S-SERIES OVERDRIVE!");
      }
    } else {
      setOrionStep(starIdx === 0 ? 1 : 0);
    }
  };

  const handleChopperTap = () => {
    soundEngine.playPoliceSiren();
    setChopperSirenActive(true);
    triggerEasterToast('5-STAR PURSUIT // VCPD CHOPPER ON YOUR TAIL!');
    setTimeout(() => setChopperSirenActive(false), 3200);
  };

  const handleSpeedboatTap = () => {
    soundEngine.playNitroBoost();
    setSpeedboatBoosted(true);
    triggerEasterToast('OCEAN DRIVE HYDRO-BOOST // +20 KNOTS!');
    setTimeout(() => setSpeedboatBoosted(false), 2000);
  };

  const handleBillboardTap = () => {
    const next = !nightVisionMode;
    setNightVisionMode(next);
    soundEngine.playChime(next ? 440 : 880, next ? 880 : 440, 0.18);
    triggerEasterToast(
      next ? 'GALAXY AI NIGHT-VISION SHADER: ENGAGED' : 'VICE CITY SUNSET PALETTE: RESTORED'
    );
  };

  const handleCheatTap = () => {
    const nextCount = cheatTapCount + 1;
    soundEngine.playChime(380 + nextCount * 75, 580 + nextCount * 90, 0.1);
    if (nextCount >= 6) {
      setCheatTapCount(0);
      setCheatCashRain(true);
      soundEngine.playConstellationArp(true);
      triggerEasterToast('CHEAT ACTIVATED: $1,400 FILL YOUR FRIDGE OVERDRIVE!');
      setTimeout(() => setCheatCashRain(false), 3600);
    } else {
      setCheatTapCount(nextCount);
    }
  };

  const handleCycleRadio = () => {
    const stations = ['OFF', 'FLASH FM', 'V-ROCK', 'FEVER 105'];
    const nextStation = stations[(stations.indexOf(radioStation) + 1) % stations.length];
    setRadioStation(nextStation);
    if (nextStation === 'OFF') {
      soundEngine.stopRadio();
      triggerEasterToast('CAR STEREO: OFF');
    } else {
      soundEngine.startRadio(nextStation);
      triggerEasterToast(`TUNED TO ${nextStation} (80s SYNTH)`);
    }
  };

  const handleStoreCardClick = (store) => {
    soundEngine.playChime(440, 660, 0.1);
    if (loggedStoreId === store.id) {
      setDetailStoreId(store.id);
    } else {
      setLoginModalStore(store);
      setPasscodeInput('');
      setLoginError('');
    }
  };

  const handlePasscodeSubmit = (e) => {
    if (e) e.preventDefault();
    if (!loginModalStore) return;
    if (passcodeInput.trim() === loginModalStore.passcode) {
      soundEngine.playEngineRev();
      setLoggedStoreId(loginModalStore.id);
      setLoginModalStore(null);
      setPasscodeInput('');
      setLoginError('');
    } else {
      soundEngine.playChime(220, 160, 0.2);
      setLoginError('INVALID CREW PASSCODE. CHECK REGISTER OR ASK TM.');
    }
  };

  const handleQuickDemoLogin = (store) => {
    soundEngine.playEngineRev();
    setLoggedStoreId(store.id);
    setLoginModalStore(null);
    setPasscodeInput('');
    setLoginError('');
  };

  const handleDailyCheckIn = (storeId) => {
    const todayKey = new Date().toISOString().slice(0, 10);
    const record = dailyCheckIns[storeId] || { lastDate: '', streak: 0 };
    if (record.lastDate === todayKey) return;

    soundEngine.playConstellationArp(true);
    const nextStreak = record.streak + 1;
    setDailyCheckIns((prev) => ({
      ...prev,
      [storeId]: { lastDate: todayKey, streak: nextStreak }
    }));
    setBonusCharges((prev) => ({
      ...prev,
      [storeId]: (prev[storeId] || 0) + 1
    }));
  };

  // ============================================================================
  // HANDLERS: STAR ISLAND VAULT HEIST (60,000 HP — MAY 3 TO JUNE 27)
  // ============================================================================
  const activeLockIndex = useMemo(() => {
    if (vaultHp > 40000) return 0;
    if (vaultHp > 20000) return 1;
    if (vaultHp > 0) return 2;
    return 3;
  }, [vaultHp]);

  const handlePlantVaultCharge = () => {
    if (!loggedStore || loggedStore.availableCharges <= 0 || vaultHp <= 0) return;

    setSpentCharges((prev) => ({
      ...prev,
      [loggedStore.id]: (prev[loggedStore.id] || 0) + 1
    }));

    soundEngine.playNitroBoost();
    soundEngine.playArmCharge();

    const chargeId = `c4-${Date.now()}-${Math.random()}`;
    const posX = Math.floor(24 + Math.random() * 52);
    const posY = Math.floor(26 + Math.random() * 44);
    const strikerStore = { ...loggedStore };
    const targetLockName = INITIAL_VAULT_LOCKS[Math.min(2, activeLockIndex)]?.name || 'STAR ISLAND VAULT';

    setPlantedCharges((prev) => [
      ...prev,
      {
        id: chargeId,
        storeName: strikerStore.name,
        x: posX,
        y: posY
      }
    ]);

    setTimeout(() => {
      setPlantedCharges((prev) => prev.filter((c) => c.id !== chargeId));

      const critChance = isDoubleHeatActive ? 0.25 : 0.1;
      const isCrit = Math.random() < critChance;
      const damage = isCrit ? 200 : 100;

      soundEngine.playVaultExplosion(isCrit);
      setVaultShaking(true);
      setTimeout(() => setVaultShaking(false), 450);

      setVaultHp((prevHp) => {
        const nextHp = Math.max(0, prevHp - damage);
        if (prevHp > 40000 && nextHp <= 40000) {
          setLockBreakers((b) => ({ ...b, 1: strikerStore.name }));
        }
        if (prevHp > 20000 && nextHp <= 20000) {
          setLockBreakers((b) => ({ ...b, 2: strikerStore.name }));
        }
        if (prevHp > 0 && nextHp === 0) {
          setLockBreakers((b) => ({ ...b, 3: strikerStore.name }));
        }
        return nextHp;
      });

      const hitId = `hit-${Date.now()}-${Math.random()}`;
      setFloatingHits((prev) => [
        ...prev,
        {
          id: hitId,
          damage,
          isCrit,
          left: `${posX}%`,
          top: `${posY}%`
        }
      ]);
      setTimeout(() => {
        setFloatingHits((prev) => prev.filter((h) => h.id !== hitId));
      }, 1150);

      const nowStr = new Date().toTimeString().slice(0, 5);
      setBattleLog((prev) => [
        {
          id: hitId,
          storeName: strikerStore.name,
          car: strikerStore.car,
          lockName: targetLockName.replace(/^LOCK 0\d:\s*/, ''),
          damage,
          isCrit,
          timestamp: nowStr
        },
        ...prev.slice(0, 29)
      ]);
    }, 1050);
  };

  // ============================================================================
  // HANDLERS: PAYPHONE HITS & TM ADMIN CONSOLE (0427)
  // ============================================================================
  const openPayphoneModal = () => {
    soundEngine.playPayphoneRing();
    setPayphoneUnread(false);
    setPayphoneModalOpen(true);
  };

  const handleAdminPinSubmit = (e) => {
    if (e) e.preventDefault();
    if (adminPinInput.trim() === '0427') {
      soundEngine.playEngineRev();
      setAdminUnlocked(true);
      setAdminPinError('');
      setAdminPinInput('');
    } else {
      soundEngine.playChime(200, 150, 0.2);
      setAdminPinError('ACCESS DENIED. INVALID TM PASSCODE.');
    }
  };

  const triggerAdminToast = (msg) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(''), 3200);
  };

  const handleGoogleSheetSync = async () => {
    soundEngine.playChime(523.25, 783.99, 0.14);
    setSyncStatus((prev) => ({
      ...prev,
      state: 'syncing',
      message: 'Fetching Fleet Register & Sales (GID 230027)...'
    }));

    try {
      const [regRes, salesRes] = await Promise.all([
        fetch(REGISTER_CSV_URL),
        fetch(SALES_CSV_URL)
      ]);

      if (!regRes.ok || !salesRes.ok) {
        throw new Error('Google Sheet CSV endpoint returned non-200 status');
      }

      const [regText, salesText] = await Promise.all([regRes.text(), salesRes.text()]);
      const regRows = parseCSV(regText);
      const salesRows = parseCSV(salesText);

      const salesMap = {};
      if (salesRows.length > 1) {
        const sHeaders = salesRows[0].map((h) => h.toLowerCase());
        const idCol = sHeaders.findIndex((h) => h.includes('id') || h.includes('code') || h.includes('store'));
        const salesCol = sHeaders.findIndex(
          (h) => h.includes('sale') || h.includes('actual') || h.includes('rev') || h.includes('total') || h.includes('$')
        );

        for (let i = 1; i < salesRows.length; i++) {
          const r = salesRows[i];
          const key = (r[idCol >= 0 ? idCol : 0] || '').trim().toUpperCase();
          const val = parseNumeric(r[salesCol >= 0 ? salesCol : r.length - 1], NaN);
          if (key && !Number.isNaN(val)) {
            salesMap[key] = val;
          }
        }
      }

      let updatedCount = 0;
      setStores((prevStores) =>
        prevStores.map((store) => {
          let updated = { ...store };

          if (regRows.length > 1) {
            const rHeaders = regRows[0].map((h) => h.toLowerCase());
            const idIdx = rHeaders.findIndex((h) => h.includes('id') || h.includes('code'));
            const nameIdx = rHeaders.findIndex((h) => h.includes('store') || h.includes('name'));
            const carIdx = rHeaders.findIndex((h) => h.includes('car') || h.includes('vehicle'));
            const passIdx = rHeaders.findIndex((h) => h.includes('pass') || h.includes('pin'));
            const cutIdx = rHeaders.findIndex((h) => h.includes('cut'));
            const fullIdx = rHeaders.findIndex((h) => h.includes('full') || h.includes('target'));

            const matchRow = regRows.slice(1).find((r) => {
              const cellId = (r[idIdx >= 0 ? idIdx : 0] || '').toUpperCase();
              const cellName = (r[nameIdx >= 0 ? nameIdx : 1] || '').toLowerCase();
              return cellId === store.id || cellName === store.name.toLowerCase();
            });

            if (matchRow) {
              updatedCount++;
              if (nameIdx >= 0 && matchRow[nameIdx]) updated.name = matchRow[nameIdx];
              if (carIdx >= 0 && matchRow[carIdx]) updated.car = matchRow[carIdx];
              if (passIdx >= 0 && matchRow[passIdx]) updated.passcode = matchRow[passIdx];
              if (cutIdx >= 0 && matchRow[cutIdx]) {
                const parsedCut = parseNumeric(matchRow[cutIdx], updated.cutInTarget);
                if (parsedCut > 0) updated.cutInTarget = parsedCut;
              }
              if (fullIdx >= 0 && matchRow[fullIdx]) {
                const parsedFull = parseNumeric(matchRow[fullIdx], updated.fullTarget);
                if (parsedFull > 0) updated.fullTarget = parsedFull;
              }
            }
          }

          const saleById = salesMap[store.id.toUpperCase()];
          const saleByName = salesMap[store.name.toUpperCase()];
          if (saleById !== undefined) {
            updated.currentSales = saleById;
            updatedCount++;
          } else if (saleByName !== undefined) {
            updated.currentSales = saleByName;
            updatedCount++;
          }

          return updated;
        })
      );

      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      soundEngine.playChime(659.25, 1046.5, 0.22);
      setSyncStatus({
        state: 'success',
        message: `Live CSV Sync Complete (${Math.max(regRows.length - 1, 24)} Fleet rows checked)`,
        lastSynced: nowTime,
        rowsParsed: updatedCount
      });
    } catch (err) {
      soundEngine.playChime(240, 180, 0.2);
      setSyncStatus({
        state: 'error',
        message:
          'Unable to reach Google Sheet CSV (check sheet sharing is "Anyone with link can view"). Local cache preserved.',
        lastSynced: syncStatus.lastSynced,
        rowsParsed: 0
      });
    }
  };

  const handleGrantBonusNitro = () => {
    soundEngine.playNitroBoost();
    setBonusCharges((prev) => ({
      ...prev,
      [adminGrantStoreId]: (prev[adminGrantStoreId] || 0) + 1
    }));
    const targetStore = stores.find((s) => s.id === adminGrantStoreId);
    triggerAdminToast(`+1 NITRO CHARGE GRANTED TO ${targetStore?.name.toUpperCase() || adminGrantStoreId}`);
  };

  const handleResetVaultHp = () => {
    soundEngine.playVaultExplosion(true);
    setVaultHp(VAULT_MAX_HP);
    setPlantedCharges([]);
    setLockBreakers({});
    setBattleLog((prev) => [
      {
        id: `reset-${Date.now()}`,
        storeName: 'TM COMMAND',
        car: 'SYNDICATE ARMORED RESET',
        lockName: 'ALL 3 VAULT LOCKS',
        damage: 0,
        isCrit: false,
        timestamp: new Date().toTimeString().slice(0, 5)
      },
      ...prev
    ]);
    triggerAdminToast(`STAR ISLAND VAULT RESTORED TO ${VAULT_MAX_HP.toLocaleString()} HP`);
  };

  const handlePayphoneFieldChange = (weekNum, field, value) => {
    setPayphoneHits((prev) => ({
      ...prev,
      [weekNum]: {
        ...prev[weekNum],
        [field]: value
      }
    }));
  };

  // ============================================================================
  // RENDER: 1. LANDING SPLASH SCREEN (FULL-SCREEN SKY EASTER EGGS + HERO)
  // ============================================================================
  if (!enteredCity) {
    return (
      <div
        className={`min-h-screen bg-[#120822] text-white relative overflow-hidden flex flex-col justify-between p-4 sm:p-7 select-none transition-all duration-300 ${
          chopperSirenActive ? 'ring-4 ring-inset ring-[#ff2a85]' : ''
        }`}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
          .font-vice { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; }
          .font-body { font-family: 'Plus Jakarta Sans', sans-serif; }
          .chrome-title {
            background: linear-gradient(180deg, #ffffff 0%, #a5f3fc 42%, #ff2a85 56%, #ffcc00 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 0 18px rgba(255, 42, 133, 0.65));
          }
          @keyframes pulseGlow {
            0%, 100% { box-shadow: 0 0 22px rgba(0, 240, 255, 0.65), 0 0 44px rgba(255, 42, 133, 0.45); }
            50% { box-shadow: 0 0 34px rgba(255, 204, 0, 0.85), 0 0 60px rgba(255, 42, 133, 0.75); }
          }
          .cta-neon { animation: pulseGlow 2.4s infinite ease-in-out; }
          @keyframes heliHover {
            0%, 100% { transform: translateY(0px) rotate(-2deg); }
            50% { transform: translateY(-7px) rotate(1deg); }
          }
          .animate-heli-hover { animation: heliHover 4.2s infinite ease-in-out; }
          @keyframes boatBob {
            0%, 100% { transform: translateY(0px) rotate(-1deg); }
            50% { transform: translateY(-4px) rotate(1deg); }
          }
          .animate-boat-bob { animation: boatBob 3.4s infinite ease-in-out; }
          @keyframes shootingStar {
            0% { opacity: 0; transform: translate(0, 0) scale(0.5); }
            15% { opacity: 1; }
            100% { opacity: 0; transform: translate(240px, 115px) scale(1.1); }
          }
          .animate-shooting-star { animation: shootingStar 1.1s ease-out forwards; }
          @keyframes cashFall {
            0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(90vh) rotate(360deg); opacity: 0; }
          }
          .animate-cash-fall { animation: cashFall 2.8s linear forwards; }
        `}</style>

        <ViceCityBackdrop
          nightVision={nightVisionMode}
          orionStep={orionStep}
          orionUnlocked={orionUnlocked}
          onOrionStarTap={handleOrionStarTap}
          onChopperTap={handleChopperTap}
          onSpeedboatTap={handleSpeedboatTap}
          onBillboardTap={handleBillboardTap}
          speedboatBoosted={speedboatBoosted}
          shootingStarKey={shootingStarKey}
          cheatCashRain={cheatCashRain}
        />

        {chopperSirenActive && (
          <div className="fixed inset-0 pointer-events-none z-20 animate-pulse bg-gradient-to-r from-[#ff2a85]/15 via-transparent to-[#00f0ff]/15" />
        )}

        {/* Top Co-Branding Bar */}
        <header className="relative z-20 flex items-center justify-between max-w-lg mx-auto w-full pt-1">
          <BrandLogosBar />

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCycleRadio}
              className={`px-2.5 py-1.5 rounded-full border text-[10px] font-extrabold flex items-center gap-1 transition cursor-pointer ${
                radioStation !== 'OFF'
                  ? 'bg-[#ff2a85]/25 border-[#ff2a85] text-[#ffcc00] shadow-[0_0_12px_rgba(255,42,133,0.5)]'
                  : 'bg-[#1a0b30]/90 border-white/15 text-purple-200/80 hover:border-[#00f0ff]'
              }`}
              title="Cycle 80s Car Radio Station"
            >
              <Radio className={`w-3.5 h-3.5 ${radioStation !== 'OFF' ? 'animate-spin' : ''}`} />
              <span>{radioStation === 'OFF' ? 'RADIO' : radioStation}</span>
            </button>

            <button
              onClick={toggleMute}
              className="p-2 rounded-full bg-[#1a0b30]/90 border border-white/15 text-[#00f0ff] hover:border-[#00f0ff] transition cursor-pointer"
              aria-label="Toggle Sound"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Easter Egg Toast Banner */}
        {easterToast && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-[#120822]/95 border-2 border-[#ffcc00] text-[#ffcc00] px-4 py-2 rounded-2xl text-center font-vice text-base tracking-wider shadow-[0_0_25px_rgba(255,204,0,0.65)]">
            {easterToast}
          </div>
        )}

        {/* Center Floating Title & Briefing */}
        <main className="relative z-10 max-w-lg mx-auto w-full my-auto py-4 space-y-4">
          <div className="text-center space-y-1.5 pt-8 sm:pt-12">
            <button
              onClick={handleCheatTap}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#120822]/85 border border-[#ff2a85]/70 text-[#ff85b8] text-[10px] font-extrabold uppercase tracking-widest hover:border-[#ffcc00] transition cursor-pointer backdrop-blur-md"
            >
              <Flame className="w-3 h-3 text-[#ffcc00]" />
              <span>MAY 3 – JUNE 27 • 24 WA STORES</span>
            </button>

            <h1 className="font-vice text-6xl sm:text-7xl leading-[0.88] chrome-title">
              VICE CITY HUSTLE
            </h1>
            <p className="font-vice text-2xl sm:text-3xl text-[#00f0ff] tracking-widest drop-shadow-[0_0_12px_rgba(0,240,255,0.95)]">
              THE S-SERIES HEIST
            </p>
          </div>

          {/* Hero Supercar Showcase */}
          <div className="max-w-xs mx-auto">
            <SupercarVisual
              imgSrc="/wa-01.png"
              styleType="wedge"
              cutInReached={true}
              stretchReached={true}
              size="hero"
            />
          </div>

          {/* Mission Briefing Card */}
          <div className="font-body bg-[#170a2c]/82 backdrop-blur-md border border-[#ff2a85]/45 rounded-2xl p-4 text-left shadow-[0_12px_40px_rgba(0,0,0,0.65)] space-y-2.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-vice text-lg text-[#ffcc00] tracking-wider flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-[#ff2a85]" />
                SYNDICATE BRIEFING
              </span>
              <span className="text-[11px] font-bold text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-0.5 rounded">
                POOL: $1,400 FYF
              </span>
            </div>

            <p className="text-xs text-purple-100/90 leading-relaxed">
              From <span className="text-white font-bold">May 3 to June 27</span>, 24 JB Hi-Fi WA crews race for the{' '}
              <span className="text-[#ffcc00] font-bold">Next-Gen Galaxy S-Series (NDA Classified)</span> launch.
              Hit <span className="text-[#00f0ff] font-bold">Cut-In</span> to ignite underglow, breach the{' '}
              <span className="text-white font-bold">60,000 HP Star Island Vault</span> together to unlock the{' '}
              <span className="text-[#ffcc00] font-bold">$1,400 Fill Your Fridge Pool</span> (split across the Top 5
              Turf Crews), plus spot prizes on every Vault Lock!
            </p>

            <div className="grid grid-cols-3 gap-2 pt-0.5 text-center">
              <div className="bg-[#120822]/90 border border-[#00f0ff]/30 rounded-xl p-2">
                <div className="font-vice text-lg text-[#00f0ff]">25% STEPS</div>
                <div className="text-[10px] text-purple-200/75 font-semibold">+1 Star & Nitro</div>
              </div>
              <div className="bg-[#120822]/90 border border-[#ff2a85]/30 rounded-xl p-2">
                <div className="font-vice text-lg text-[#ff2a85]">60K VAULT</div>
                <div className="text-[10px] text-purple-200/75 font-semibold">3 Locks + Spot Prizes</div>
              </div>
              <div className="bg-[#120822]/90 border border-[#ffcc00]/30 rounded-xl p-2">
                <div className="font-vice text-lg text-[#ffcc00]">TOP 5 FYF</div>
                <div className="text-[10px] text-purple-200/75 font-semibold">$1,400 Fridge Pool</div>
              </div>
            </div>
          </div>

          <button
            onClick={handleEnterViceCity}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#ff2a85] via-[#ff4b6e] to-[#ffcc00] text-[#120822] font-vice text-2xl sm:text-3xl tracking-widest cta-neon active:scale-[0.98] transition-transform flex items-center justify-center gap-3 cursor-pointer"
          >
            <Play className="w-6 h-6 fill-[#120822]" />
            ENTER VICE CITY
          </button>
        </main>

        <footer className="relative z-10 text-center text-[10px] text-purple-300/75 font-body flex items-center justify-center gap-2">
          <Eye className="w-3 h-3 text-[#00f0ff]" />
          <span>TAP ORION&apos;S BELT IN THE SKY, CHOPPER, SPEEDBOAT OR BILLBOARD</span>
        </footer>
      </div>
    );
  }

  // ============================================================================
  // RENDER: 2. MAIN APPLICATION SHELL (HEADER + ACTIVE VIEW + BOTTOM NAV)
  // ============================================================================
  const vaultPercent = Math.max(0, Math.min(100, (vaultHp / VAULT_MAX_HP) * 100));

  return (
    <div
      className={`min-h-screen bg-[#120822] text-white font-body relative pb-24 select-none transition-all duration-300 ${
        chopperSirenActive ? 'ring-4 ring-inset ring-[#ff2a85]' : ''
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-vice { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; }
        .font-body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .gold-chrome-card {
          background: linear-gradient(135deg, rgba(255, 204, 0, 0.16) 0%, rgba(25, 11, 46, 0.94) 45%, rgba(255, 204, 0, 0.14) 100%);
          border-color: #ffcc00 !important;
          box-shadow: 0 0 22px rgba(255, 204, 0, 0.35), inset 0 0 14px rgba(255, 204, 0, 0.18);
        }
        .cyan-underglow-card {
          border-color: #00f0ff !important;
          box-shadow: 0 0 18px rgba(0, 240, 255, 0.32), inset 0 0 10px rgba(0, 240, 255, 0.12);
        }
        @keyframes heliHover {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-7px) rotate(1deg); }
        }
        .animate-heli-hover { animation: heliHover 4.2s infinite ease-in-out; }
        @keyframes boatBob {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-4px) rotate(1deg); }
        }
        .animate-boat-bob { animation: boatBob 3.4s infinite ease-in-out; }
        @keyframes shakeVault {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          20% { transform: translate(-6px, 3px) rotate(-1.5deg); }
          40% { transform: translate(6px, -3px) rotate(1.5deg); }
          60% { transform: translate(-4px, -2px) rotate(-1deg); }
          80% { transform: translate(4px, 2px) rotate(1deg); }
        }
        .animate-vault-shake { animation: shakeVault 0.42s ease-in-out; }
        @keyframes floatUpHit {
          0% { opacity: 1; transform: translateY(0) scale(0.85); }
          25% { opacity: 1; transform: translateY(-18px) scale(1.15); }
          100% { opacity: 0; transform: translateY(-68px) scale(1); }
        }
        .animate-hit-float { animation: floatUpHit 1.1s ease-out forwards; }
        @keyframes shootingStar {
          0% { opacity: 0; transform: translate(0, 0) scale(0.5); }
          15% { opacity: 1; }
          100% { opacity: 0; transform: translate(240px, 115px) scale(1.1); }
        }
        .animate-shooting-star { animation: shootingStar 1.1s ease-out forwards; }
      `}</style>

      <ViceCityBackdrop
        nightVision={nightVisionMode}
        orionStep={orionStep}
        orionUnlocked={orionUnlocked}
        onOrionStarTap={handleOrionStarTap}
        onChopperTap={handleChopperTap}
        onSpeedboatTap={handleSpeedboatTap}
        onBillboardTap={handleBillboardTap}
        speedboatBoosted={speedboatBoosted}
        shootingStarKey={shootingStarKey}
      />

      {chopperSirenActive && (
        <div className="fixed inset-0 pointer-events-none z-20 animate-pulse bg-gradient-to-r from-[#ff2a85]/15 via-transparent to-[#00f0ff]/15" />
      )}

      {easterToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-[#120822]/95 border-2 border-[#ffcc00] text-[#ffcc00] px-4 py-2 rounded-2xl text-center font-vice text-base tracking-wider shadow-[0_0_25px_rgba(255,204,0,0.65)]">
          {easterToast}
        </div>
      )}

      {/* Persistent Top App Bar */}
      <header className="sticky top-0 z-30 bg-[#120822]/90 backdrop-blur-md border-b border-[#ff2a85]/35">
        <div className="max-w-xl mx-auto px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setEnteredCity(false)}
              className="text-left group cursor-pointer"
              title="Back to Vice City Splash"
            >
              <div className="font-vice text-2xl leading-none tracking-wider bg-gradient-to-r from-white via-[#00f0ff] to-[#ff2a85] bg-clip-text text-transparent">
                VICE CITY HUSTLE
              </div>
              <div className="text-[10px] font-bold text-purple-300/75 tracking-widest">
                MAY 3 – JUNE 27 • NEXT-GEN S-SERIES
              </div>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Payphone Weekly Bounty Badge */}
            <button
              onClick={openPayphoneModal}
              className="relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#ffcc00]/15 border border-[#ffcc00]/70 text-[#ffcc00] hover:bg-[#ffcc00]/25 transition cursor-pointer"
            >
              <PhoneCall className={`w-3.5 h-3.5 ${payphoneUnread ? 'animate-bounce' : ''}`} />
              <span className="font-vice text-sm tracking-wider">WK {activePayphoneWeek} HIT</span>
              {payphoneUnread && (
                <span className="w-2 h-2 rounded-full bg-[#ff2a85] animate-ping" />
              )}
            </button>

            {/* Audio Mute Toggle */}
            <button
              onClick={toggleMute}
              className="p-2 rounded-full bg-[#1d0e36] border border-white/15 text-[#00f0ff] hover:border-[#00f0ff] transition cursor-pointer"
              aria-label="Mute or Unmute Audio"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Active Logged-In Store Banner */}
        {loggedStore && (
          <div className="bg-gradient-to-r from-[#ff2a85]/20 via-[#1b0c34] to-[#00f0ff]/20 border-t border-white/10 px-3.5 py-1.5">
            <div className="max-w-xl mx-auto flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 truncate">
                <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse shrink-0" />
                <span className="font-bold text-white truncate">{loggedStore.name}</span>
                <span className="text-[#ffcc00] font-extrabold shrink-0">
                  • {loggedStore.availableCharges} NITRO
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setDetailStoreId(loggedStore.id)}
                  className="text-[11px] font-bold text-[#00f0ff] underline cursor-pointer"
                >
                  Garage
                </button>
                <button
                  onClick={() => {
                    soundEngine.playChime(320, 220, 0.12);
                    setLoggedStoreId(null);
                  }}
                  className="text-purple-300/80 hover:text-white p-0.5 cursor-pointer"
                  title="Log out of store"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================================
          ACTIVE VIEW CONTENT
      ======================================================================== */}
      <main className="relative z-10 max-w-xl mx-auto px-3.5 pt-3 space-y-4">
        {/* Compact Centered Rival Intel Pill (aligned neatly inside main column) */}
        <button
          onClick={() => setIntelIndex((prev) => (prev + 1) % tickerHeadlines.length)}
          className="w-full bg-[#17092b]/90 border border-[#ff2a85]/40 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 text-left hover:border-[#00f0ff] transition cursor-pointer backdrop-blur-md"
          title="Tap for next live syndicate update"
        >
          <span className="shrink-0 font-vice text-xs px-1.5 py-0.5 rounded bg-[#ff2a85] text-white tracking-wider">
            LIVE INTEL
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold text-purple-100 truncate flex-1">
            {tickerHeadlines[intelIndex]}
          </span>
        </button>

        {/* ----------------------------------------------------------------------
            VIEW 1: CREW GARAGE (24 STORES)
        ---------------------------------------------------------------------- */}
        {activeTab === 'fleet' && (
          <section className="space-y-3.5">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  CREW GARAGE
                </h2>
                <p className="text-xs text-purple-200/75 mt-0.5">
                  Tap your JB Hi-Fi WA store to unlock your supercar & check in
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#00f0ff] block">
                  {filteredStores.length} / 24 CREWS
                </span>
              </div>
            </div>

            {/* Search Filter */}
            <div className="relative">
              <Search className="w-4 h-4 text-purple-300/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search store or supercar..."
                className="w-full bg-[#1a0b30]/90 border border-white/15 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-purple-300/50 focus:outline-none focus:border-[#00f0ff]"
              />
            </div>

            {/* 24-Store Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredStores.map((store) => {
                const isLogged = loggedStoreId === store.id;
                const progressWidth = Math.min(100, Math.round((store.pct / 120) * 100));

                return (
                  <div
                    key={store.id}
                    onClick={() => handleStoreCardClick(store)}
                    className={`rounded-2xl p-3.5 bg-[#180a2e]/90 border transition-all cursor-pointer active:scale-[0.99] relative overflow-hidden ${
                      store.stretchReached
                        ? 'gold-chrome-card'
                        : store.cutInReached
                        ? 'cyan-underglow-card'
                        : 'border-white/15 hover:border-[#ff2a85]/60'
                    }`}
                  >
                    {/* Top Row: Store Name & Lock/Logged Badge */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-base text-white leading-tight">
                            {store.name}
                          </h3>
                          {store.stretchReached && (
                            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-[#ffcc00] text-[#120822]">
                              120% GOLD
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-semibold text-[#ff7eb6] mt-0.5">
                          {store.car}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        {isLogged ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00f0ff]/20 border border-[#00f0ff] text-[#00f0ff] text-[10px] font-extrabold">
                            <Unlock className="w-2.5 h-2.5" /> ACTIVE
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/15 text-purple-300/75 text-[10px] font-bold">
                            <Lock className="w-2.5 h-2.5" /> PIN
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Supercar Visual */}
                    <div className="my-2">
                      <SupercarVisual
                        imgSrc={store.img}
                        flipX={store.flipX}
                        styleType={store.carStyle}
                        cutInReached={store.cutInReached}
                        stretchReached={store.stretchReached}
                      />
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-extrabold text-white">{store.pct}% TO FULL</span>
                        <span className="font-bold text-[#ffcc00]">
                          {store.repScore.toLocaleString()} REP
                        </span>
                      </div>

                      <div className="h-2.5 w-full bg-[#0d051a] rounded-full overflow-hidden border border-white/10 relative">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            store.stretchReached
                              ? 'bg-gradient-to-r from-[#00f0ff] via-[#ff2a85] to-[#ffcc00]'
                              : store.cutInReached
                              ? 'bg-gradient-to-r from-[#ff2a85] to-[#00f0ff]'
                              : 'bg-[#ff2a85]'
                          }`}
                          style={{ width: `${progressWidth}%` }}
                        />
                      </div>

                      {/* Bottom Row: Cut-In Status + Wanted Stars + Nitro Charges */}
                      <div className="flex items-center justify-between pt-1">
                        <span
                          className={`text-[10px] font-extrabold ${
                            store.cutInReached ? 'text-[#00f0ff]' : 'text-purple-300/60'
                          }`}
                        >
                          {store.cutInReached
                            ? '● UNDERGLOW ACTIVE'
                            : `CUT-IN: $${Math.round(store.cutInTarget / 1000)}K`}
                        </span>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((starIdx) => (
                              <Star
                                key={starIdx}
                                className={`w-3 h-3 ${
                                  starIdx <= store.wantedStars
                                    ? 'text-[#ffcc00] fill-[#ffcc00]'
                                    : 'text-white/15'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-[#00f0ff] bg-[#00f0ff]/10 px-1.5 py-0.5 rounded">
                            <Zap className="w-2.5 h-2.5 fill-[#00f0ff]" />
                            {store.availableCharges}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ----------------------------------------------------------------------
            VIEW 2: TURF RANK LEADERBOARD & $1,400 FYF TOP-5 SPLIT
        ---------------------------------------------------------------------- */}
        {activeTab === 'leaderboard' && (
          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  TURF RANK & $1,400 FYF POOL
                </h2>
                <p className="text-xs text-purple-200/75 mt-0.5">
                  Breaching the 60,000 HP Vault unlocks the $1,400 Fill Your Fridge split for Top 5
                </p>
              </div>
              <Trophy className="w-7 h-7 text-[#ffcc00]" />
            </div>

            {/* Option A: $1,400 Fill Your Fridge Top 5 Payout Breakdown */}
            <div className="bg-[#180a2e]/92 border border-[#ffcc00]/45 rounded-2xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-vice text-base text-[#ffcc00] tracking-wider">
                  VAULT UNLOCK PAYOUT: $1,400 FILL YOUR FRIDGE
                </span>
                <span
                  className={`text-[9px] font-extrabold px-2 py-0.5 rounded ${
                    vaultHp === 0
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                      : 'bg-[#ff2a85]/20 text-[#ff85b8] border border-[#ff2a85]/50'
                  }`}
                >
                  {vaultHp === 0 ? 'UNLOCKED!' : `${vaultHp.toLocaleString()} HP LEFT`}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-center">
                {TOP5_FYF_SPLIT.map((tier) => (
                  <div
                    key={tier.rank}
                    className={`rounded-xl py-1.5 px-1 border ${
                      tier.rank === 1
                        ? 'bg-[#ffcc00]/20 border-[#ffcc00] text-[#ffcc00]'
                        : 'bg-black/40 border-white/10 text-white'
                    }`}
                  >
                    <div className="text-[9px] font-extrabold opacity-80">#{tier.rank}</div>
                    <div className="font-vice text-lg leading-tight">${tier.fyf}</div>
                    <div className="text-[8px] font-bold text-[#00f0ff]">FYF</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top 3 Podium Cards */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              {[rankedStores[1], rankedStores[0], rankedStores[2]].map((podiumStore, idx) => {
                if (!podiumStore) return null;
                const rankNum = idx === 0 ? 2 : idx === 1 ? 1 : 3;
                const isFirst = rankNum === 1;
                const prizeAmount = rankNum === 1 ? 450 : rankNum === 2 ? 350 : 250;
                return (
                  <div
                    key={podiumStore.id}
                    className={`rounded-2xl p-2.5 text-center border flex flex-col justify-between ${
                      isFirst
                        ? 'bg-gradient-to-b from-[#ffcc00]/25 to-[#1a0b30] border-[#ffcc00] -mt-2 shadow-[0_0_24px_rgba(255,204,0,0.3)]'
                        : 'bg-[#190b30]/90 border-white/15'
                    }`}
                  >
                    <div>
                      <div className="flex justify-center mb-1">
                        {isFirst ? (
                          <Crown className="w-5 h-5 text-[#ffcc00] fill-[#ffcc00]" />
                        ) : (
                          <span className="font-vice text-lg text-[#00f0ff]">#{rankNum}</span>
                        )}
                      </div>
                      <div className="font-bold text-xs text-white truncate">{podiumStore.name}</div>
                      <div className="font-vice text-2xl text-[#ffcc00] leading-tight mt-0.5">
                        {podiumStore.pct}%
                      </div>
                    </div>
                    <div className="mt-1 pt-1 border-t border-white/10 text-[10px] font-bold text-[#00f0ff]">
                      ${prizeAmount} FYF SPOT
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Full 24-Crew Standings */}
            <div className="space-y-2.5">
              {rankedStores.map((store, idx) => {
                const rank = idx + 1;
                const wantedPct = Math.min(100, Math.round((store.pct / 125) * 100));
                const fyfTier = TOP5_FYF_SPLIT.find((t) => t.rank === rank);

                return (
                  <div
                    key={store.id}
                    className={`rounded-2xl p-3 bg-[#180a2e]/90 border ${
                      store.id === loggedStoreId
                        ? 'border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.25)]'
                        : fyfTier
                        ? 'border-[#ffcc00]/55'
                        : 'border-white/12'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl font-vice text-xl flex items-center justify-center shrink-0 ${
                            rank === 1
                              ? 'bg-[#ffcc00] text-[#120822]'
                              : rank === 2
                              ? 'bg-slate-200 text-[#120822]'
                              : rank === 3
                              ? 'bg-amber-600 text-white'
                              : rank <= 5
                              ? 'bg-[#00f0ff]/25 text-[#00f0ff] border border-[#00f0ff]/50'
                              : 'bg-white/10 text-purple-200'
                          }`}
                        >
                          {rank}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-white truncate flex items-center gap-1.5">
                            <span>{store.name}</span>
                            {store.id === loggedStoreId && (
                              <span className="text-[9px] px-1.5 py-0.2 bg-[#00f0ff] text-[#120822] rounded font-extrabold">
                                YOU
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-purple-300/75 truncate">
                            {store.car}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="font-vice text-2xl text-white leading-none">{store.pct}%</div>
                        <div className="text-[10px] font-bold text-[#ffcc00]">
                          {fyfTier ? `$${fyfTier.fyf} FYF CUT` : `${store.repScore.toLocaleString()} REP`}
                        </div>
                      </div>
                    </div>

                    {/* 5-Star Wanted Level Milestone Bar */}
                    <div className="mt-2.5 pt-2 border-t border-white/10">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1">
                          {[25, 50, 75, 100, 125].map((milestone, mIdx) => {
                            const earned = store.pct >= milestone;
                            return (
                              <div key={milestone} className="flex items-center gap-0.5">
                                <Star
                                  className={`w-3.5 h-3.5 ${
                                    earned
                                      ? 'text-[#ffcc00] fill-[#ffcc00] drop-shadow-[0_0_6px_rgba(255,204,0,0.8)]'
                                      : 'text-white/20'
                                  }`}
                                />
                                {mIdx < 4 && <span className="w-1 h-[1px] bg-white/15" />}
                              </div>
                            );
                          })}
                        </div>
                        <span className="text-[10px] font-extrabold text-[#00f0ff]">
                          {store.wantedStars}/5 WANTED • {store.availableCharges} NITRO READY
                        </span>
                      </div>

                      <div className="h-1.5 w-full bg-[#0c0418] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#ff2a85] via-[#00f0ff] to-[#ffcc00] transition-all duration-500"
                          style={{ width: `${wantedPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ----------------------------------------------------------------------
            VIEW 3: STAR ISLAND VAULT HEIST (60,000 HP — MAY 3 TO JUNE 27)
        ---------------------------------------------------------------------- */}
        {activeTab === 'vault' && (
          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  STAR ISLAND VAULT HEIST
                </h2>
                <p className="text-xs text-purple-200/75 mt-0.5">
                  Breach all 60,000 HP by June 27 to unlock the $1,400 FYF Top-5 Pool
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-extrabold px-2 py-1 rounded bg-[#ff2a85]/20 border border-[#ff2a85] text-[#ff85b8]">
                  {isDoubleHeatActive ? '25% DOUBLE-HEAT CRIT' : '10% CRIT CHANCE'}
                </span>
              </div>
            </div>

            {/* Co-Op Vault Boss Arena Card */}
            <div
              className={`relative rounded-3xl p-4 bg-gradient-to-b from-[#230e42]/95 to-[#130724]/95 border-2 border-[#ff2a85] shadow-[0_0_35px_rgba(255,42,133,0.3)] overflow-hidden ${
                vaultShaking ? 'animate-vault-shake' : ''
              }`}
            >
              {/* Floating Combat Damage Popups */}
              {floatingHits.map((hit) => (
                <div
                  key={hit.id}
                  style={{ left: hit.left, top: hit.top }}
                  className="pointer-events-none absolute z-30 -translate-x-1/2 font-vice tracking-wider animate-hit-float"
                >
                  <span
                    className={`px-2.5 py-0.5 rounded-lg text-2xl sm:text-3xl shadow-lg ${
                      hit.isCrit
                        ? 'bg-[#ffcc00] text-[#120822] border-2 border-white'
                        : 'bg-[#00f0ff] text-[#120822]'
                    }`}
                  >
                    -{hit.damage} DMG{hit.isCrit ? ' CRIT!' : ''}
                  </span>
                </div>
              ))}

              {/* Vault HP Readout */}
              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest uppercase text-[#00f0ff] bg-[#00f0ff]/10 px-3 py-0.5 rounded-full">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {vaultHp > 0
                    ? 'VAULT ARMOR INTEGRITY (UNLOCKS $1,400 FYF)'
                    : 'VAULT BREACHED — $1,400 FYF POOL UNLOCKED!'}
                </div>

                <div className="font-vice text-5xl sm:text-6xl text-white tracking-wider drop-shadow-[0_0_16px_rgba(255,204,0,0.45)]">
                  {vaultHp.toLocaleString()} HP
                </div>
                <div className="text-[11px] font-bold text-purple-300/75">
                  OF {VAULT_MAX_HP.toLocaleString()} TOTAL VAULT ARMOR
                </div>
              </div>

              {/* Vault Door Visual + Planted Armed Charges */}
              <div className="relative my-3 flex items-center justify-center">
                {vaultHp > 0 ? (
                  !vaultClosedErr ? (
                    <img
                      src="/vault-closed.png"
                      alt="Star Island Armored Vault"
                      onError={() => setVaultClosedErr(true)}
                      className="w-40 h-40 sm:w-44 sm:h-44 object-contain drop-shadow-[0_0_24px_rgba(255,42,133,0.65)]"
                    />
                  ) : (
                    <div className="w-36 h-36 rounded-full border-4 border-[#ffcc00] bg-[#1a0b30] flex flex-col items-center justify-center shadow-[0_0_30px_rgba(255,204,0,0.35)]">
                      <Lock className="w-12 h-12 text-[#ffcc00]" />
                      <span className="font-vice text-lg text-[#00f0ff] mt-1">SEALED</span>
                    </div>
                  )
                ) : !vaultOpenErr ? (
                  <img
                    src="/vault-open.png"
                    alt="Star Island Vault Breached"
                    onError={() => setVaultOpenErr(true)}
                    className="w-40 h-40 sm:w-44 sm:h-44 object-contain drop-shadow-[0_0_30px_rgba(255,204,0,0.85)]"
                  />
                ) : (
                  <div className="w-36 h-36 rounded-full border-4 border-[#00f0ff] bg-[#1a0b30] flex flex-col items-center justify-center shadow-[0_0_30px_rgba(0,240,255,0.45)]">
                    <Unlock className="w-12 h-12 text-[#00f0ff]" />
                    <span className="font-vice text-lg text-[#ffcc00] mt-1">BREACHED</span>
                  </div>
                )}

                {/* Planted Armed C4 / Nitro Charges stuck onto the Vault Door */}
                {plantedCharges.map((charge) => (
                  <div
                    key={charge.id}
                    style={{ left: `${charge.x}%`, top: `${charge.y}%` }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center"
                  >
                    {!c4ImgErr ? (
                      <div className="relative flex flex-col items-center animate-bounce">
                        <img
                          src="/c4-charge.png"
                          alt="Armed Nitro Charge"
                          onError={() => setC4ImgErr(true)}
                          className="w-12 h-12 object-contain drop-shadow-[0_0_16px_#ff2a85]"
                        />
                        <span className="-mt-1 px-1.5 py-0.2 rounded bg-[#120822] border border-[#ff2a85] font-vice text-[10px] text-[#ffcc00] tracking-wider">
                          ARMED • 1.0s
                        </span>
                      </div>
                    ) : (
                      <div className="px-2 py-1 rounded-lg bg-[#120822] border-2 border-[#ff2a85] shadow-[0_0_16px_#ff2a85] flex items-center gap-1 animate-bounce">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff2a85] animate-ping" />
                        <span className="font-vice text-xs text-[#ffcc00] tracking-wider">
                          ARMED • 1.0s
                        </span>
                      </div>
                    )}
                    <span className="text-[9px] font-extrabold bg-black/80 text-white px-1.5 rounded mt-0.5">
                      {charge.storeName}
                    </span>
                  </div>
                ))}
              </div>

              {/* Vault HP Bar with 3 Lock Dividers */}
              <div className="my-2">
                <div className="h-4 w-full bg-[#0b0416] rounded-full p-0.5 border border-white/15 relative overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#ff2a85] via-[#ff7b00] to-[#ffcc00] transition-all duration-300"
                    style={{ width: `${vaultPercent}%` }}
                  />
                  <div className="absolute top-0 bottom-0 left-1/3 w-[2px] bg-white/50" />
                  <div className="absolute top-0 bottom-0 left-2/3 w-[2px] bg-white/50" />
                </div>
              </div>

              {/* 3 Security Locks + Mystery Briefcase Bounties */}
              <div className="grid grid-cols-3 gap-2 my-3">
                {INITIAL_VAULT_LOCKS.map((lock, idx) => {
                  const isBroken = vaultHp <= lock.thresholdMin;
                  const isCurrentTarget = !isBroken && activeLockIndex === idx;
                  const breakerStore = lockBreakers[lock.id];

                  return (
                    <div
                      key={lock.id}
                      className={`p-2 rounded-xl border text-center transition-all ${
                        isBroken
                          ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                          : isCurrentTarget
                          ? 'bg-[#ff2a85]/20 border-[#ffcc00] text-white shadow-[0_0_15px_rgba(255,204,0,0.25)]'
                          : 'bg-black/40 border-white/10 text-purple-300/50'
                      }`}
                    >
                      <div className="flex justify-center mb-1">
                        {isBroken ? (
                          <Unlock className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Lock
                            className={`w-4 h-4 ${
                              isCurrentTarget ? 'text-[#ffcc00]' : 'text-purple-400/40'
                            }`}
                          />
                        )}
                      </div>
                      <div className="font-vice text-sm tracking-wide">LOCK 0{lock.id}</div>
                      <div className="text-[9px] font-bold uppercase leading-tight mt-0.5">
                        {isBroken
                          ? breakerStore
                            ? `CLAIMED: ${breakerStore}`
                            : 'BREACHED'
                          : isCurrentTarget
                          ? 'TARGETING'
                          : 'ARMED'}
                      </div>
                      <div className="mt-1 pt-1 border-t border-white/10 text-[8px] font-bold text-[#ffcc00] leading-tight flex flex-col items-center gap-0.5">
                        {!briefcaseImgErr && (
                          <img
                            src="/briefcase.png"
                            alt="Mystery Briefcase"
                            onError={() => setBriefcaseImgErr(true)}
                            className="w-6 h-6 object-contain drop-shadow-[0_0_8px_rgba(255,204,0,0.65)]"
                          />
                        )}
                        <span>{lock.briefcasePrize}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Plant Nitro Charge Action Area */}
              {!loggedStore ? (
                <button
                  onClick={() => setActiveTab('fleet')}
                  className="w-full py-3.5 px-4 rounded-2xl bg-white/10 border border-[#00f0ff]/50 text-[#00f0ff] font-vice text-xl tracking-wider flex items-center justify-center gap-2 hover:bg-[#00f0ff]/15 transition cursor-pointer"
                >
                  <KeyRound className="w-5 h-5" />
                  SELECT & UNLOCK YOUR STORE IN FLEET TO PLANT CHARGES
                </button>
              ) : (
                <div className="space-y-2">
                  <button
                    onClick={handlePlantVaultCharge}
                    disabled={loggedStore.availableCharges <= 0 || vaultHp <= 0}
                    className={`w-full py-4 px-5 rounded-2xl font-vice text-2xl tracking-widest flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                      loggedStore.availableCharges > 0 && vaultHp > 0
                        ? 'bg-gradient-to-r from-[#00f0ff] via-[#ff2a85] to-[#ffcc00] text-[#120822] shadow-[0_0_25px_rgba(0,240,255,0.5)] active:scale-[0.97]'
                        : 'bg-white/10 text-purple-300/50 cursor-not-allowed'
                    }`}
                  >
                    <Flame className="w-6 h-6 fill-current" />
                    {vaultHp <= 0
                      ? 'STAR ISLAND VAULT BREACHED!'
                      : loggedStore.availableCharges > 0
                      ? `PLANT NITRO CHARGE (${loggedStore.availableCharges} LEFT)`
                      : '0 NITRO CHARGES — HIT NEXT 25% MILESTONE'}
                  </button>
                  <p className="text-center text-[11px] text-purple-200/80">
                    Planting as <span className="text-white font-bold">{loggedStore.name}</span> (
                    {loggedStore.car}) • 1.0s Armed Fuse → 100 DMG / 200 DMG Crit
                  </p>
                </div>
              )}
            </div>

            {/* Live Battle Feed */}
            <div className="bg-[#180a2e]/90 border border-white/12 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="font-vice text-xl text-[#00f0ff] tracking-wider">
                  LIVE SYNDICATE STRIKE LOG
                </h3>
                <span className="text-[10px] font-bold text-purple-300/70">REAL-TIME FEED</span>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {battleLog.map((entry) => (
                  <div
                    key={entry.id}
                    className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                      entry.isCrit
                        ? 'bg-[#ffcc00]/10 border-[#ffcc00]/50'
                        : 'bg-black/35 border-white/10'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-white truncate">
                        {entry.storeName}{' '}
                        <span className="text-purple-300/70 font-normal">({entry.car})</span>
                      </div>
                      <div className="text-[10px] text-purple-200/75">
                        {entry.damage > 0
                          ? `Detonated charge on ${entry.lockName}`
                          : `Reset ${entry.lockName}`}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {entry.damage > 0 ? (
                        <span
                          className={`font-vice text-lg px-2 py-0.5 rounded ${
                            entry.isCrit
                              ? 'bg-[#ffcc00] text-[#120822]'
                              : 'bg-[#ff2a85]/25 text-[#ff85b8]'
                          }`}
                        >
                          -{entry.damage} {entry.isCrit ? 'CRIT!' : 'DMG'}
                        </span>
                      ) : (
                        <span className="font-vice text-sm text-[#00f0ff]">RESET</span>
                      )}
                      <div className="text-[9px] text-purple-300/60 mt-0.5">{entry.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ----------------------------------------------------------------------
            VIEW 4: TM ADMIN CONSOLE (PASSCODE: 0427)
        ---------------------------------------------------------------------- */}
        {activeTab === 'admin' && (
          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  TM COMMAND CONSOLE
                </h2>
                <p className="text-xs text-purple-200/75 mt-0.5">
                  Territory Manager controls, Google Sheet sync & bounty editor
                </p>
              </div>
              <Sliders className="w-7 h-7 text-[#ff2a85]" />
            </div>

            {!adminUnlocked ? (
              <form
                onSubmit={handleAdminPinSubmit}
                className="bg-[#180a2e]/95 border border-[#ff2a85]/50 rounded-2xl p-5 space-y-4 text-center shadow-[0_0_30px_rgba(255,42,133,0.2)]"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#ff2a85]/20 border border-[#ff2a85] flex items-center justify-center mx-auto text-[#ff2a85]">
                  <KeyRound className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-vice text-2xl text-white">ENTER TM PASSCODE</h3>
                  <p className="text-xs text-purple-200/75">
                    Restricted to Samsung / JB Hi-Fi WA Territory Management
                  </p>
                </div>

                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="••••"
                  className="w-44 mx-auto block text-center font-vice text-3xl tracking-[0.35em] bg-[#120822] border border-[#00f0ff]/50 rounded-xl py-2.5 text-[#00f0ff] focus:outline-none focus:border-[#ffcc00]"
                />

                {adminPinError && (
                  <p className="text-xs font-bold text-[#ff2a85]">{adminPinError}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ff2a85] to-[#ffcc00] text-[#120822] font-vice text-xl tracking-wider cursor-pointer"
                >
                  UNLOCK COMMAND CONSOLE
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                {adminToast && (
                  <div className="bg-[#00f0ff]/20 border border-[#00f0ff] text-[#00f0ff] px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{adminToast}</span>
                  </div>
                )}

                {/* 1. Live Google Sheet CSV Sync */}
                <div className="bg-[#180a2e]/90 border border-[#00f0ff]/40 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="w-5 h-5 text-[#00f0ff]" />
                      <h3 className="font-vice text-xl text-white">GOOGLE SHEET LIVE SYNC</h3>
                    </div>
                    {syncStatus.lastSynced && (
                      <span className="text-[10px] font-bold text-emerald-400">
                        SYNCED {syncStatus.lastSynced}
                      </span>
                    )}
                  </div>

                  <div className="text-[11px] text-purple-200/80 bg-black/40 p-2.5 rounded-xl font-mono break-all space-y-1">
                    <div>Sheet ID: {SHEET_ID}</div>
                    <div>Tabs: Fleet Register • Sales (GID 230027)</div>
                  </div>

                  <p className="text-xs text-purple-200/90">{syncStatus.message}</p>

                  <button
                    onClick={handleGoogleSheetSync}
                    disabled={syncStatus.state === 'syncing'}
                    className="w-full py-3 rounded-xl bg-[#00f0ff] text-[#120822] font-vice text-xl tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-5 h-5 ${syncStatus.state === 'syncing' ? 'animate-spin' : ''}`}
                    />
                    {syncStatus.state === 'syncing' ? 'SYNCING CSV...' : 'SYNC FLEET & SALES NOW'}
                  </button>
                </div>

                {/* 2. Weekly Payphone Hit Editor (Weeks 1-4) */}
                <div className="bg-[#180a2e]/90 border border-[#ffcc00]/40 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Phone className="w-5 h-5 text-[#ffcc00]" />
                      <h3 className="font-vice text-xl text-white">WEEKLY PAYPHONE HIT EDITOR</h3>
                    </div>
                    <button
                      onClick={openPayphoneModal}
                      className="text-[11px] font-bold text-[#ffcc00] underline cursor-pointer"
                    >
                      Test Ring
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map((wk) => (
                      <button
                        key={wk}
                        onClick={() => {
                          setActivePayphoneWeek(wk);
                          setPayphoneUnread(true);
                          soundEngine.playChime(523.25, 783.99, 0.1);
                        }}
                        className={`py-1.5 rounded-lg font-vice text-base transition cursor-pointer ${
                          activePayphoneWeek === wk
                            ? 'bg-[#ffcc00] text-[#120822]'
                            : 'bg-black/40 text-purple-200 border border-white/10'
                        }`}
                      >
                        WEEK {wk}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div>
                      <label className="text-[10px] font-bold uppercase text-purple-300">
                        Operation Codename (Week {activePayphoneWeek})
                      </label>
                      <input
                        type="text"
                        value={payphoneHits[activePayphoneWeek]?.codename || ''}
                        onChange={(e) =>
                          handlePayphoneFieldChange(activePayphoneWeek, 'codename', e.target.value)
                        }
                        className="w-full mt-1 bg-[#120822] border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ffcc00]"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase text-purple-300">
                        Mission Directive
                      </label>
                      <textarea
                        rows={2}
                        value={payphoneHits[activePayphoneWeek]?.target || ''}
                        onChange={(e) =>
                          handlePayphoneFieldChange(activePayphoneWeek, 'target', e.target.value)
                        }
                        className="w-full mt-1 bg-[#120822] border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ffcc00]"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase text-purple-300">
                        Bounty Reward
                      </label>
                      <input
                        type="text"
                        value={payphoneHits[activePayphoneWeek]?.reward || ''}
                        onChange={(e) =>
                          handlePayphoneFieldChange(activePayphoneWeek, 'reward', e.target.value)
                        }
                        className="w-full mt-1 bg-[#120822] border border-white/15 rounded-xl px-3 py-2 text-xs text-[#00f0ff] font-bold focus:outline-none focus:border-[#ffcc00]"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Bonus Nitro Charges & Vault Boss Controls */}
                <div className="bg-[#180a2e]/90 border border-[#ff2a85]/40 rounded-2xl p-4 space-y-3">
                  <h3 className="font-vice text-xl text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#ff2a85]" />
                    NITRO GRANTS & VAULT OVERRIDE
                  </h3>

                  <div className="flex gap-2">
                    <select
                      value={adminGrantStoreId}
                      onChange={(e) => setAdminGrantStoreId(e.target.value)}
                      className="flex-1 bg-[#120822] border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00f0ff]"
                    >
                      {stores.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.car})
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={handleGrantBonusNitro}
                      className="px-4 py-2.5 rounded-xl bg-[#00f0ff] text-[#120822] font-vice text-lg tracking-wider shrink-0 cursor-pointer"
                    >
                      +1 NITRO
                    </button>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-white">Star Island Vault HP</div>
                      <div className="text-[11px] text-purple-300/75">
                        Current: {vaultHp.toLocaleString()} / {VAULT_MAX_HP.toLocaleString()} HP
                      </div>
                    </div>
                    <button
                      onClick={handleResetVaultHp}
                      className="px-4 py-2 rounded-xl bg-[#ff2a85]/20 border border-[#ff2a85] text-[#ff85b8] font-vice text-lg tracking-wider hover:bg-[#ff2a85] hover:text-white transition cursor-pointer"
                    >
                      RESET VAULT (60K)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* ========================================================================
          MODAL 1: STORE PASSCODE LOGIN GATE
      ======================================================================== */}
      {loginModalStore && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#1a0b30] border-2 border-[#00f0ff] rounded-3xl p-5 space-y-4 shadow-[0_0_45px_rgba(0,240,255,0.35)]">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-vice text-sm px-2 py-0.5 rounded bg-[#00f0ff] text-[#120822]">
                  CREW ACCESS GATE
                </span>
                <h3 className="font-vice text-3xl text-white mt-1">{loginModalStore.name}</h3>
                <p className="text-xs text-[#ff7eb6] font-semibold">{loginModalStore.car}</p>
              </div>
              <button
                onClick={() => setLoginModalStore(null)}
                className="p-1.5 rounded-full bg-white/10 text-purple-200 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <SupercarVisual
              imgSrc={loginModalStore.img}
              flipX={loginModalStore.flipX}
              styleType={loginModalStore.carStyle}
              cutInReached={loginModalStore.cutInReached}
              stretchReached={loginModalStore.stretchReached}
            />

            <form onSubmit={handlePasscodeSubmit} className="space-y-3">
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-purple-200">
                  Enter Store Crew Passcode
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  autoFocus
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="••••"
                  className="w-full mt-1 text-center font-vice text-3xl tracking-[0.35em] bg-[#120822] border border-[#ff2a85]/60 rounded-xl py-2.5 text-white focus:outline-none focus:border-[#00f0ff]"
                />
              </div>

              {loginError && (
                <p className="text-[11px] font-bold text-[#ff2a85] text-center">{loginError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff2a85] text-[#120822] font-vice text-xl tracking-wider cursor-pointer"
              >
                IGNITE ENGINE & LOG IN
              </button>
            </form>

            <button
              type="button"
              onClick={() => handleQuickDemoLogin(loginModalStore)}
              className="w-full py-2 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-purple-300 hover:text-white transition cursor-pointer"
            >
              Demo Quick-Unlock (PIN: {loginModalStore.passcode})
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================
          MODAL 2: STORE GARAGE TELEMETRY, DAILY CHECK-IN & BOH CREW CARD
      ======================================================================== */}
      {detailStore && (() => {
        const todayKey = new Date().toISOString().slice(0, 10);
        const checkInInfo = dailyCheckIns[detailStore.id] || { lastDate: '', streak: 0 };
        const checkedInToday = checkInInfo.lastDate === todayKey;

        return (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-[#1a0b30] border-2 border-[#ffcc00] rounded-3xl p-5 space-y-3.5 shadow-[0_0_45px_rgba(255,204,0,0.3)] max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-vice text-sm px-2 py-0.5 rounded bg-[#ffcc00] text-[#120822]">
                    CREW GARAGE
                  </span>
                  <h3 className="font-vice text-3xl text-white mt-1">{detailStore.name}</h3>
                  <p className="text-xs text-[#ff7eb6] font-bold">{detailStore.car}</p>
                </div>
                <button
                  onClick={() => setDetailStoreId(null)}
                  className="p-1.5 rounded-full bg-white/10 text-purple-200 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <SupercarVisual
                imgSrc={detailStore.img}
                flipX={detailStore.flipX}
                styleType={detailStore.carStyle}
                cutInReached={detailStore.cutInReached}
                stretchReached={detailStore.stretchReached}
              />

              {/* Target Milestones Grid */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div
                  className={`p-2 rounded-xl border ${
                    detailStore.cutInReached
                      ? 'bg-[#00f0ff]/15 border-[#00f0ff] text-[#00f0ff]'
                      : 'bg-black/40 border-white/10 text-purple-300/60'
                  }`}
                >
                  <div className="text-[10px] font-bold">CUT-IN</div>
                  <div className="font-vice text-lg">
                    ${Math.round(detailStore.cutInTarget / 1000)}K
                  </div>
                  <div className="text-[9px] font-extrabold">
                    {detailStore.cutInReached ? 'UNDERGLOW ON' : 'LOCKED'}
                  </div>
                </div>

                <div
                  className={`p-2 rounded-xl border ${
                    detailStore.fullReached
                      ? 'bg-[#ff2a85]/20 border-[#ff2a85] text-white'
                      : 'bg-black/40 border-white/10 text-purple-300/60'
                  }`}
                >
                  <div className="text-[10px] font-bold">100% TARGET</div>
                  <div className="font-vice text-lg">
                    ${Math.round(detailStore.fullTarget / 1000)}K
                  </div>
                  <div className="text-[9px] font-extrabold">4 WANTED STARS</div>
                </div>

                <div
                  className={`p-2 rounded-xl border ${
                    detailStore.stretchReached
                      ? 'bg-[#ffcc00]/20 border-[#ffcc00] text-[#ffcc00]'
                      : 'bg-black/40 border-white/10 text-purple-300/60'
                  }`}
                >
                  <div className="text-[10px] font-bold">+20% STRETCH</div>
                  <div className="font-vice text-lg">120%</div>
                  <div className="text-[9px] font-extrabold">
                    {detailStore.stretchReached ? 'GOLD CHROME' : 'LOCKED'}
                  </div>
                </div>
              </div>

              {/* Live Google-Sheet Synced Performance Summary */}
              <div className="bg-black/45 rounded-2xl p-3 border border-white/10 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-purple-200/80">Next-Gen S-Series Volume:</span>
                  <span className="font-bold text-white">
                    ${detailStore.currentSales.toLocaleString()} ({detailStore.pct}%)
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-purple-200/80">Syndicate Rep Score:</span>
                  <span className="font-bold text-[#ffcc00]">
                    {detailStore.repScore.toLocaleString()} REP
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-purple-200/80">Wanted Level & Nitro Pool:</span>
                  <span className="font-bold text-[#00f0ff]">
                    {detailStore.wantedStars} Stars • {detailStore.availableCharges} Nitro Ready
                  </span>
                </div>
              </div>

              {/* Daily Shift Check-In (+1 Bonus Nitro per day) */}
              <button
                onClick={() => handleDailyCheckIn(detailStore.id)}
                disabled={checkedInToday}
                className={`w-full py-2.5 px-3 rounded-xl border text-xs font-extrabold flex items-center justify-between transition cursor-pointer ${
                  checkedInToday
                    ? 'bg-white/5 border-white/10 text-purple-300/60 cursor-default'
                    : 'bg-[#00f0ff]/15 border-[#00f0ff] text-[#00f0ff] hover:bg-[#00f0ff]/25'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#ffcc00]" />
                  {checkedInToday
                    ? `SHIFT CHECKED IN • ${checkInInfo.streak}-DAY STREAK`
                    : 'DAILY SHIFT CHECK-IN (+1 FREE NITRO)'}
                </span>
                <span className="font-vice text-sm">
                  {checkedInToday ? 'CLAIMED' : '+1 NITRO'}
                </span>
              </button>

              {/* Back-of-House Crew PIN Card */}
              <div className="bg-[#120822] border border-dashed border-[#ff2a85]/50 rounded-xl p-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="text-[10px] font-bold text-[#ff85b8] uppercase">
                    Back-of-House Crew Login PIN
                  </div>
                  <div className="text-[11px] text-purple-200/75">
                    Share with floor team to check in & plant charges
                  </div>
                </div>
                <span className="font-vice text-2xl px-3 py-0.5 rounded-lg bg-[#ff2a85]/20 text-[#ffcc00] border border-[#ffcc00]/40">
                  {detailStore.passcode}
                </span>
              </div>

              <button
                onClick={() => {
                  setDetailStoreId(null);
                  setActiveTab('vault');
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ff2a85] to-[#ffcc00] text-[#120822] font-vice text-xl tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-5 h-5 fill-[#120822]" />
                GO TO VAULT HEIST ({detailStore.availableCharges} NITRO)
              </button>
            </div>
          </div>
        );
      })()}

      {/* ========================================================================
          MODAL 3: PAYPHONE HITS (WEEKLY BOUNTY ALERT WITH /payphone.png)
      ======================================================================== */}
      {payphoneModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#160829] border-2 border-[#ffcc00] rounded-3xl p-5 space-y-4 shadow-[0_0_50px_rgba(255,204,0,0.4)] relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#ffcc00]/20 border border-[#ffcc00] flex items-center justify-center text-[#ffcc00]">
                  <PhoneCall className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-widest text-[#ff2a85]">
                    INCOMING PAYPHONE TRANSMISSION
                  </div>
                  <h3 className="font-vice text-2xl text-white leading-none">
                    WEEK {activePayphoneWeek} BOUNTY HIT
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setPayphoneModalOpen(false)}
                className="p-1.5 rounded-full bg-white/10 text-purple-200 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-black/50 border border-[#00f0ff]/35 rounded-2xl p-4 flex items-center gap-3.5">
              {!payphoneImgErr && (
                <img
                  src="/payphone.png"
                  alt="Vice City Payphone Booth"
                  onError={() => setPayphoneImgErr(true)}
                  className="w-20 h-28 object-contain shrink-0 drop-shadow-[0_0_16px_rgba(255,42,133,0.75)]"
                />
              )}

              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {!fixerImgErr && (
                    <img
                      src="/fixer-avatar.png"
                      alt="The Fixer"
                      onError={() => setFixerImgErr(true)}
                      className="w-7 h-7 rounded-full object-cover border border-[#00f0ff] shrink-0"
                    />
                  )}
                  <div className="text-[10px] font-mono text-[#00f0ff] truncate">
                    {payphoneHits[activePayphoneWeek]?.caller}
                  </div>
                </div>
                <div className="font-vice text-xl sm:text-2xl text-[#ffcc00] tracking-wide leading-tight">
                  {payphoneHits[activePayphoneWeek]?.codename}
                </div>
                <p className="text-xs text-purple-100 leading-relaxed">
                  {payphoneHits[activePayphoneWeek]?.target}
                </p>
                <div className="pt-1.5 border-t border-white/10">
                  <div className="text-[9px] uppercase font-bold text-purple-300">BOUNTY PAYOUT</div>
                  <div className="text-xs font-extrabold text-[#00f0ff] mt-0.5">
                    {payphoneHits[activePayphoneWeek]?.reward}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => soundEngine.playPayphoneRing()}
                className="px-4 py-3 rounded-xl bg-white/10 text-[#ffcc00] font-vice text-base tracking-wider cursor-pointer"
              >
                RE-RING
              </button>
              <button
                onClick={() => {
                  soundEngine.playChime(587.33, 880, 0.16);
                  setPayphoneModalOpen(false);
                }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#ffcc00] to-[#ff2a85] text-[#120822] font-vice text-xl tracking-wider cursor-pointer"
              >
                ACCEPT CONTRACT
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          BOTTOM NAVIGATION BAR (FLEET / TURF RANK / VAULT HEIST / TM ADMIN)
      ======================================================================== */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-[#120822]/95 backdrop-blur-lg border-t border-[#ff2a85]/40 px-2 py-2">
        <div className="max-w-xl mx-auto grid grid-cols-4 gap-1">
          {[
            { id: 'fleet', label: 'Fleet', icon: Car },
            { id: 'leaderboard', label: 'Turf Rank', icon: Trophy },
            { id: 'vault', label: 'Vault Heist', icon: ShieldAlert },
            { id: 'admin', label: 'TM Admin', icon: Sliders }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playChime(active ? 520 : 640, 820, 0.09);
                  setActiveTab(tab.id);
                }}
                className={`py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                  active
                    ? 'bg-gradient-to-t from-[#ff2a85]/25 to-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/45 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                    : 'text-purple-300/65 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-[#ffcc00]' : ''}`} />
                <span className="text-[10px] font-extrabold tracking-wide">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}