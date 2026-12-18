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
// 1. SYNTHWAVE WEB AUDIO ENGINE (SELF-CONTAINED)
// ============================================================================
const soundEngine = {
  muted: false,
  ctx: null,
  radioTimer: null,
  radioStep: 0,
  getCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },
  setMuted(m) {
    this.muted = m;
    if (m) this.stopRadio();
  },
  stopRadio() {
    if (this.radioTimer) {
      clearInterval(this.radioTimer);
      this.radioTimer = null;
    }
    this.radioStep = 0;
  },
  playTone(freq, type = 'triangle', duration = 0.14, gainPeak = 0.06, slideTo = null) {
    if (this.muted) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
    }
    gain.gain.setValueAtTime(gainPeak, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  },
  startRadio(station) {
    this.stopRadio();
    if (this.muted || !station || station === 'OFF') return;
    const ctx = this.getCtx();
    if (!ctx) return;

    // Step tempos & patterns per station
    const bpm = station === 'LEONIDA HEAT' ? 128 : station === 'FLASH FM 98.5' ? 116 : 92;
    const stepMs = (60 / bpm / 2) * 1000; // 8th-note groove

    this.radioTimer = setInterval(() => {
      if (this.muted) {
        this.stopRadio();
        return;
      }
      const s = this.radioStep % 16;

      if (station === 'FLASH FM 98.5') {
        // 80s Vice City synthwave bass + neon arpeggio
        const bass = [110, 110, 110, 110, 87.31, 87.31, 87.31, 87.31, 98, 98, 98, 98, 110, 110, 130.81, 123.47];
        const arp = [440, 523.25, 659.25, 523.25, 349.23, 440, 523.25, 440, 392, 493.88, 587.33, 493.88, 440, 523.25, 659.25, 783.99];
        this.playTone(bass[s], 'sawtooth', 0.14, 0.045);
        this.playTone(arp[s], 'triangle', 0.12, 0.032);
        if (s % 4 === 0) this.playTone(125, 'sine', 0.14, 0.09, 42);
      } else if (station === 'LEONIDA HEAT') {
        // GTA 6 / Miami trap-inspired 808 + sharp hats
        const sub = [55, 0, 55, 0, 65.41, 0, 0, 55, 49, 0, 49, 0, 58.27, 0, 55, 0];
        const melody = [440, 0, 0, 523.25, 0, 392, 0, 0, 440, 0, 587.33, 0, 523.25, 0, 392, 0];
        if (sub[s] > 0) this.playTone(sub[s], 'sine', 0.24, 0.11, 36);
        if (melody[s] > 0) this.playTone(melody[s], 'square', 0.11, 0.02);
        if (s % 2 === 1) this.playTone(1800 + (s % 3) * 400, 'triangle', 0.035, 0.014);
        if (s % 4 === 0) this.playTone(140, 'sine', 0.12, 0.08, 40);
      } else if (station === 'VICE WAVE 103') {
        // Chill sunset outrun pads
        const pad = [220, 0, 261.63, 0, 329.63, 0, 293.66, 0, 196, 0, 246.94, 0, 293.66, 0, 261.63, 0];
        if (pad[s] > 0) this.playTone(pad[s], 'sine', 0.36, 0.045);
        if (s % 4 === 0) this.playTone(110, 'triangle', 0.45, 0.055);
      }

      this.radioStep += 1;
    }, stepMs);
  },
  playChime(freqStart = 523.25, freqEnd = 783.99, duration = 0.14) {
    if (this.muted) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, ctx.currentTime + duration);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  },
  playEngineRev() {
    if (this.muted) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(75, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.25);
    osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.45);
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.48);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  },
  playNitroBoost() {
    this.playChime(280, 960, 0.22);
  },
  playArmCharge() {
    if (this.muted) return;
    [0, 0.28, 0.56].forEach((offset, idx) => {
      setTimeout(() => this.playChime(880 + idx * 140, 880 + idx * 140, 0.08), offset * 1000);
    });
  },
  playVaultExplosion(isCrit = false) {
    if (this.muted) return;
    this.playChime(isCrit ? 180 : 120, 40, isCrit ? 0.45 : 0.3);
  },
  playPayphoneRing() {
    if (this.muted) return;
    this.playChime(440, 480, 0.12);
    setTimeout(() => this.playChime(440, 480, 0.12), 180);
  }
};

// ============================================================================
// 2. CAMPAIGN DATA: REGION-LOCKED FLEETS (WA, SA, NT) & UNIT TARGETS
// ============================================================================
const SHEET_ID = '1uih-mqj_7EzXvQDDh4zlMX-clOdwAw_zZPGFJQVtMc4';
const REGISTER_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent('Fleet Register')}`;
const SALES_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=230027`;

// ASP reference used to display unit targets cleanly from existing targets until sheet syncs exact units
const UNIT_ASP = 1800;

const WA_FLEET = [
  { id: 'WA-01', state: 'WA', name: 'Perth City', car: 'Lamborghini Aventador SVJ', img: '/wa-01.png', carStyle: 'wedge', passcode: '1981', cutInTarget: 120000, fullTarget: 180000, currentSales: 221400 },
  { id: 'WA-02', state: 'WA', name: 'Carousel', car: 'McLaren 720S', img: '/wa-02.png', carStyle: 'ferrari', passcode: '1982', cutInTarget: 115000, fullTarget: 175000, currentSales: 189000 },
  { id: 'WA-03', state: 'WA', name: 'Karrinyup', car: 'Lamborghini Huracán EVO', img: '/wa-03.png', carStyle: 'ferrari', passcode: '1983', cutInTarget: 110000, fullTarget: 165000, currentSales: 171600 },
  { id: 'WA-04', state: 'WA', name: 'Joondalup', car: 'Audi R8 V10 Performance', img: '/wa-04.png', carStyle: 'lotus', passcode: '1984', cutInTarget: 105000, fullTarget: 160000, currentSales: 147200 },
  { id: 'WA-05', state: 'WA', name: 'Booragoon (Garden City)', car: 'Lamborghini Revuelto', img: '/wa-05.png', carStyle: 'lotus', passcode: '1985', cutInTarget: 105000, fullTarget: 155000, currentSales: 158100 },
  { id: 'WA-06', state: 'WA', name: 'Midland', car: 'Ferrari F8 Tributo', img: '/wa-06.png', carStyle: 'wedge', passcode: '1986', cutInTarget: 95000, fullTarget: 145000, currentSales: 181250 },
  { id: 'WA-07', state: 'WA', name: 'Morley Galleria', car: 'Lamborghini Huracán Tecnica', img: '/wa-07.png', carStyle: 'wedge', passcode: '1987', cutInTarget: 95000, fullTarget: 140000, currentSales: 112000 },
  { id: 'WA-08', state: 'WA', name: 'Innaloo', car: 'Porsche 911 GT3 RS', img: '/wa-08.png', carStyle: 'wedge', passcode: '1988', cutInTarget: 90000, fullTarget: 135000, currentSales: 137700 },
  { id: 'WA-09', state: 'WA', name: 'Cockburn Gateway', car: 'Lamborghini Aventador LP 700-4', img: '/wa-09.png', carStyle: 'lotus', passcode: '1989', cutInTarget: 90000, fullTarget: 135000, currentSales: 105300 },
  { id: 'WA-10', state: 'WA', name: 'Mandurah', car: 'McLaren 750S', img: '/wa-10.png', carStyle: 'lotus', passcode: '1990', cutInTarget: 85000, fullTarget: 130000, currentSales: 98800 },
  { id: 'WA-11', state: 'WA', name: 'Rockingham', car: 'McLaren P1', img: '/wa-11.png', carStyle: 'wedge', passcode: '1991', cutInTarget: 85000, fullTarget: 130000, currentSales: 132600 },
  { id: 'WA-12', state: 'WA', name: 'Whitford City', car: 'Porsche 911 GT3', img: '/wa-12.png', carStyle: 'lotus', passcode: '1992', cutInTarget: 80000, fullTarget: 125000, currentSales: 93750 },
  { id: 'WA-13', state: 'WA', name: 'Belmont Forum', car: 'McLaren 765LT', img: '/wa-13.png', carStyle: 'wedge', passcode: '1993', cutInTarget: 75000, fullTarget: 115000, currentSales: 92000 },
  { id: 'WA-14', state: 'WA', name: 'Cannington', car: 'Lamborghini Huracán STO', img: '/wa-14.png', carStyle: 'ferrari', passcode: '1994', cutInTarget: 75000, fullTarget: 115000, currentSales: 116150 },
  { id: 'WA-15', state: 'WA', name: 'Osborne Park', car: 'Ferrari 296 GTB', img: '/wa-15.png', carStyle: 'wedge', passcode: '1995', cutInTarget: 75000, fullTarget: 110000, currentSales: 82500 },
  { id: 'WA-16', state: 'WA', name: 'Myaree', car: 'Lamborghini Huracán Performante', img: '/wa-16.png', carStyle: 'stratos', passcode: '1996', cutInTarget: 70000, fullTarget: 105000, currentSales: 71400 },
  { id: 'WA-17', state: 'WA', name: 'Claremont Quarter', car: 'Ferrari SF90 Stradale', img: '/wa-17.png', carStyle: 'lotus', passcode: '1997', cutInTarget: 70000, fullTarget: 105000, currentSales: 128100 },
  { id: 'WA-18', state: 'WA', name: 'Armadale', car: 'Lamborghini Aventador SV', img: '/wa-18.png', carStyle: 'porsche', passcode: '1998', cutInTarget: 65000, fullTarget: 100000, currentSales: 56000 },
  { id: 'WA-19', state: 'WA', name: 'Fremantle', car: 'Lamborghini Aventador S', img: '/wa-19.png', carStyle: 'wedge', passcode: '1999', cutInTarget: 65000, fullTarget: 100000, currentSales: 79000 },
  { id: 'WA-20', state: 'WA', name: 'Baldivis', car: 'Aston Martin Vantage', img: '/wa-20.png', carStyle: 'wedge', passcode: '2001', cutInTarget: 60000, fullTarget: 95000, currentSales: 96900 },
  { id: 'WA-21', state: 'WA', name: 'Ellenbrook', car: 'Lamborghini Huracán Super Trofeo', img: '/wa-21.png', carStyle: 'ferrari', passcode: '2002', cutInTarget: 60000, fullTarget: 95000, currentSales: 58900 },
  { id: 'WA-22', state: 'WA', name: 'Bunbury', car: 'McLaren Artura', img: '/wa-22.png', carStyle: 'lotus', passcode: '2003', cutInTarget: 55000, fullTarget: 85000, currentSales: 66300 },
  { id: 'WA-23', state: 'WA', name: 'Albany', car: 'Lamborghini Huracán GT3 EVO2', img: '/wa-23.png', carStyle: 'wedge', passcode: '2004', cutInTarget: 50000, fullTarget: 80000, currentSales: 44000 },
  { id: 'WA-24', state: 'WA', name: 'Geraldton', car: 'Bugatti Chiron Pur Sport', img: '/wa-24.png', carStyle: 'lotus', passcode: '2005', cutInTarget: 50000, fullTarget: 80000, currentSales: 64800 }
];

const SA_FLEET = [
  { id: 'SA-01', state: 'SA', name: 'Rundle Mall (Adelaide City)', car: 'Lamborghini Aventador SVJ', img: '/wa-01.png', carStyle: 'wedge', passcode: '2101', cutInTarget: 120000, fullTarget: 180000, currentSales: 194400 },
  { id: 'SA-02', state: 'SA', name: 'Marion', car: 'McLaren 720S', img: '/wa-02.png', carStyle: 'ferrari', passcode: '2102', cutInTarget: 115000, fullTarget: 175000, currentSales: 182000 },
  { id: 'SA-03', state: 'SA', name: 'Tea Tree Plaza', car: 'Lamborghini Huracán EVO', img: '/wa-03.png', carStyle: 'ferrari', passcode: '2103', cutInTarget: 105000, fullTarget: 160000, currentSales: 152000 },
  { id: 'SA-04', state: 'SA', name: 'West Lakes', car: 'Audi R8 V10 Performance', img: '/wa-04.png', carStyle: 'lotus', passcode: '2104', cutInTarget: 95000, fullTarget: 145000, currentSales: 147900 },
  { id: 'SA-05', state: 'SA', name: 'Elizabeth', car: 'Lamborghini Revuelto', img: '/wa-05.png', carStyle: 'lotus', passcode: '2105', cutInTarget: 90000, fullTarget: 135000, currentSales: 118800 },
  { id: 'SA-06', state: 'SA', name: 'Colonnades (Noarlunga)', car: 'Ferrari F8 Tributo', img: '/wa-06.png', carStyle: 'wedge', passcode: '2106', cutInTarget: 85000, fullTarget: 130000, currentSales: 135200 },
  { id: 'SA-07', state: 'SA', name: 'Munno Para', car: 'Lamborghini Huracán Tecnica', img: '/wa-07.png', carStyle: 'wedge', passcode: '2107', cutInTarget: 80000, fullTarget: 120000, currentSales: 96000 },
  { id: 'SA-08', state: 'SA', name: 'Gepps Cross', car: 'Porsche 911 GT3 RS', img: '/wa-08.png', carStyle: 'wedge', passcode: '2108', cutInTarget: 75000, fullTarget: 115000, currentSales: 116150 },
  { id: 'SA-09', state: 'SA', name: 'Mile End', car: 'Lamborghini Aventador LP 700-4', img: '/wa-09.png', carStyle: 'lotus', passcode: '2109', cutInTarget: 75000, fullTarget: 110000, currentSales: 88000 },
  { id: 'SA-10', state: 'SA', name: 'Melrose Park', car: 'McLaren 750S', img: '/wa-10.png', carStyle: 'lotus', passcode: '2110', cutInTarget: 70000, fullTarget: 105000, currentSales: 81900 },
  { id: 'SA-11', state: 'SA', name: 'Modbury', car: 'McLaren P1', img: '/wa-11.png', carStyle: 'wedge', passcode: '2111', cutInTarget: 65000, fullTarget: 100000, currentSales: 102000 },
  { id: 'SA-12', state: 'SA', name: 'Mount Barker', car: 'Porsche 911 GT3', img: '/wa-12.png', carStyle: 'lotus', passcode: '2112', cutInTarget: 55000, fullTarget: 85000, currentSales: 66300 },
  { id: 'SA-13', state: 'SA', name: 'Mount Gambier', car: 'McLaren 765LT', img: '/wa-13.png', carStyle: 'wedge', passcode: '2113', cutInTarget: 50000, fullTarget: 80000, currentSales: 60800 }
];

const NT_FLEET = [
  { id: 'NT-01', state: 'NT', name: 'Casuarina (Darwin)', car: 'Lamborghini Aventador SVJ', img: '/wa-01.png', carStyle: 'wedge', passcode: '2201', cutInTarget: 95000, fullTarget: 145000, currentSales: 150800 },
  { id: 'NT-02', state: 'NT', name: 'Palmerston', car: 'McLaren 720S', img: '/wa-02.png', carStyle: 'ferrari', passcode: '2202', cutInTarget: 75000, fullTarget: 115000, currentSales: 96600 }
];

const REGION_CONFIGS = {
  WA: {
    code: 'WA',
    label: 'Western Australia',
    shortLabel: 'WA',
    fleet: WA_FLEET,
    vaultMaxHp: 60000,
    poolTotal: 1400,
    fyfSplit: [
      { rank: 1, label: '1ST PLACE', fyf: 450 },
      { rank: 2, label: '2ND PLACE', fyf: 350 },
      { rank: 3, label: '3RD PLACE', fyf: 250 },
      { rank: 4, label: '4TH PLACE', fyf: 200 },
      { rank: 5, label: '5TH PLACE', fyf: 150 }
    ]
  },
  SA: {
    code: 'SA',
    label: 'South Australia',
    shortLabel: 'SA',
    fleet: SA_FLEET,
    vaultMaxHp: 32500,
    poolTotal: 700,
    fyfSplit: [
      { rank: 1, label: '1ST PLACE', fyf: 250 },
      { rank: 2, label: '2ND PLACE', fyf: 175 },
      { rank: 3, label: '3RD PLACE', fyf: 125 },
      { rank: 4, label: '4TH PLACE', fyf: 90 },
      { rank: 5, label: '5TH PLACE', fyf: 60 }
    ]
  },
  NT: {
    code: 'NT',
    label: 'Northern Territory',
    shortLabel: 'NT',
    fleet: NT_FLEET,
    vaultMaxHp: 6000,
    poolTotal: 300,
    fyfSplit: [
      { rank: 1, label: '1ST PLACE', fyf: 200 },
      { rank: 2, label: '2ND PLACE', fyf: 100 }
    ]
  }
};

function getInitialRegionCode() {
  if (typeof window === 'undefined') return 'WA';
  const params = new URLSearchParams(window.location.search);
  const paramState = (params.get('state') || 'WA').toUpperCase();
  return REGION_CONFIGS[paramState] ? paramState : 'WA';
}

function buildVaultLocks(vaultMaxHp) {
  const step1 = Math.round((vaultMaxHp * 2) / 3);
  const step2 = Math.round(vaultMaxHp / 3);
  return [
    {
      id: 1,
      name: 'LOCK 01: OUTER PERIMETER GATE',
      thresholdMin: step1,
      briefcasePrize: 'BRIEFCASE #1: $250 SAMSUNG MERCH DROP'
    },
    {
      id: 2,
      name: 'LOCK 02: BIOMETRIC LASER GRID',
      thresholdMin: step2,
      briefcasePrize: 'BRIEFCASE #2: TM COFFEE & DONUTS RUN'
    },
    {
      id: 3,
      name: 'LOCK 03: STAR ISLAND MAIN VAULT',
      thresholdMin: 0,
      briefcasePrize: 'BRIEFCASE #3: TM FLOOR TAKEOVER (2HR DEMO COVER + COFFEES)'
    }
  ];
}

const buildPayphoneHits = (region) => ({
  1: {
    week: 1,
    codename: 'OPERATION: HOTLINE MIAMI',
    caller: 'UNKNOWN VOICE // OCEAN DRIVE PAYPHONE',
    target: `First ${region.code === 'NT' ? 'crew' : '5 ' + region.code + ' crews'} to hit their Cut-In unit target earn +2 Bonus Nitro Charges for the Star Island Vault.`,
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
    target: `Highest unit % lift from Friday to Sunday across ${region.code} unlocks Gold Chrome trim & +2 Bonus Nitro Charges.`,
    reward: '+2 NITRO CHARGES + GOLD CHROME'
  },
  4: {
    week: 4,
    codename: 'OPERATION: FINAL GETAWAY',
    caller: 'BOSS // STAR ISLAND VAULT ROOF',
    target: `All hands on deck before June 27: hit your Cut-In minimum to qualify for the $${region.poolTotal.toLocaleString()} FYF Reward Pool and crack the final vault lock!`,
    reward: `$${region.poolTotal.toLocaleString()} FILL YOUR FRIDGE POOL`
  }
});

// ============================================================================
// 3. CUSTOM VISUAL COMPONENTS (BRAND LOGOS, FULL-SKY BACKDROP & SUPERCARS)
// ============================================================================
const BrandLogosBar = ({ regionCode = 'WA', onSamsungTap }) => {
  const [samsungErr, setSamsungErr] = useState(false);
  const [jbErr, setJbErr] = useState(false);

  return (
    <div className="flex items-center gap-2 bg-[#1a0b30]/90 border border-white/15 px-3 py-1.5 rounded-full backdrop-blur-md">
      <button
        type="button"
        onClick={() => onSamsungTap && onSamsungTap()}
        className="flex items-center cursor-pointer active:scale-95 transition-transform"
        aria-label="Samsung"
      >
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
      </button>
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
          JB HI-FI {regionCode}
        </span>
      )}
      <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/35">
        {regionCode}
      </span>
    </div>
  );
};

const HowToPlayStrip = () => (
  <div className="grid grid-cols-3 gap-1.5 text-center">
    <div className="bg-[#120822]/90 border border-[#00f0ff]/35 rounded-xl py-2 px-1.5">
      <div className="font-vice text-sm text-[#00f0ff] tracking-wide">1. HIT CUT-IN</div>
      <div className="text-[9px] text-purple-200/80 font-semibold leading-tight mt-0.5">
        Reach min. units to qualify (syncs weekly)
      </div>
    </div>
    <div className="bg-[#120822]/90 border border-[#ff2a85]/35 rounded-xl py-2 px-1.5">
      <div className="font-vice text-sm text-[#ff85b8] tracking-wide">2. WEEKLY CHECK-IN</div>
      <div className="text-[9px] text-purple-200/80 font-semibold leading-tight mt-0.5">
        Once a week = +3 Free Nitro
      </div>
    </div>
    <div className="bg-[#120822]/90 border border-[#ffcc00]/35 rounded-xl py-2 px-1.5">
      <div className="font-vice text-sm text-[#ffcc00] tracking-wide">3. VAULT &amp; FYF POOL</div>
      <div className="text-[9px] text-purple-200/80 font-semibold leading-tight mt-0.5">
        Top eligible crews win FYF
      </div>
    </div>
  </div>
);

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
      <img
        src="/hero-banner.png"
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-60 pointer-events-none"
      />

      {/* Decorative Sunset Horizon Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(16, 12, 36, 0.72) 0%, rgba(45, 22, 72, 0.45) 38%, rgba(255, 112, 92, 0.24) 70%, rgba(16, 12, 36, 0.90) 100%)'
        }}
      />

      <svg
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[380px] sm:w-[540px] opacity-40 pointer-events-none"
        viewBox="0 0 400 220"
        fill="none"
      >
        <defs>
          <radialGradient id="leonidaSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7d6" />
            <stop offset="40%" stopColor="#ff9e64" />
            <stop offset="78%" stopColor="#ff3b7a" />
            <stop offset="100%" stopColor="#ff3b7a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="175" r="165" fill="url(#leonidaSun)" />
      </svg>

      {shootingStarKey > 0 && (
        <div
          key={shootingStarKey}
          className="absolute top-16 left-16 w-32 h-[2px] bg-gradient-to-r from-transparent via-white to-[#ffcc00] rounded-full animate-shooting-star pointer-events-none z-10"
        />
      )}

      {cheatCashRain && (
        <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <span
              key={i}
              style={{ left: `${6 + i * 9.5}%`, animationDelay: `${i * 0.16}s` }}
              className="absolute -top-4 font-vice text-sm px-1.5 py-0.5 rounded bg-[#00f0ff] text-[#120822] animate-cash-fall shadow"
            >
              FYF BONUS
            </span>
          ))}
        </div>
      )}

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

      {/* 1. VCPD Helicopter hovering mid-air */}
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

      {/* 2. Speedboat gently bobbing on the bay water */}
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

      {/* 3. Galaxy Billboard along Ocean Drive */}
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

      <div
        className="absolute bottom-0 inset-x-0 h-40 opacity-30 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(255, 59, 122, 0.22) 55%, rgba(0, 240, 255, 0.28) 100%)'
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
          style={{ filter: `drop-shadow(0 4px 10px ${glowColor})` }}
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
      <path
        d="M12 38 L22 28 L58 17 L102 17 L134 26 L150 32 L148 40 L12 40 Z"
        fill="#1b0d33"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M56 20 L96 20 L114 27 L46 27 Z"
        fill={stretchReached ? '#ffcc00' : '#00f0ff'}
        fillOpacity="0.28"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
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
      if (currentRow.some((cell) => cell !== '')) rows.push(currentRow);
      currentRow = [];
      currentVal = '';
    } else {
      currentVal += char;
    }
  }
  if (currentVal !== '' || currentRow.length > 0) {
    currentRow.push(currentVal.trim());
    if (currentRow.some((cell) => cell !== '')) rows.push(currentRow);
  }
  return rows;
}

function parseNumeric(val, fallback = 0) {
  if (val === undefined || val === null) return fallback;
  const cleaned = String(val).replace(/[^0-9.-]/g, '');
  const parsed = parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function getWeekKey() {
  const now = new Date();
  const onejan = new Date(now.getFullYear(), 0, 1);
  const weekNum = Math.ceil(((now - onejan) / 86400000 + onejan.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${weekNum}`;
}

// ============================================================================
// 5. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [regionCode, setRegionCode] = useState(() => getInitialRegionCode());
  const region = REGION_CONFIGS[regionCode] || REGION_CONFIGS.WA;
  const VAULT_MAX_HP = region.vaultMaxHp;
  const TOP5_FYF_SPLIT = region.fyfSplit;
  const INITIAL_VAULT_LOCKS = useMemo(
    () => buildVaultLocks(region.vaultMaxHp),
    [region.vaultMaxHp]
  );

  const STORAGE_KEY = `vice_city_hustle_${region.code.toLowerCase()}_v3`;

  const loadSavedForRegion = (code) => {
    try {
      const raw = localStorage.getItem(`vice_city_hustle_${code.toLowerCase()}_v3`);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const saved = useMemo(() => loadSavedForRegion(regionCode), [regionCode]);

  const [enteredCity, setEnteredCity] = useState(saved?.enteredCity ?? false);
  const [activeTab, setActiveTab] = useState('fleet');
  const [muted, setMuted] = useState(false);

  const [stores, setStores] = useState(saved?.stores ?? region.fleet);
  const [loggedStoreId, setLoggedStoreId] = useState(saved?.loggedStoreId ?? null);
  const [searchQuery, setSearchQuery] = useState('');

  const [loginModalStore, setLoginModalStore] = useState(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [detailStoreId, setDetailStoreId] = useState(null);

  const [bonusCharges, setBonusCharges] = useState(saved?.bonusCharges ?? {});
  const [spentCharges, setSpentCharges] = useState(saved?.spentCharges ?? {});
  const [weeklyCheckIns, setWeeklyCheckIns] = useState(saved?.weeklyCheckIns ?? {});

  const [vaultHp, setVaultHp] = useState(saved?.vaultHp ?? region.vaultMaxHp);
  const [plantedCharges, setPlantedCharges] = useState([]);
  const [lockBreakers, setLockBreakers] = useState(saved?.lockBreakers ?? {});
  const [battleLog, setBattleLog] = useState(
    saved?.battleLog ?? [
      {
        id: 'init-1',
        storeName: region.fleet[0]?.name || 'Flagship Crew',
        car: region.fleet[0]?.car || 'Infernus White V12',
        lockName: 'OUTER PERIMETER GATE',
        damage: 200,
        isCrit: true,
        timestamp: '19:86'
      }
    ]
  );

  const [floatingHits, setFloatingHits] = useState([]);
  const [vaultShaking, setVaultShaking] = useState(false);

  const [vaultClosedErr, setVaultClosedErr] = useState(false);
  const [vaultOpenErr, setVaultOpenErr] = useState(false);
  const [payphoneImgErr, setPayphoneImgErr] = useState(false);
  const [c4ImgErr, setC4ImgErr] = useState(false);
  const [briefcaseImgErr, setBriefcaseImgErr] = useState(false);
  const [fixerImgErr, setFixerImgErr] = useState(false);

  const [orionStep, setOrionStep] = useState(0);
  const [orionUnlocked, setOrionUnlocked] = useState(false);
  const [chopperSirenActive, setChopperSirenActive] = useState(false);
  const [speedboatBoosted, setSpeedboatBoosted] = useState(false);
  const [nightVisionMode, setNightVisionMode] = useState(false);
  const [cheatTapCount, setCheatTapCount] = useState(0);
  const [cheatCashRain, setCheatCashRain] = useState(false);
  const [radioStation, setRadioStation] = useState('LEONIDA HEAT');
  const [easterToast, setEasterToast] = useState('');
  const [shootingStarKey, setShootingStarKey] = useState(0);
  const [intelIndex, setIntelIndex] = useState(0);

  // Secret Easter Egg: Feed Wasif Pizza Mini-Game
  const [wasifTapCount, setWasifTapCount] = useState(0);
  const [wasifGameOpen, setWasifGameOpen] = useState(false);
  const [wasifActive, setWasifActive] = useState(false);
  const [wasifScore, setWasifScore] = useState(0);
  const [wasifHighScore, setWasifHighScore] = useState(() => {
    try {
      return parseInt(localStorage.getItem('wasif_pizza_highscore') || '0', 10) || 0;
    } catch {
      return 0;
    }
  });
  const [wasifTimeLeft, setWasifTimeLeft] = useState(15);
  const [wasifPos, setWasifPos] = useState({ x: 50, y: 50 });
  const [wasifQuote, setWasifQuote] = useState('NO PIZZA!');
  const [wasifImgErr, setWasifImgErr] = useState(false);
  const [wasifHitFlash, setWasifHitFlash] = useState(false);
  const [wasifMouthOpen, setWasifMouthOpen] = useState(false);

  // Secret Easter Egg #2: Charlie's Lawn Mini-Game (Tap Samsung Logo 5x)
  const [samsungTapCount, setSamsungTapCount] = useState(0);
  const [lawnGameOpen, setLawnGameOpen] = useState(false);
  const [lawnActive, setLawnActive] = useState(false);
  const [lawnTimeLeft, setLawnTimeLeft] = useState(60);
  const [lawnGrid, setLawnGrid] = useState([]);
  const [charliePos, setCharliePos] = useState({ x: 3, y: 2 });
  const [lawnStatusMsg, setLawnStatusMsg] = useState('MOW, PATCH & YANK!');
  const [goldenGnomeFound, setGoldenGnomeFound] = useState(false);
  const [pizzaBoostTimer, setPizzaBoostTimer] = useState(0);

  const LAWN_COLS = 8;
  const LAWN_ROWS = 6;

  const generateLawnGrid = () => {
    const tiles = [];
    for (let y = 0; y < LAWN_ROWS; y++) {
      for (let x = 0; x < LAWN_COLS; x++) {
        // Hidden shiny metallic tile in the back corner (7, 5)
        if (x === LAWN_COLS - 1 && y === LAWN_ROWS - 1) {
          tiles.push('shiny');
        } else if (x === 1 && y === 1) {
          tiles.push('gnome');
        } else if ((x + y * 3) % 7 === 0) {
          tiles.push('brown');
        } else if ((x * 2 + y) % 6 === 0) {
          tiles.push('weed');
        } else if (x === 3 && y === 2) {
          tiles.push('mowed');
        } else {
          tiles.push('tall');
        }
      }
    }
    return tiles;
  };

  const lawnRating = useMemo(() => {
    if (!lawnGrid.length) return 0;
    const cleanCount = lawnGrid.filter((t) => t === 'mowed' || t === 'gnome' || t === 'pizza').length;
    return Math.round((cleanCount / lawnGrid.length) * 100);
  }, [lawnGrid]);

  const handleSamsungLogoTap = () => {
    const next = samsungTapCount + 1;
    setSamsungTapCount(next);
    if (next >= 5) {
      setSamsungTapCount(0);
      setLawnGameOpen(true);
      setLawnActive(false);
      setLawnTimeLeft(60);
      setGoldenGnomeFound(false);
      setPizzaBoostTimer(0);
      setLawnGrid(generateLawnGrid());
      setCharliePos({ x: 3, y: 2 });
      setLawnStatusMsg('FIX IT BEFORE DUSK!');
      soundEngine.playChime(440, 880, 0.22);
      triggerEasterToast("SECRET UNLOCKED: CHARLIE'S LAWN!");
    } else if (next >= 3) {
      soundEngine.playChime(380 + next * 70, 560 + next * 70, 0.08);
      triggerEasterToast(`${5 - next} more taps...`);
    }
  };

  const startLawnGame = () => {
    setLawnGrid(generateLawnGrid());
    setCharliePos({ x: 3, y: 2 });
    setLawnTimeLeft(60);
    setGoldenGnomeFound(false);
    setPizzaBoostTimer(0);
    setLawnActive(true);
    setLawnStatusMsg('GO! GO! GO!');
    soundEngine.playEngineRev();
  };

  const moveCharlie = (dx, dy) => {
    if (!lawnActive) return;
    setCharliePos((prev) => {
      const nx = Math.max(0, Math.min(LAWN_COLS - 1, prev.x + dx));
      const ny = Math.max(0, Math.min(LAWN_ROWS - 1, prev.y + dy));
      const idx = ny * LAWN_COLS + nx;
      setLawnGrid((g) => {
        const copy = [...g];
        const tile = copy[idx];
        if (tile === 'tall') {
          copy[idx] = 'mowed';
          soundEngine.playTone(150, 'sawtooth', 0.05, 0.03);
        } else if (tile === 'brown') {
          copy[idx] = 'mowed';
          setLawnStatusMsg('PATCHED!');
          soundEngine.playChime(440, 660, 0.07);
        } else if (tile === 'weed') {
          copy[idx] = 'mowed';
          setLawnStatusMsg('WEED YANKED!');
          soundEngine.playChime(320, 520, 0.08);
        } else if (tile === 'gnome') {
          setLawnStatusMsg('OUCH! GNOME HIT! -3s');
          setLawnTimeLeft((t) => Math.max(0, t - 3));
          soundEngine.playTone(110, 'square', 0.16, 0.08, 60);
        } else if (tile === 'pizza') {
          copy[idx] = 'mowed';
          setPizzaBoostTimer(6);
          setLawnStatusMsg('WASIF PIZZA BOOST!');
          soundEngine.playNitroBoost();
        } else if (tile === 'shiny') {
          copy[idx] = 'mowed';
          setGoldenGnomeFound(true);
          setLawnStatusMsg('SECRET: GOLDEN GNOME!');
          soundEngine.playChime(523.25, 1046.5, 0.3);
        }
        return copy;
      });
      return { x: nx, y: ny };
    });
  };

  useEffect(() => {
    if (!lawnActive) return;
    const timer = setInterval(() => {
      setLawnTimeLeft((t) => {
        if (t <= 1) {
          setLawnActive(false);
          soundEngine.playChime(280, 140, 0.28);
          return 0;
        }
        // Wasif & Pizza Cameo halfway through
        if (t === 35) {
          setLawnGrid((g) => {
            const copy = [...g];
            if (copy[10] !== 'gnome') copy[10] = 'pizza';
            return copy;
          });
          setLawnStatusMsg('WASIF DROPPED A PIZZA!');
          soundEngine.playPayphoneRing();
        }
        return t - 1;
      });
      setPizzaBoostTimer((b) => Math.max(0, b - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [lawnActive]);

  useEffect(() => {
    if (!lawnActive || !lawnGameOpen) return;
    const onKeyDown = (e) => {
      if (['ArrowUp', 'w', 'W'].includes(e.key)) {
        e.preventDefault();
        moveCharlie(0, -1);
      } else if (['ArrowDown', 's', 'S'].includes(e.key)) {
        e.preventDefault();
        moveCharlie(0, 1);
      } else if (['ArrowLeft', 'a', 'A'].includes(e.key)) {
        e.preventDefault();
        moveCharlie(-1, 0);
      } else if (['ArrowRight', 'd', 'D'].includes(e.key)) {
        e.preventDefault();
        moveCharlie(1, 0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lawnActive, lawnGameOpen]);

  useEffect(() => {
    if (lawnActive && lawnRating >= 100) {
      setLawnActive(false);
      soundEngine.playChime(523.25, 1046.5, 0.35);
      setLawnStatusMsg(goldenGnomeFound ? 'TRUE ENDING: GOLDEN GNOME!' : 'HOA APPROVED! 100%!');
    }
  }, [lawnActive, lawnRating, goldenGnomeFound]);

  const handleHeaderLogoTap = () => {
    const next = wasifTapCount + 1;
    setWasifTapCount(next);
    if (next >= 5) {
      setWasifTapCount(0);
      setWasifGameOpen(true);
      setWasifActive(false);
      setWasifTimeLeft(15);
      setWasifScore(0);
      setWasifQuote('NO PIZZA!');
      soundEngine.playChime(523.25, 1046.5, 0.25);
      triggerEasterToast('SECRET UNLOCKED: FEED WASIF PIZZA!');
    } else if (next >= 3) {
      soundEngine.playChime(440 + next * 80, 660 + next * 80, 0.08);
      triggerEasterToast(`${5 - next} more taps...`);
    }
  };

  const startWasifGame = () => {
    setWasifScore(0);
    setWasifTimeLeft(15);
    setWasifActive(true);
    setWasifQuote('BRO STOP!');
    setWasifPos({ x: 50, y: 50 });
    soundEngine.playEngineRev();
  };

  const handleFeedWasifTap = () => {
    if (!wasifActive) return;
    const quotes = ['NO PIZZA!', 'BRO STOP!', 'NOT AGAIN!', 'I HATE CHEESE!', 'WHY?!', 'STOPPP!'];
    soundEngine.playChime(680, 1180, 0.09);
    setWasifHitFlash(true);
    setWasifMouthOpen(true);
    setTimeout(() => {
      setWasifHitFlash(false);
      setWasifMouthOpen(false);
    }, 240);
    setWasifScore((s) => {
      const ns = s + 1;
      if (ns > wasifHighScore) {
        setWasifHighScore(ns);
        try {
          localStorage.setItem('wasif_pizza_highscore', String(ns));
        } catch {
          // ignore
        }
      }
      return ns;
    });
    setWasifQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    setWasifPos({
      x: 16 + Math.random() * 68,
      y: 22 + Math.random() * 56
    });
  };

  useEffect(() => {
    if (!wasifActive) return;
    const timer = setInterval(() => {
      setWasifTimeLeft((t) => {
        if (t <= 1) {
          setWasifActive(false);
          soundEngine.playChime(320, 180, 0.28);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [wasifActive]);

  useEffect(() => {
    if (!wasifActive) return;
    const mover = setInterval(() => {
      setWasifPos({
        x: 16 + Math.random() * 68,
        y: 22 + Math.random() * 56
      });
    }, 1150);
    return () => clearInterval(mover);
  }, [wasifActive]);

  useEffect(() => {
    if (!wasifActive) {
      setWasifMouthOpen(false);
      return;
    }
    const chomper = setInterval(() => {
      setWasifMouthOpen((open) => !open);
    }, 450);
    return () => clearInterval(chomper);
  }, [wasifActive]);

  const [activePayphoneWeek, setActivePayphoneWeek] = useState(saved?.activePayphoneWeek ?? 1);
  const [payphoneHits, setPayphoneHits] = useState(
    saved?.payphoneHits ?? buildPayphoneHits(region)
  );
  const [payphoneModalOpen, setPayphoneModalOpen] = useState(false);
  const [payphoneUnread, setPayphoneUnread] = useState(true);

  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminPinError, setAdminPinError] = useState('');
  const [syncStatus, setSyncStatus] = useState({
    state: 'idle',
    message: 'Ready to sync weekly sales from Google Sheets',
    lastSynced: saved?.lastSynced ?? null,
    rowsParsed: 0
  });
  const [adminGrantStoreId, setAdminGrantStoreId] = useState(region.fleet[0]?.id || 'WA-01');
  const [adminToast, setAdminToast] = useState('');

  const triggerEasterToast = (msg) => {
    setEasterToast(msg);
    setTimeout(() => setEasterToast(''), 3200);
  };

  const handleOrionStarTap = (idx) => {
    soundEngine.playChime(587 + idx * 110, 920 + idx * 110, 0.16);
    setShootingStarKey((k) => k + 1);
    if (idx === orionStep) {
      const next = orionStep + 1;
      setOrionStep(next);
      if (next >= 3) {
        setOrionUnlocked(true);
        triggerEasterToast("CONSTELLATION ALIGNED! ORION'S BELT UNLOCKED.");
      }
    } else {
      setOrionStep(1);
    }
  };

  const handleChopperTap = () => {
    soundEngine.playChime(660, 440, 0.18);
    setChopperSirenActive((prev) => !prev);
    triggerEasterToast('VCPD 5-STAR PURSUIT SIREN TOGGLED!');
  };

  const handleSpeedboatTap = () => {
    soundEngine.playNitroBoost();
    setSpeedboatBoosted(true);
    setTimeout(() => setSpeedboatBoosted(false), 1800);
    triggerEasterToast('OCEAN DRIVE HYDRO-BOOST ENGAGED!');
  };

  const handleBillboardTap = () => {
    soundEngine.playChime(523.25, 1046.5, 0.15);
    setNightVisionMode((prev) => !prev);
    triggerEasterToast('GALAXY AI NIGHT-VISION SHADER TOGGLED!');
  };

  const handleCheatTap = () => {
    const next = cheatTapCount + 1;
    setCheatTapCount(next);
    if (next >= 5) {
      setCheatTapCount(0);
      setCheatCashRain(true);
      soundEngine.playChime(784, 1568, 0.28);
      triggerEasterToast('CHEAT ACTIVATED: FYF BONUS RAIN!');
      setTimeout(() => setCheatCashRain(false), 3200);
    }
  };

  const handleCycleRadio = () => {
    const stations = ['LEONIDA HEAT', 'VICE WAVE 103', 'FLASH FM 98.5', 'OFF'];
    const next = stations[(stations.indexOf(radioStation) + 1) % stations.length];
    setRadioStation(next);
    if (next === 'OFF') {
      soundEngine.stopRadio();
      soundEngine.playChime(380, 220, 0.1);
      triggerEasterToast('RADIO OFF');
    } else {
      soundEngine.startRadio(next);
      triggerEasterToast(`NOW PLAYING: ${next}`);
    }
  };

  const handlePasscodeSubmit = (e) => {
    if (e) e.preventDefault();
    if (!loginModalStore) return;
    if (passcodeInput.trim() === loginModalStore.passcode) {
      soundEngine.playEngineRev();
      setLoggedStoreId(loginModalStore.id);
      setDetailStoreId(loginModalStore.id);
      setLoginModalStore(null);
      setLoginError('');
    } else {
      soundEngine.playChime(220, 160, 0.18);
      setLoginError('INVALID CREW PIN. TRY AGAIN.');
    }
  };

  const handleQuickDemoLogin = (store) => {
    soundEngine.playEngineRev();
    setLoggedStoreId(store.id);
    setDetailStoreId(store.id);
    setLoginModalStore(null);
  };

  const handleEnterViceCity = () => {
    soundEngine.playEngineRev();
    setEnteredCity(true);
  };

  const handleStoreCardClick = (store) => {
    if (loggedStoreId === store.id) {
      soundEngine.playChime(587.33, 880, 0.12);
      setDetailStoreId(store.id);
    } else {
      soundEngine.playChime(440, 659.25, 0.12);
      setLoginModalStore(store);
      setPasscodeInput('');
      setLoginError('');
    }
  };

  const handleWeeklyCheckIn = (storeId) => {
    const currentWeekKey = getWeekKey();
    const existing = weeklyCheckIns[storeId] || { lastWeek: '', streak: 0 };
    if (existing.lastWeek === currentWeekKey) return;
    soundEngine.playNitroBoost();
    setWeeklyCheckIns((prev) => ({
      ...prev,
      [storeId]: { lastWeek: currentWeekKey, streak: existing.streak + 1 }
    }));
    setBonusCharges((prev) => ({
      ...prev,
      [storeId]: (prev[storeId] || 0) + 3
    }));
    triggerEasterToast('WEEKLY CHECK-IN CLAIMED! +3 FREE NITRO CHARGES.');
  };

  const handleSwitchRegion = (nextCode) => {
    const target = REGION_CONFIGS[nextCode];
    if (!target) return;
    soundEngine.playChime(523.25, 783.99, 0.14);

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextCode === 'WA') {
        url.searchParams.delete('state');
      } else {
        url.searchParams.set('state', nextCode.toLowerCase());
      }
      window.history.replaceState({}, '', url.toString());
    }

    const nextSaved = loadSavedForRegion(nextCode);
    setRegionCode(nextCode);
    setStores(nextSaved?.stores ?? target.fleet);
    setLoggedStoreId(nextSaved?.loggedStoreId ?? null);
    setBonusCharges(nextSaved?.bonusCharges ?? {});
    setSpentCharges(nextSaved?.spentCharges ?? {});
    setWeeklyCheckIns(nextSaved?.weeklyCheckIns ?? {});
    setVaultHp(nextSaved?.vaultHp ?? target.vaultMaxHp);
    setLockBreakers(nextSaved?.lockBreakers ?? {});
    setPlantedCharges([]);
    setBattleLog(
      nextSaved?.battleLog ?? [
        {
          id: `init-${nextCode}`,
          storeName: target.fleet[0]?.name || 'Flagship Crew',
          car: target.fleet[0]?.car || 'Infernus White V12',
          lockName: 'OUTER PERIMETER GATE',
          damage: 200,
          isCrit: true,
          timestamp: '19:86'
        }
      ]
    );
    setPayphoneHits(nextSaved?.payphoneHits ?? buildPayphoneHits(target));
    setAdminGrantStoreId(target.fleet[0]?.id || '');
    triggerAdminToast(`SWITCHED TO ${target.label.toUpperCase()} (${target.fleet.length} STORES)`);
  };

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
          weeklyCheckIns,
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
    STORAGE_KEY,
    enteredCity,
    stores,
    loggedStoreId,
    bonusCharges,
    spentCharges,
    weeklyCheckIns,
    vaultHp,
    lockBreakers,
    battleLog,
    activePayphoneWeek,
    payphoneHits,
    syncStatus.lastSynced
  ]);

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
    if (!next) soundEngine.playChime(587.33, 880, 0.12);
  };

  const enrichedStores = useMemo(() => {
    return stores.map((s) => {
      const pct = s.fullTarget > 0 ? Math.round((s.currentSales / s.fullTarget) * 1000) / 10 : 0;
      const cutInReached = s.currentSales >= s.cutInTarget;
      const fullReached = pct >= 100;
      const stretchReached = pct >= 120;

      // Unit targets computed cleanly from ASP (or directly synced if unit columns exist)
      const cutInUnits = s.cutInUnits ?? Math.round(s.cutInTarget / UNIT_ASP);
      const fullUnits = s.fullUnits ?? Math.round(s.fullTarget / UNIT_ASP);
      const currentUnits = s.currentUnits ?? Math.round(s.currentSales / UNIT_ASP);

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
        cutInUnits,
        fullUnits,
        currentUnits,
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

  const tickerHeadlines = useMemo(() => {
    const top1 = rankedStores[0];
    const top2 = rankedStores[1];
    const recentStrike = battleLog[0];
    const items = [];
    if (top1 && top2) {
      const gap = Math.max(0.1, Math.round((top1.pct - top2.pct) * 10) / 10);
      items.push(
        `${region.code} TURF LEADER: ${top1.name.toUpperCase()} (${top1.pct}%) LEADS ${top2.name.toUpperCase()} BY +${gap}%`
      );
    }
    if (recentStrike && recentStrike.damage > 0) {
      items.push(
        `VAULT STRIKE: ${recentStrike.storeName.toUpperCase()} DEALT ${recentStrike.damage} DMG ON ${recentStrike.lockName}`
      );
    }
    items.push(
      `ELIGIBILITY: HIT YOUR CUT-IN MINIMUM TO QUALIFY FOR THE $${region.poolTotal.toLocaleString()} ${region.code} FYF REWARD POOL`
    );
    items.push(
      isDoubleHeatActive
        ? 'WEEKEND DOUBLE-HEAT: 25% CRITICAL HIT ODDS ON ALL VAULT CHARGES!'
        : 'WEEKLY SHIFT CHECK-IN: +3 FREE NITRO • UNIT SALES SYNC WEEKLY'
    );
    return items;
  }, [rankedStores, battleLog, isDoubleHeatActive, region]);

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

  const activeLockIndex = useMemo(() => {
    const lock1Min = INITIAL_VAULT_LOCKS[0]?.thresholdMin ?? 0;
    const lock2Min = INITIAL_VAULT_LOCKS[1]?.thresholdMin ?? 0;
    if (vaultHp > lock1Min) return 0;
    if (vaultHp > lock2Min) return 1;
    if (vaultHp > 0) return 2;
    return 3;
  }, [vaultHp, INITIAL_VAULT_LOCKS]);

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
    const lock1Threshold = INITIAL_VAULT_LOCKS[0]?.thresholdMin ?? 0;
    const lock2Threshold = INITIAL_VAULT_LOCKS[1]?.thresholdMin ?? 0;

    setPlantedCharges((prev) => [
      ...prev,
      { id: chargeId, storeName: strikerStore.name, x: posX, y: posY }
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
        if (prevHp > lock1Threshold && nextHp <= lock1Threshold) {
          setLockBreakers((b) => ({ ...b, 1: strikerStore.name }));
        }
        if (prevHp > lock2Threshold && nextHp <= lock2Threshold) {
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
        { id: hitId, damage, isCrit, left: `${posX}%`, top: `${posY}%` }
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
      message: 'Fetching Fleet Register & Weekly Sales (GID 230027)...'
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
          (h) => h.includes('sale') || h.includes('actual') || h.includes('rev') || h.includes('unit') || h.includes('total')
        );

        for (let i = 1; i < salesRows.length; i++) {
          const r = salesRows[i];
          const key = (r[idCol >= 0 ? idCol : 0] || '').trim().toUpperCase();
          const val = parseNumeric(r[salesCol >= 0 ? salesCol : r.length - 1], NaN);
          if (key && !Number.isNaN(val)) salesMap[key] = val;
        }
      }

      let updatedCount = 0;
      setStores((prevStores) =>
        prevStores.map((store) => {
          let updated = { ...store };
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
        message: `Live CSV Sync Complete (${Math.max(regRows.length - 1, region.fleet.length)} rows checked)`,
        lastSynced: nowTime,
        rowsParsed: updatedCount
      });
    } catch {
      soundEngine.playChime(240, 180, 0.2);
      setSyncStatus({
        state: 'error',
        message:
          'Unable to reach Google Sheet CSV (ensure sharing is "Anyone with link can view"). Local cache preserved.',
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
      [weekNum]: { ...prev[weekNum], [field]: value }
    }));
  };

  // ============================================================================
  // RENDER: 1. LANDING SPLASH SCREEN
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

        <header className="relative z-20 flex items-center justify-between max-w-lg mx-auto w-full pt-1">
          <BrandLogosBar regionCode={region.code} onSamsungTap={handleSamsungLogoTap} />

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCycleRadio}
              className={`px-2.5 py-1.5 rounded-full border text-[10px] font-extrabold flex items-center gap-1 transition cursor-pointer ${
                radioStation !== 'OFF'
                  ? 'bg-[#ff2a85]/25 border-[#ff2a85] text-[#ffcc00] shadow-[0_0_12px_rgba(255,42,133,0.5)]'
                  : 'bg-[#1a0b30]/90 border-white/15 text-purple-200/80 hover:border-[#00f0ff]'
              }`}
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

        {easterToast && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-[#120822]/95 border-2 border-[#ffcc00] text-[#ffcc00] px-4 py-2 rounded-2xl text-center font-vice text-base tracking-wider shadow-[0_0_25px_rgba(255,204,0,0.65)]">
            {easterToast}
          </div>
        )}

        <main className="relative z-10 max-w-lg mx-auto w-full my-auto py-4 space-y-4">
          <div className="text-center space-y-1.5 pt-6 sm:pt-10">
            <button
              onClick={handleCheatTap}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#120822]/85 border border-[#ff2a85]/70 text-[#ff85b8] text-[10px] font-extrabold uppercase tracking-widest hover:border-[#ffcc00] transition cursor-pointer backdrop-blur-md"
            >
              <Flame className="w-3 h-3 text-[#ffcc00]" />
              <span>
                PARTNER REWARD PROGRAM • MAY 3 – JUNE 27 • {region.fleet.length} {region.code} STORES
              </span>
            </button>

            <h1 className="font-vice text-6xl sm:text-7xl leading-[0.88] chrome-title">
              VICE CITY HUSTLE
            </h1>
            <p className="font-vice text-2xl sm:text-3xl text-[#00f0ff] tracking-widest drop-shadow-[0_0_12px_rgba(0,240,255,0.95)]">
              LEONIDA 2026 • S-SERIES REWARD ({region.label.toUpperCase()})
            </p>
          </div>

          <div className="max-w-xs mx-auto">
            <SupercarVisual
              imgSrc="/wa-01.png"
              styleType="wedge"
              cutInReached={true}
              stretchReached={true}
              size="hero"
            />
          </div>

          {/* Partner Reward Briefing Card */}
          <div className="font-body bg-[#170a2c]/82 backdrop-blur-md border border-[#ff2a85]/45 rounded-2xl p-4 text-left shadow-[0_12px_40px_rgba(0,0,0,0.65)] space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-vice text-lg text-[#ffcc00] tracking-wider flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-[#ff2a85]" />
                {region.code} REWARD BRIEFING
              </span>
              <span className="text-[11px] font-bold text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-0.5 rounded">
                POOL: ${region.poolTotal.toLocaleString()} FYF
              </span>
            </div>

            <p className="text-xs text-purple-100/90 leading-relaxed">
              Rewarding our JB Hi-Fi {region.code} partners for supporting the{' '}
              <span className="text-[#ffcc00] font-bold">Next-Gen Galaxy S-Series (NDA)</span> launch.
              Hit your store&apos;s <span className="text-[#00f0ff] font-bold">Cut-In minimum unit target</span> to be eligible for the{' '}
              <span className="text-[#ffcc00] font-bold">${region.poolTotal.toLocaleString()} Fill Your Fridge Reward Pool</span> (split across the Top {TOP5_FYF_SPLIT.length} eligible crews by % to Target).
            </p>

            <HowToPlayStrip />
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

        {/* SECRET MINI-GAME MODAL: CHARLIE'S LAWN */}
        {lawnGameOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-[#132215] border-2 border-[#4ade80] rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(74,222,128,0.4)]">
              <div className="flex items-center justify-between px-4 py-3 bg-[#0c180e] border-b border-emerald-500/30">
                <div>
                  <h3 className="font-vice text-2xl text-[#4ade80] leading-none tracking-wider">
                    CHARLIE&apos;S LAWN
                  </h3>
                  <p className="text-[10px] text-emerald-200/80 font-semibold">
                    {goldenGnomeFound ? '★ GOLDEN GNOME FOUND!' : 'FIX IT BEFORE DUSK!'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setLawnActive(false);
                    setLawnGameOpen(false);
                  }}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Close Charlie's Lawn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-between px-4 py-2 bg-[#162b19] text-xs font-extrabold border-b border-emerald-500/20">
                <span className="text-[#ffcc00]">TIME: {lawnTimeLeft}s</span>
                <span className="text-[#4ade80] truncate px-2">{lawnStatusMsg}</span>
                <span className="text-[#00f0ff]">{lawnRating}%</span>
              </div>

              <div className="p-3 bg-[#0f1c11]">
                {lawnActive ? (
                  <div className="space-y-3">
                    <div
                      className="grid gap-0.5 border-2 border-emerald-900 rounded-lg overflow-hidden bg-emerald-950"
                      style={{ gridTemplateColumns: `repeat(${LAWN_COLS}, minmax(0, 1fr))` }}
                    >
                      {lawnGrid.map((tile, idx) => {
                        const x = idx % LAWN_COLS;
                        const y = Math.floor(idx / LAWN_COLS);
                        const isCharlie = charliePos.x === x && charliePos.y === y;
                        const stripe = y % 2 === 0 ? 'bg-[#22c55e]' : 'bg-[#16a34a]';
                        const tileClass =
                          tile === 'tall'
                            ? 'bg-[#14532d]'
                            : tile === 'brown'
                            ? 'bg-[#78350f]'
                            : tile === 'weed'
                            ? 'bg-[#166534]'
                            : tile === 'shiny'
                            ? 'bg-[#eab308]/40 animate-pulse'
                            : stripe;

                        return (
                          <div
                            key={idx}
                            className={`aspect-square flex items-center justify-center text-base sm:text-lg ${tileClass}`}
                          >
                            {isCharlie ? (
                              <img
                                src="/charlie-mower.png"
                                alt="Charlie"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                className={`w-full h-full object-contain p-0.5 ${pizzaBoostTimer > 0 ? 'animate-bounce' : ''}`}
                              />
                            ) : tile === 'weed' ? (
                              <img
                                src="/lawn-weed.png"
                                alt="Weed"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                className="w-full h-full object-contain p-0.5"
                              />
                            ) : tile === 'gnome' ? (
                              <img
                                src="/lawn-gnome.png"
                                alt="Gnome"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                className="w-full h-full object-contain p-0.5"
                              />
                            ) : tile === 'pizza' ? (
                              <img
                                src="/pizza-slice.png"
                                alt="Pizza"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                className="w-full h-full object-contain p-0.5 animate-pulse"
                              />
                            ) : tile === 'shiny' ? (
                              '✨'
                            ) : tile === 'tall' ? (
                              <span className="text-[10px] opacity-60">🌿</span>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>

                    {/* Mobile On-Screen D-Pad */}
                    <div className="flex flex-col items-center gap-1 pt-1">
                      <button
                        onClick={() => moveCharlie(0, -1)}
                        className="w-12 h-9 rounded-lg bg-emerald-800/80 border border-emerald-400/50 text-white font-bold active:scale-95 cursor-pointer"
                      >
                        ▲
                      </button>
                      <div className="flex gap-2">
                        <button
                          onClick={() => moveCharlie(-1, 0)}
                          className="w-12 h-9 rounded-lg bg-emerald-800/80 border border-emerald-400/50 text-white font-bold active:scale-95 cursor-pointer"
                        >
                          ◀
                        </button>
                        <button
                          onClick={() => moveCharlie(0, 1)}
                          className="w-12 h-9 rounded-lg bg-emerald-800/80 border border-emerald-400/50 text-white font-bold active:scale-95 cursor-pointer"
                        >
                          ▼
                        </button>
                        <button
                          onClick={() => moveCharlie(1, 0)}
                          className="w-12 h-9 rounded-lg bg-emerald-800/80 border border-emerald-400/50 text-white font-bold active:scale-95 cursor-pointer"
                        >
                          ▶
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-6 text-center space-y-2.5">
                    <div className="flex items-center justify-center">
                      {goldenGnomeFound ? (
                        <img
                          src="/golden-gnome.png"
                          alt="Golden Gnome"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          className="w-36 h-36 object-contain drop-shadow-[0_0_24px_rgba(255,204,0,0.85)] animate-bounce"
                        />
                      ) : (
                        <img
                          src="/charlie-mower-front.png"
                          alt="Charlie's Lawn"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          className="w-40 h-40 sm:w-44 sm:h-44 object-contain drop-shadow-[0_8px_20px_rgba(74,222,128,0.45)]"
                        />
                      )}
                    </div>
                    <div className="font-vice text-3xl text-[#4ade80]">
                      {lawnRating >= 100
                        ? goldenGnomeFound
                          ? 'TRUE ENDING: GOLDEN GNOME!'
                          : 'SUBURBAN LEGEND — 100%!'
                        : lawnTimeLeft === 0
                        ? `DUSK FELL! ${lawnRating}% MOWED`
                        : "CHARLIE'S LAWN"}
                    </div>
                    <p className="text-xs text-emerald-100/85 max-w-xs mx-auto">
                      Use Arrow Keys / WASD or the on-screen D-pad to mow tall grass, patch brown spots, yank weeds, avoid the gnome, and check the shiny corner!
                    </p>
                    <button
                      onClick={startLawnGame}
                      className="mt-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#4ade80] to-[#ffcc00] text-[#0c180e] font-vice text-xl tracking-wider cursor-pointer"
                    >
                      {lawnTimeLeft === 0 || lawnRating >= 100 ? 'PLAY AGAIN' : 'START MOWING'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // RENDER: 2. MAIN APPLICATION SHELL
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

      <header className="sticky top-0 z-30 bg-[#120822]/90 backdrop-blur-md border-b border-[#ff2a85]/35">
        <div className="max-w-xl mx-auto px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundEngine.playChime(520, 380, 0.1);
                setEnteredCity(false);
              }}
              className="p-1.5 rounded-full bg-white/10 border border-white/15 text-[#00f0ff] hover:border-[#00f0ff] transition cursor-pointer shrink-0"
              title="Back to Main Screen"
              aria-label="Back to Main Screen"
            >
              <span className="text-xs font-extrabold leading-none block">←</span>
            </button>
            <button
              onClick={handleHeaderLogoTap}
              className="text-left group cursor-pointer"
              title="Vice City Hustle"
            >
              <div className="font-vice text-2xl leading-none tracking-wider bg-gradient-to-r from-white via-[#00f0ff] to-[#ff2a85] bg-clip-text text-transparent">
                VICE CITY HUSTLE • {region.code}
              </div>
              <div className="text-[10px] font-bold text-purple-300/75 tracking-widest">
                PARTNER REWARD • MAY 3 – JUNE 27
              </div>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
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

            <button
              onClick={toggleMute}
              className="p-2 rounded-full bg-[#1d0e36] border border-white/15 text-[#00f0ff] hover:border-[#00f0ff] transition cursor-pointer"
              aria-label="Mute or Unmute Audio"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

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

      <main className="relative z-10 max-w-xl mx-auto px-3.5 pt-3 space-y-4">
        <button
          onClick={() => setIntelIndex((prev) => (prev + 1) % tickerHeadlines.length)}
          className="w-full bg-[#17092b]/90 border border-[#ff2a85]/40 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 text-left hover:border-[#00f0ff] transition cursor-pointer backdrop-blur-md"
          title="Tap for next live update"
        >
          <span className="shrink-0 font-vice text-xs px-1.5 py-0.5 rounded bg-[#ff2a85] text-white tracking-wider">
            LIVE INTEL
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold text-purple-100 truncate flex-1">
            {tickerHeadlines[intelIndex]}
          </span>
        </button>

        {/* ----------------------------------------------------------------------
            VIEW 1: CREW GARAGE (PUBLIC % ONLY • UNITS HIDDEN BEHIND PIN)
        ---------------------------------------------------------------------- */}
        {activeTab === 'fleet' && (
          <section className="space-y-3.5">
            <HowToPlayStrip />

            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  {region.code} CREW GARAGE
                </h2>
                <p className="text-xs text-purple-200/75 mt-0.5">
                  Tap your JB Hi-Fi {region.code} store to check in • Sales sync weekly
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#00f0ff] block">
                  {filteredStores.length} / {region.fleet.length} CREWS
                </span>
              </div>
            </div>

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

                    <div className="my-2">
                      <SupercarVisual
                        imgSrc={store.img}
                        flipX={store.flipX}
                        styleType={store.carStyle}
                        cutInReached={store.cutInReached}
                        stretchReached={store.stretchReached}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-extrabold text-white">
                          {store.pct}% TO TARGET
                        </span>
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

                      <div className="flex items-center justify-between pt-1">
                        <span
                          className={`text-[10px] font-extrabold ${
                            store.cutInReached ? 'text-[#00f0ff]' : 'text-purple-300/60'
                          }`}
                        >
                          {store.cutInReached
                            ? '● CUT-IN HIT (ELIGIBLE)'
                            : '● UNLOCKING CUT-IN'}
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
            VIEW 2: TURF RANK LEADERBOARD & FYF REWARD SPLIT (CUT-IN ELIGIBLE)
        ---------------------------------------------------------------------- */}
        {activeTab === 'leaderboard' && (
          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  {region.code} TURF RANK & ${region.poolTotal.toLocaleString()} FYF POOL
                </h2>
                <p className="text-xs text-purple-200/75 mt-0.5">
                  Stores must hit their <strong className="text-[#00f0ff]">Cut-In minimum</strong> to be eligible for the $
                  {region.poolTotal.toLocaleString()} Fill Your Fridge Reward Pool
                </p>
              </div>
              <Trophy className="w-7 h-7 text-[#ffcc00]" />
            </div>

            <div className="bg-[#180a2e]/92 border border-[#ffcc00]/45 rounded-2xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-vice text-base text-[#ffcc00] tracking-wider">
                  FYF REWARD POOL: ${region.poolTotal.toLocaleString()} (TOP {TOP5_FYF_SPLIT.length} ELIGIBLE)
                </span>
                <span className="text-[9px] font-extrabold px-2 py-0.5 rounded bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/50">
                  CUT-IN MIN. REQUIRED
                </span>
              </div>
              <div
                className={`grid ${
                  TOP5_FYF_SPLIT.length === 2 ? 'grid-cols-2' : 'grid-cols-5'
                } gap-1.5 text-center`}
              >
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

            {rankedStores.length >= 3 && (
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[rankedStores[1], rankedStores[0], rankedStores[2]].map((podiumStore, idx) => {
                  if (!podiumStore) return null;
                  const rankNum = idx === 0 ? 2 : idx === 1 ? 1 : 3;
                  const isFirst = rankNum === 1;
                  const prizeAmount =
                    TOP5_FYF_SPLIT.find((t) => t.rank === rankNum)?.fyf ?? 250;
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
                        <div className="font-bold text-xs text-white truncate">
                          {podiumStore.name}
                        </div>
                        <div className="font-vice text-2xl text-[#ffcc00] leading-tight mt-0.5">
                          {podiumStore.pct}%
                        </div>
                      </div>
                      <div className="mt-1 pt-1 border-t border-white/10 text-[10px] font-bold text-[#00f0ff]">
                        {podiumStore.cutInReached ? `$${prizeAmount} FYF SPOT` : 'CUT-IN REQ.'}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="space-y-2.5">
              {rankedStores.map((store, index) => {
                const rank = index + 1;
                const fyfTier = TOP5_FYF_SPLIT.find((t) => t.rank === rank);
                const wantedPct = Math.min(100, Math.round((store.pct / 125) * 100));

                return (
                  <div
                    key={store.id}
                    className={`rounded-2xl p-3 bg-[#180a2e]/90 border ${
                      store.id === loggedStoreId
                        ? 'border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.25)]'
                        : fyfTier && store.cutInReached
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
                        <div className="font-vice text-2xl text-[#ffcc00] leading-none">
                          {store.pct}%
                        </div>
                        <div className="text-[10px] font-bold text-[#00f0ff]">
                          {fyfTier && store.cutInReached
                            ? `$${fyfTier.fyf} FYF SPOT`
                            : fyfTier
                            ? 'CUT-IN REQ.'
                            : `${store.repScore.toLocaleString()} REP`}
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 h-2 w-full bg-[#0d051a] rounded-full overflow-hidden border border-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          store.stretchReached
                            ? 'bg-gradient-to-r from-[#00f0ff] via-[#ff2a85] to-[#ffcc00]'
                            : store.cutInReached
                            ? 'bg-gradient-to-r from-[#ff2a85] to-[#00f0ff]'
                            : 'bg-[#ff2a85]'
                        }`}
                        style={{ width: `${wantedPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ----------------------------------------------------------------------
            VIEW 3: VAULT HEIST (CO-OP BOSS BATTLE & SPOT PRIZE LOCKS)
        ---------------------------------------------------------------------- */}
        {activeTab === 'vault' && (
          <section className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  {region.code} STAR ISLAND VAULT
                </h2>
                <p className="text-xs text-purple-200/75 mt-0.5">
                  Co-op Vault: break Locks 01–03 for spot prizes (FYF pool is based on % to Target)
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block whitespace-nowrap text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#ff2a85]/20 border border-[#ff2a85] text-[#ff85b8]">
                  {isDoubleHeatActive ? '25% DOUBLE-HEAT CRIT' : '10% CRIT CHANCE'}
                </span>
              </div>
            </div>

            <div
              className={`relative rounded-3xl p-4 bg-gradient-to-b from-[#230e42]/95 to-[#130724]/95 border-2 border-[#ff2a85] shadow-[0_0_35px_rgba(255,42,133,0.3)] overflow-hidden ${
                vaultShaking ? 'animate-vault-shake' : ''
              }`}
            >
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

              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest uppercase text-[#00f0ff] bg-[#00f0ff]/10 px-3 py-0.5 rounded-full">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {vaultHp > 0
                    ? `${region.code} VAULT ARMOR (SPOT PRIZE BRIEFINGS)`
                    : `VAULT BREACHED — ALL 3 LOCKS CLAIMED!`}
                </div>

                <div className="font-vice text-5xl sm:text-6xl text-white tracking-wider drop-shadow-[0_0_16px_rgba(255,204,0,0.45)]">
                  {vaultHp.toLocaleString()} HP
                </div>
                <div className="text-[11px] font-bold text-purple-300/75">
                  OF {VAULT_MAX_HP.toLocaleString()} TOTAL VAULT ARMOR
                </div>
              </div>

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
                    className={`rounded-xl p-2.5 border flex items-center justify-between gap-2 ${
                      entry.isCrit
                        ? 'bg-[#ffcc00]/10 border-[#ffcc00]/50'
                        : 'bg-black/30 border-white/10'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-white truncate">
                          {entry.storeName}
                        </span>
                        {entry.isCrit && (
                          <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-[#ffcc00] text-[#120822]">
                            CRIT!
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-purple-300/75 truncate">
                        {entry.car} • {entry.lockName}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div
                        className={`font-vice text-lg leading-none ${
                          entry.damage === 0
                            ? 'text-purple-300'
                            : entry.isCrit
                            ? 'text-[#ffcc00]'
                            : 'text-[#00f0ff]'
                        }`}
                      >
                        {entry.damage > 0 ? `-${entry.damage} HP` : 'RESET'}
                      </div>
                      <div className="text-[9px] text-purple-300/60">{entry.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ----------------------------------------------------------------------
            VIEW 4: TM ADMIN COMMAND CONSOLE (PASSCODE: 0427)
        ---------------------------------------------------------------------- */}
        {activeTab === 'admin' && (
          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  TM COMMAND CONSOLE
                </h2>
                <p className="text-xs text-purple-200/75 mt-0.5">
                  Region switcher, weekly Google Sheet sync &amp; Payphone Hit controls
                </p>
              </div>
              <Sliders className="w-7 h-7 text-[#00f0ff]" />
            </div>

            {!adminUnlocked ? (
              <form
                onSubmit={handleAdminPinSubmit}
                className="bg-[#180a2e]/95 border-2 border-[#00f0ff]/60 rounded-3xl p-5 space-y-3 text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#00f0ff]/15 border border-[#00f0ff]/50 flex items-center justify-center mx-auto">
                  <KeyRound className="w-6 h-6 text-[#00f0ff]" />
                </div>
                <div className="font-vice text-2xl text-[#ffcc00] tracking-wider">
                  ENTER TM PASSCODE
                </div>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="••••"
                  className="w-36 mx-auto block text-center tracking-[0.4em] font-vice text-3xl bg-[#120822] border border-[#00f0ff]/50 rounded-xl py-2 text-white focus:outline-none focus:border-[#ffcc00]"
                />
                {adminPinError && (
                  <p className="text-[11px] font-bold text-[#ff2a85]">{adminPinError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff2a85] text-[#120822] font-vice text-xl tracking-wider cursor-pointer"
                >
                  UNLOCK CONSOLE
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                {adminToast && (
                  <div className="bg-[#120822] border border-[#ffcc00] text-[#ffcc00] text-xs font-extrabold text-center py-2 px-3 rounded-xl">
                    {adminToast}
                  </div>
                )}

                {/* Territory Switcher */}
                <div className="bg-[#180a2e]/95 border border-white/15 rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-vice text-lg text-[#00f0ff] tracking-wider">
                      TERRITORY SWITCHER (SILOED)
                    </span>
                    <button
                      onClick={() => setAdminUnlocked(false)}
                      className="text-[10px] font-bold text-purple-300 hover:text-white cursor-pointer"
                    >
                      Lock Console
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {['WA', 'SA', 'NT'].map((code) => (
                      <button
                        key={code}
                        onClick={() => handleSwitchRegion(code)}
                        className={`py-2.5 rounded-xl font-vice text-lg tracking-wider border transition cursor-pointer ${
                          regionCode === code
                            ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#ffcc00]'
                            : 'bg-black/30 border-white/10 text-purple-200 hover:border-white/30'
                        }`}
                      >
                        {code} ({REGION_CONFIGS[code].fleet.length})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Google Sheet Sync */}
                <div className="bg-[#180a2e]/95 border border-white/15 rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-vice text-lg text-[#ffcc00] tracking-wider flex items-center gap-1.5">
                      <Database className="w-4 h-4" /> WEEKLY GOOGLE SHEET SYNC
                    </span>
                    {syncStatus.lastSynced && (
                      <span className="text-[10px] text-purple-300/80">
                        Last: {syncStatus.lastSynced}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-purple-200/80">{syncStatus.message}</p>
                  <button
                    onClick={handleGoogleSheetSync}
                    disabled={syncStatus.state === 'syncing'}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#ff2a85] to-[#ffcc00] text-[#120822] font-vice text-lg tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${syncStatus.state === 'syncing' ? 'animate-spin' : ''}`}
                    />
                    {syncStatus.state === 'syncing' ? 'SYNCING...' : 'SYNC FLEET & SALES NOW'}
                  </button>
                </div>

                {/* Grant Bonus Nitro & Reset Vault */}
                <div className="bg-[#180a2e]/95 border border-white/15 rounded-2xl p-4 space-y-3">
                  <span className="font-vice text-lg text-[#00f0ff] tracking-wider block">
                    VAULT &amp; NITRO CONTROLS
                  </span>
                  <div className="flex gap-2">
                    <select
                      value={adminGrantStoreId}
                      onChange={(e) => setAdminGrantStoreId(e.target.value)}
                      className="flex-1 bg-[#120822] border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#00f0ff]"
                    >
                      {stores.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleGrantBonusNitro}
                      className="px-3.5 py-2 rounded-xl bg-[#00f0ff] text-[#120822] font-vice text-base tracking-wider cursor-pointer shrink-0"
                    >
                      +1 NITRO
                    </button>
                  </div>
                  <button
                    onClick={handleResetVaultHp}
                    className="w-full py-2 rounded-xl bg-[#ff2a85]/20 border border-[#ff2a85] text-[#ff85b8] font-vice text-base tracking-wider hover:bg-[#ff2a85]/30 transition cursor-pointer"
                  >
                    RESET {region.code} VAULT TO {VAULT_MAX_HP.toLocaleString()} HP
                  </button>
                </div>

                {/* Weekly Payphone Hit Editor */}
                <div className="bg-[#180a2e]/95 border border-white/15 rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-vice text-lg text-[#ffcc00] tracking-wider flex items-center gap-1.5">
                      <Phone className="w-4 h-4" /> WEEKLY PAYPHONE HITS
                    </span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((wk) => (
                        <button
                          key={wk}
                          onClick={() => {
                            setActivePayphoneWeek(wk);
                            setPayphoneUnread(true);
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold cursor-pointer ${
                            activePayphoneWeek === wk
                              ? 'bg-[#ffcc00] text-[#120822]'
                              : 'bg-white/10 text-purple-200'
                          }`}
                        >
                          WK {wk}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={payphoneHits[activePayphoneWeek]?.codename || ''}
                    onChange={(e) =>
                      handlePayphoneFieldChange(activePayphoneWeek, 'codename', e.target.value)
                    }
                    placeholder="Mission Codename"
                    className="w-full bg-[#120822] border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#ffcc00]"
                  />
                  <textarea
                    rows={2}
                    value={payphoneHits[activePayphoneWeek]?.target || ''}
                    onChange={(e) =>
                      handlePayphoneFieldChange(activePayphoneWeek, 'target', e.target.value)
                    }
                    placeholder="Mission Target"
                    className="w-full bg-[#120822] border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#ffcc00]"
                  />
                  <input
                    type="text"
                    value={payphoneHits[activePayphoneWeek]?.reward || ''}
                    onChange={(e) =>
                      handlePayphoneFieldChange(activePayphoneWeek, 'reward', e.target.value)
                    }
                    placeholder="Mission Reward"
                    className="w-full bg-[#120822] border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#ffcc00]"
                  />
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* STORE PIN LOGIN MODAL */}
      {loginModalStore && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#180a2e] border-2 border-[#00f0ff] rounded-3xl p-5 space-y-4 shadow-[0_0_40px_rgba(0,240,255,0.35)]">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-vice text-2xl text-white leading-none">
                  {loginModalStore.name}
                </h3>
                <p className="text-[11px] font-semibold text-[#ff7eb6] mt-0.5">
                  {loginModalStore.car}
                </p>
              </div>
              <button
                onClick={() => setLoginModalStore(null)}
                className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
                aria-label="Close PIN Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handlePasscodeSubmit} className="space-y-3 text-center">
              <p className="text-xs text-purple-200/85">
                Enter your store&apos;s 4-digit PIN to view your private unit target &amp; claim your Weekly Check-In.
              </p>
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="••••"
                autoFocus
                className="w-36 mx-auto block text-center tracking-[0.4em] font-vice text-3xl bg-[#120822] border border-[#00f0ff]/60 rounded-xl py-2 text-white focus:outline-none focus:border-[#ffcc00]"
              />
              {loginError && (
                <p className="text-[11px] font-bold text-[#ff2a85]">{loginError}</p>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff2a85] text-[#120822] font-vice text-xl tracking-wider cursor-pointer"
              >
                UNLOCK GARAGE
              </button>
            </form>

            <button
              onClick={() => handleQuickDemoLogin(loginModalStore)}
              className="w-full py-2 rounded-xl bg-white/5 border border-white/15 text-[10px] font-bold text-purple-200/80 hover:text-white cursor-pointer"
            >
              Demo Preview (Skip PIN)
            </button>
          </div>
        </div>
      )}

      {/* PIN-LOCKED CREW GARAGE DETAIL MODAL */}
      {detailStore && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#180a2e] border-2 border-[#ffcc00] rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(255,204,0,0.35)]">
            <div className="flex items-start justify-between px-4 py-3 bg-[#120822] border-b border-white/10">
              <div>
                <div className="text-[10px] font-extrabold text-[#00f0ff] uppercase tracking-widest">
                  PRIVATE CREW GARAGE
                </div>
                <h3 className="font-vice text-2xl text-white leading-none mt-0.5">
                  {detailStore.name}
                </h3>
                <p className="text-[11px] font-semibold text-[#ff7eb6]">{detailStore.car}</p>
              </div>
              <button
                onClick={() => setDetailStoreId(null)}
                className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
                aria-label="Close Garage"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <SupercarVisual
                imgSrc={detailStore.img}
                flipX={detailStore.flipX}
                styleType={detailStore.carStyle}
                cutInReached={detailStore.cutInReached}
                stretchReached={detailStore.stretchReached}
                size="hero"
              />

              {/* Private Unit Progress (Only visible inside PIN-locked Garage) */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-[#120822] border border-white/10 rounded-xl p-2.5">
                  <div className="text-[9px] font-bold text-purple-300/75 uppercase">Current</div>
                  <div className="font-vice text-2xl text-[#00f0ff]">{detailStore.currentUnits}</div>
                  <div className="text-[9px] text-purple-300/70">UNITS</div>
                </div>
                <div className="bg-[#120822] border border-white/10 rounded-xl p-2.5">
                  <div className="text-[9px] font-bold text-purple-300/75 uppercase">Cut-In Min.</div>
                  <div className="font-vice text-2xl text-[#ff85b8]">{detailStore.cutInUnits}</div>
                  <div className="text-[9px] text-purple-300/70">UNITS</div>
                </div>
                <div className="bg-[#120822] border border-white/10 rounded-xl p-2.5">
                  <div className="text-[9px] font-bold text-purple-300/75 uppercase">Full Target</div>
                  <div className="font-vice text-2xl text-[#ffcc00]">{detailStore.fullUnits}</div>
                  <div className="text-[9px] text-purple-300/70">UNITS</div>
                </div>
              </div>

              <div className="flex items-center justify-between bg-[#120822] border border-white/10 rounded-xl px-3 py-2 text-xs">
                <span className="font-bold text-white">{detailStore.pct}% TO TARGET</span>
                <span
                  className={`font-extrabold ${
                    detailStore.cutInReached ? 'text-[#00f0ff]' : 'text-[#ff85b8]'
                  }`}
                >
                  {detailStore.cutInReached ? '● ELIGIBLE FOR FYF POOL' : '● HIT CUT-IN TO QUALIFY'}
                </span>
              </div>

              {/* Weekly Shift Check-In (+3 Free Nitro) */}
              {(() => {
                const alreadyCheckedIn =
                  (weeklyCheckIns[detailStore.id]?.lastWeek || '') === getWeekKey();
                return (
                  <button
                    onClick={() => handleWeeklyCheckIn(detailStore.id)}
                    disabled={alreadyCheckedIn}
                    className={`w-full py-3 rounded-xl font-vice text-xl tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
                      alreadyCheckedIn
                        ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 cursor-default'
                        : 'bg-gradient-to-r from-[#ff2a85] to-[#ffcc00] text-[#120822] shadow-[0_0_20px_rgba(255,42,133,0.45)]'
                    }`}
                  >
                    {alreadyCheckedIn ? (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        WEEKLY CHECK-IN CLAIMED
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 fill-current" />
                        WEEKLY CHECK-IN (+3 FREE NITRO)
                      </>
                    )}
                  </button>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* PAYPHONE HIT MODAL */}
      {payphoneModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#180a2e] border-2 border-[#ffcc00] rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(255,204,0,0.45)]">
            <div className="flex items-center justify-between px-4 py-3 bg-[#120822] border-b border-white/10">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-[#ffcc00]" />
                <div>
                  <div className="text-[10px] font-extrabold text-[#00f0ff] uppercase tracking-widest">
                    WEEK {activePayphoneWeek} DIRECTIVE
                  </div>
                  <h3 className="font-vice text-2xl text-[#ffcc00] leading-none">
                    {payphoneHits[activePayphoneWeek]?.codename || 'PAYPHONE HIT'}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setPayphoneModalOpen(false)}
                className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
                aria-label="Close Payphone Hit"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3">
                {!fixerImgErr ? (
                  <img
                    src="/fixer.png"
                    alt="The Fixer"
                    onError={() => setFixerImgErr(true)}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-[#00f0ff] shadow-[0_0_16px_rgba(0,240,255,0.4)] shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-[#120822] border-2 border-[#00f0ff] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-6 h-6 text-[#ffcc00]" />
                  </div>
                )}
                {!payphoneImgErr && (
                  <img
                    src="/payphone.png"
                    alt="Ocean Drive Payphone"
                    onError={() => setPayphoneImgErr(true)}
                    className="w-14 h-14 rounded-2xl object-contain bg-[#120822] border border-[#ff2a85]/50 p-1 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-[#ff85b8] tracking-widest uppercase leading-tight">
                    {payphoneHits[activePayphoneWeek]?.caller}
                  </div>
                  <div className="text-xs text-purple-200/80 mt-0.5">
                    Encrypted Weekly Directive
                  </div>
                </div>
              </div>

              <p className="text-sm text-purple-100 leading-relaxed bg-[#120822] border border-white/10 rounded-2xl p-3.5">
                {payphoneHits[activePayphoneWeek]?.target}
              </p>
              <div className="flex items-center justify-between bg-[#ffcc00]/15 border border-[#ffcc00]/60 rounded-xl px-3.5 py-2.5">
                <span className="text-[10px] font-extrabold text-[#ffcc00] uppercase">
                  MISSION REWARD
                </span>
                <span className="font-vice text-lg text-white">
                  {payphoneHits[activePayphoneWeek]?.reward}
                </span>
              </div>
              <button
                onClick={() => setPayphoneModalOpen(false)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff2a85] text-[#120822] font-vice text-xl tracking-wider cursor-pointer"
              >
                COPY THAT — BACK TO HUSTLE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECRET MINI-GAME MODAL: FEED WASIF PIZZA */}
      {wasifGameOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#180a2e] border-2 border-[#ffcc00] rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(255,204,0,0.45)]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#120822]">
              <div>
                <h3 className="font-vice text-2xl text-[#ffcc00] leading-none tracking-wider">
                  FEED WASIF PIZZA
                </h3>
                <p className="text-[10px] text-purple-200/75 font-semibold">
                  SECRET ARCADE • HIGH SCORE: {wasifHighScore}
                </p>
              </div>
              <button
                onClick={() => {
                  setWasifActive(false);
                  setWasifGameOpen(false);
                }}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Close Mini-Game"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between px-4 py-2 bg-[#1a0b30] text-xs font-extrabold border-b border-white/10">
              <span className="text-[#00f0ff]">TIME: {wasifTimeLeft}s</span>
              <span className="text-[#ff85b8]">{wasifQuote}</span>
              <span className="text-[#ffcc00]">SCORE: {wasifScore}</span>
            </div>

            <div className="relative h-72 bg-gradient-to-b from-[#120822] to-[#230e42] overflow-hidden">
              {wasifActive ? (
                <button
                  onClick={handleFeedWasifTap}
                  style={{ left: `${wasifPos.x}%`, top: `${wasifPos.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-150 cursor-pointer active:scale-90"
                  aria-label="Feed Wasif Pizza"
                >
                  <div
                    className={`relative w-28 h-28 rounded-full border-4 border-[#ffcc00] bg-[#1a0b30] flex items-center justify-center shadow-[0_0_26px_rgba(255,204,0,0.65)] overflow-hidden transition-transform duration-150 ${
                      wasifMouthOpen ? 'scale-y-110 scale-x-95' : 'scale-100'
                    }`}
                  >
                    {!wasifImgErr ? (
                      <img
                        src={wasifMouthOpen ? '/wasif-open.png' : '/wasif-closed.png'}
                        alt="Wasif"
                        onError={() => setWasifImgErr(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-5xl">{wasifMouthOpen ? '😮' : '😠'}</span>
                    )}
                    {wasifHitFlash && (
                      <span className="absolute inset-0 flex items-center justify-center text-5xl bg-black/40">
                        🍕
                      </span>
                    )}
                  </div>
                </button>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 space-y-2">
                  <div className="text-5xl">🍕😠</div>
                  <div className="font-vice text-2xl text-[#ffcc00]">
                    {wasifTimeLeft === 0 ? `TIME UP! ${wasifScore} SLICES FED` : 'READY TO ANNOY WASIF?'}
                  </div>
                  <p className="text-xs text-purple-200/80 max-w-xs">
                    Tap Wasif as fast as you can to shove pizza slices in his mouth before the 15s timer runs out.
                  </p>
                  <button
                    onClick={startWasifGame}
                    className="mt-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#ff2a85] to-[#ffcc00] text-[#120822] font-vice text-xl tracking-wider cursor-pointer"
                  >
                    {wasifTimeLeft === 0 ? 'PLAY AGAIN' : 'START GAME'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION BAR */}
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