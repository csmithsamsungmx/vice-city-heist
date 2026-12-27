import React, { useState, useEffect, useMemo } from 'react';

// ============================================================================
// 0. INLINE SVG ICONS (ZERO EXTERNAL ICON DEPENDENCY)
// ============================================================================
const SvgIcon = ({ className = 'w-4 h-4', children, viewBox = '0 0 24 24' }) => (
  <svg
    viewBox={viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const Car = (p) => (
  <SvgIcon {...p}>
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <path d="M9 17h6" />
    <circle cx="17" cy="17" r="2" />
  </SvgIcon>
);
const Trophy = (p) => (
  <SvgIcon {...p}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </SvgIcon>
);
const ShieldAlert = (p) => (
  <SvgIcon {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </SvgIcon>
);
const Lock = (p) => (
  <SvgIcon {...p}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </SvgIcon>
);
const Unlock = (p) => (
  <SvgIcon {...p}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 9.9-1" />
  </SvgIcon>
);
const Phone = (p) => (
  <SvgIcon {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </SvgIcon>
);
const PhoneCall = (p) => <Phone {...p} />;
const Volume2 = (p) => (
  <SvgIcon {...p}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </SvgIcon>
);
const VolumeX = (p) => (
  <SvgIcon {...p}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </SvgIcon>
);
const Zap = (p) => (
  <SvgIcon {...p}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </SvgIcon>
);
const Star = (p) => (
  <SvgIcon {...p}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </SvgIcon>
);
const Flame = (p) => (
  <SvgIcon {...p}>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </SvgIcon>
);
const RefreshCw = (p) => (
  <SvgIcon {...p}>
    <path d="M21 2v6h-6" />
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M3 22v-6h6" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
  </SvgIcon>
);
const LogOut = (p) => (
  <SvgIcon {...p}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </SvgIcon>
);
const KeyRound = (p) => (
  <SvgIcon {...p}>
    <circle cx="7.5" cy="15.5" r="5.5" />
    <path d="m21 2-9.6 9.6" />
    <path d="m15.5 7.5 3 3L22 7l-3-3" />
  </SvgIcon>
);
const CheckCircle2 = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </SvgIcon>
);
const Crown = (p) => (
  <SvgIcon {...p}>
    <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" />
  </SvgIcon>
);
const Sliders = (p) => (
  <SvgIcon {...p}>
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </SvgIcon>
);
const Database = (p) => (
  <SvgIcon {...p}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </SvgIcon>
);
const Play = (p) => (
  <SvgIcon {...p}>
    <polygon points="5 3 19 12 5 21 5 3" />
  </SvgIcon>
);
const X = (p) => (
  <SvgIcon {...p}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </SvgIcon>
);
const Crosshair = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="22" y1="12" x2="18" y2="12" />
    <line x1="6" y1="12" x2="2" y2="12" />
    <line x1="12" y1="6" x2="12" y2="2" />
    <line x1="12" y1="22" x2="12" y2="18" />
  </SvgIcon>
);
const Radio = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="2" />
    <path d="M16.24 7.76a6 6 0 0 1 0 8.49" />
    <path d="M7.76 16.24a6 6 0 0 1 0-8.49" />
  </SvgIcon>
);
const Eye = (p) => (
  <SvgIcon {...p}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </SvgIcon>
);
const Search = (p) => (
  <SvgIcon {...p}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </SvgIcon>
);

// ============================================================================
// 1. REGION CONFIG, FLEETS & HELPERS
// ============================================================================
const UNIT_ASP = 1500;
const REGISTER_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vPlaceholder/pub?gid=0&single=true&output=csv';
const SALES_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vPlaceholder/pub?gid=230027&single=true&output=csv';

const getInitialRegionCode = () => {
  if (typeof window === 'undefined') return 'WA';
  const stateParam = new URLSearchParams(window.location.search).get('state')?.toUpperCase();
  return stateParam === 'SA' || stateParam === 'NT' ? stateParam : 'WA';
};

const getWeekKey = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const week = Math.ceil(((now - start) / 86400000 + start.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${week}`;
};

const WA_FLEET = [
  { id: 'WA-01', name: 'Perth City', car: 'Lamborghini Aventador SVJ', img: '/wa-01.png', passcode: '1001', cutInTarget: 15000, fullTarget: 22500, currentSales: 18500 },
  { id: 'WA-02', name: 'Carousel', car: 'McLaren 720S', img: '/wa-02.png', passcode: '1002', cutInTarget: 15000, fullTarget: 22500, currentSales: 16200 },
  { id: 'WA-03', name: 'Karrinyup', car: 'Lamborghini Huracán EVO', img: '/wa-03.png', passcode: '1003', cutInTarget: 15000, fullTarget: 22500, currentSales: 20400 },
  { id: 'WA-04', name: 'Joondalup', car: 'Audi R8 V10 Performance', img: '/wa-04.png', passcode: '1004', cutInTarget: 13500, fullTarget: 21000, currentSales: 15000 },
  { id: 'WA-05', name: 'Booragoon', car: 'Lamborghini Revuelto', img: '/wa-05.png', passcode: '1005', cutInTarget: 13500, fullTarget: 21000, currentSales: 17100 },
  { id: 'WA-06', name: 'Midland', car: 'Ferrari F8 Tributo', img: '/wa-06.png', passcode: '1006', cutInTarget: 12000, fullTarget: 18000, currentSales: 12800 },
  { id: 'WA-07', name: 'Morley Galleria', car: 'Lamborghini Huracán Tecnica', img: '/wa-07.png', passcode: '1007', cutInTarget: 12000, fullTarget: 18000, currentSales: 14100 },
  { id: 'WA-08', name: 'Innaloo', car: 'Porsche 911 GT3 RS', img: '/wa-08.png', passcode: '1008', cutInTarget: 12000, fullTarget: 18000, currentSales: 16500 },
  { id: 'WA-09', name: 'Cockburn Gateway', car: 'Lamborghini Aventador LP 700-4', img: '/wa-09.png', passcode: '1009', cutInTarget: 12000, fullTarget: 18000, currentSales: 11200 },
  { id: 'WA-10', name: 'Mandurah', car: 'McLaren 750S', img: '/wa-10.png', passcode: '1010', cutInTarget: 10500, fullTarget: 16500, currentSales: 13900 },
  { id: 'WA-11', name: 'Rockingham', car: 'McLaren P1', img: '/wa-11.png', passcode: '1011', cutInTarget: 10500, fullTarget: 16500, currentSales: 9800 },
  { id: 'WA-12', name: 'Whitford City', car: 'Porsche 911 GT3', img: '/wa-12.png', passcode: '1012', cutInTarget: 10500, fullTarget: 16500, currentSales: 15000 },
  { id: 'WA-13', name: 'Belmont Forum', car: 'McLaren 765LT', img: '/wa-13.png', passcode: '1013', cutInTarget: 10500, fullTarget: 16500, currentSales: 12100 },
  { id: 'WA-14', name: 'Cannington', car: 'Lamborghini Huracán STO', img: '/wa-14.png', passcode: '1014', cutInTarget: 10500, fullTarget: 16500, currentSales: 14800 },
  { id: 'WA-15', name: 'Osborne Park', car: 'Ferrari 296 GTB', img: '/wa-15.png', passcode: '1015', cutInTarget: 10500, fullTarget: 16500, currentSales: 13200 },
  { id: 'WA-16', name: 'Myaree', car: 'Lamborghini Huracán Performante', img: '/wa-16.png', passcode: '1016', cutInTarget: 9000, fullTarget: 15000, currentSales: 11000 },
  { id: 'WA-17', name: 'Claremont Quarter', car: 'Ferrari SF90 Stradale', img: '/wa-17.png', passcode: '1017', cutInTarget: 9000, fullTarget: 15000, currentSales: 18300 },
  { id: 'WA-18', name: 'Armadale', car: 'Lamborghini Aventador SV', img: '/wa-18.png', passcode: '1018', cutInTarget: 9000, fullTarget: 15000, currentSales: 8400 },
  { id: 'WA-19', name: 'Fremantle', car: 'Lamborghini Aventador S', img: '/wa-19.png', passcode: '1019', cutInTarget: 9000, fullTarget: 15000, currentSales: 11850 },
  { id: 'WA-20', name: 'Baldivis', car: 'Aston Martin Vantage', img: '/wa-20.png', passcode: '1020', cutInTarget: 9000, fullTarget: 15000, currentSales: 15300 },
  { id: 'WA-21', name: 'Ellenbrook', car: 'Lamborghini Huracán Super Trofeo', img: '/wa-21.png', passcode: '1021', cutInTarget: 9000, fullTarget: 15000, currentSales: 10200 },
  { id: 'WA-22', name: 'Bunbury', car: 'McLaren Artura', img: '/wa-22.png', passcode: '1022', cutInTarget: 9000, fullTarget: 15000, currentSales: 13500 },
  { id: 'WA-23', name: 'Albany', car: 'Lamborghini Huracán GT3 EVO2', img: '/wa-23.png', passcode: '1023', cutInTarget: 9000, fullTarget: 15000, currentSales: 9600 },
  { id: 'WA-24', name: 'Geraldton', car: 'Bugatti Chiron Pur Sport', img: '/wa-24.png', passcode: '1024', cutInTarget: 9000, fullTarget: 15000, currentSales: 10900 }
];

const SA_FLEET = WA_FLEET.slice(0, 13).map((s, i) => ({
  ...s,
  id: `SA-${String(i + 1).padStart(2, '0')}`,
  name: `SA Store ${i + 1}`,
  passcode: String(2001 + i)
}));

const NT_FLEET = WA_FLEET.slice(0, 2).map((s, i) => ({
  ...s,
  id: `NT-${String(i + 1).padStart(2, '0')}`,
  name: i === 0 ? 'Darwin City' : 'Casuarina',
  passcode: String(3001 + i)
}));

const REGION_CONFIGS = {
  WA: {
    code: 'WA',
    label: 'Western Australia',
    fleet: WA_FLEET,
    vaultMaxHp: 24000,
    poolTotal: 1400,
    fyfSplit: [
      { rank: 1, fyf: 450 },
      { rank: 2, fyf: 350 },
      { rank: 3, fyf: 250 },
      { rank: 4, fyf: 200 },
      { rank: 5, fyf: 150 }
    ]
  },
  SA: {
    code: 'SA',
    label: 'South Australia',
    fleet: SA_FLEET,
    vaultMaxHp: 13000,
    poolTotal: 700,
    fyfSplit: [
      { rank: 1, fyf: 250 },
      { rank: 2, fyf: 175 },
      { rank: 3, fyf: 125 },
      { rank: 4, fyf: 90 },
      { rank: 5, fyf: 60 }
    ]
  },
  NT: {
    code: 'NT',
    label: 'Northern Territory',
    fleet: NT_FLEET,
    vaultMaxHp: 2400,
    poolTotal: 300,
    fyfSplit: [
      { rank: 1, fyf: 200 },
      { rank: 2, fyf: 100 }
    ]
  }
};

const buildVaultLocks = (maxHp) => [
  {
    id: 1,
    name: 'LOCK 01: OUTER PERIMETER GATE',
    thresholdMin: Math.round(maxHp * (2 / 3)),
    briefcasePrize: 'BRIEFCASE #1: $250 SAMSUNG MERCH DROP'
  },
  {
    id: 2,
    name: 'LOCK 02: BIOMETRIC RETINA SEAL',
    thresholdMin: Math.round(maxHp * (1 / 3)),
    briefcasePrize: 'BRIEFCASE #2: TM COFFEE & DONUTS RUN'
  },
  {
    id: 3,
    name: 'LOCK 03: TITANIUM CORE DOOR',
    thresholdMin: 0,
    briefcasePrize: 'BRIEFCASE #3: TM FLOOR TAKEOVER (2HR DEMO COVER + COFFEES)'
  }
];

const buildPayphoneHits = (region) => ({
  1: {
    codename: 'OPERATION: HOTLINE MIAMI',
    caller: 'UNKNOWN VOICE // OCEAN DRIVE PAYPHONE',
    target: `First 5 ${region.code} crews to hit their Cut-In unit target earn +2 Bonus Nitro Charges for the Star Island Vault.`,
    reward: '+2 NITRO CHARGES + $25K REP'
  },
  2: {
    codename: 'MID-MONTH BLITZ',
    caller: 'THE FIXER // STAR ISLAND',
    target: 'Check in once this week to keep your streak alive and earn bonus firepower.',
    reward: '+3 FREE NITRO CHARGES'
  },
  3: {
    codename: 'DOUBLE-HEAT WEEKEND',
    caller: 'THE FIXER // OCEAN BEACH',
    target: 'All Vault Charges planted Sat–Sun 10am–4pm roll 25% Critical Hit odds (200 DMG).',
    reward: '25% CRIT ODDS ON VAULT'
  },
  4: {
    codename: 'FINAL BREACH PUSH',
    caller: 'UNKNOWN VOICE // LEONIDA BAY',
    target: 'Final stretch for the FYF Reward Pool — push past 120% Gold to lock in top rank.',
    reward: 'GOLD STATUS + FYF POOL'
  }
});

const LAWN_COLS = 8;
const LAWN_ROWS = 6;
const generateLawnGrid = () =>
  Array.from({ length: LAWN_COLS * LAWN_ROWS }, (_, i) => {
    if (i === 0) return 'shiny';
    if (i === 19) return 'gnome';
    if (i % 7 === 0) return 'weed';
    if (i % 9 === 0) return 'brown';
    return 'tall';
  });

// ============================================================================
// 2. SHARED SOUND ENGINE & PERSISTENT LEONIDA HEAT RADIO PLAYER
// ============================================================================
const SFX_CHANNEL_BY_PREFIX = {
  ui: 'ui',
  nav: 'nav',
  access: 'access',
  garage: 'garage',
  vault: 'vault',
  locks: 'locks',
  phone: 'phone',
  fixer: 'voice',
  milestones: 'milestone',
  rewards: 'rewards',
  secrets: 'secrets'
};

const readSavedMutePreference = () => {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem('vch_sound_muted') === '1';
  } catch (err) {
    return false;
  }
};

const saveMutePreference = (isMuted) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem('vch_sound_muted', isMuted ? '1' : '0');
  } catch (err) {
    // ignore storage errors
  }
};

const DEFAULT_LEONIDA_PLAYLIST = [
  { title: 'Ocean Drive Sunset', src: '/radio/ocean-drive-sunset.mp3', nextAtSeconds: 141 },
  { title: 'Causeway Heat', src: '/radio/causeway-heat.mp3', nextAtSeconds: 130 },
  { title: 'Star Island After Dark', src: '/radio/star-island-after-dark.mp3', nextAtSeconds: 149 }
];

const radioPlayer = {
  tracks: DEFAULT_LEONIDA_PLAYLIST,
  loadedPlaylist: false,
  index: 0,
  audio: null,
  preloadAudio: null,
  preloadedIndex: -1,
  advancing: false,
  baseVolume: 0.24,
  duckTimer: null,
  fadeTimer: null,
  listeners: new Set(),
  _emit() {
    const current = this.tracks[this.index] || null;
    this.listeners.forEach((cb) =>
      cb({
        index: this.index,
        track: current,
        isPlaying: Boolean(this.audio && !this.audio.paused)
      })
    );
  },
  subscribe(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  },
  async ensurePlaylist() {
    if (this.loadedPlaylist || typeof window === 'undefined') return;
    this.loadedPlaylist = true;
    try {
      const res = await fetch('/radio/playlist.json');
      if (!res.ok) return;
      const data = await res.json();
      const list = Array.isArray(data) ? data : data?.tracks;
      if (Array.isArray(list) && list.length > 0) {
        this.tracks = list;
        this._emit();
      }
    } catch (err) {
      // Keep default playlist fallback
    }
  },
  _ensureAudio() {
    if (this.audio || typeof window === 'undefined') return this.audio;
    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = this.baseVolume;
    audio.addEventListener('timeupdate', () => {
      const current = this.tracks[this.index];
      if (!current || !Number.isFinite(audio.currentTime)) return;
      const nextAt = Number(current.nextAtSeconds);
      if (Number.isFinite(nextAt) && nextAt > 0) {
        if (audio.currentTime >= nextAt - 12) {
          this._preloadNext();
        }
        if (audio.currentTime >= nextAt && !this.advancing) {
          this.nextTrack();
        }
      } else if (Number.isFinite(audio.duration) && audio.duration - audio.currentTime <= 12) {
        this._preloadNext();
      }
    });
    audio.addEventListener('ended', () => {
      if (!this.advancing) this.nextTrack();
    });
    audio.addEventListener('error', () => {
      this._emit();
    });
    this.audio = audio;
    return audio;
  },
  _preloadNext() {
    const nextIdx = (this.index + 1) % this.tracks.length;
    if (this.preloadedIndex === nextIdx || !this.tracks[nextIdx]) return;
    this.preloadedIndex = nextIdx;
    try {
      this.preloadAudio = new Audio(this.tracks[nextIdx].src);
      this.preloadAudio.preload = 'auto';
    } catch (err) {
      // ignore preload failures
    }
  },
  _fadeVolume(target) {
    if (!this.audio) return;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const step = (target - this.audio.volume) / 8;
    let count = 0;
    this.fadeTimer = setInterval(() => {
      if (!this.audio) {
        clearInterval(this.fadeTimer);
        return;
      }
      count += 1;
      if (count >= 8) {
        this.audio.volume = Math.max(0, Math.min(1, target));
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      } else {
        this.audio.volume = Math.max(0, Math.min(1, this.audio.volume + step));
      }
    }, 35);
  },
  duckFor(durationMs = 2000) {
    if (!this.audio || this.audio.paused) return;
    this._fadeVolume(this.baseVolume * 0.32);
    if (this.duckTimer) clearTimeout(this.duckTimer);
    this.duckTimer = setTimeout(() => {
      this.duckTimer = null;
      if (this.audio && !this.audio.paused) this._fadeVolume(this.baseVolume);
    }, durationMs);
  },
  async play() {
    if (soundEngine.muted || !soundEngine.enabled || typeof window === 'undefined') return;
    if (typeof document !== 'undefined' && document.hidden) return;
    await this.ensurePlaylist();
    const audio = this._ensureAudio();
    if (!audio) return;
    const track = this.tracks[this.index];
    if (!track) return;
    if (!audio.src || !audio.src.endsWith(track.src)) {
      audio.src = track.src;
      audio.load();
    }
    audio.volume = this.baseVolume;
    this.advancing = false;
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    this._emit();
  },
  pause() {
    if (this.duckTimer) {
      clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.audio) {
      try {
        this.audio.pause();
      } catch (err) {
        // ignore
      }
    }
    this._emit();
  },
  nextTrack() {
    if (this.advancing || !this.tracks.length) return;
    this.advancing = true;
    this.index = (this.index + 1) % this.tracks.length;
    const next = this.tracks[this.index];
    const audio = this._ensureAudio();
    if (audio && next) {
      audio.src = next.src;
      audio.currentTime = 0;
      audio.load();
      if (
        !soundEngine.muted &&
        soundEngine.enabled &&
        !(typeof document !== 'undefined' && document.hidden)
      ) {
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    }
    setTimeout(() => {
      this.advancing = false;
    }, 300);
    this._emit();
  }
};

const soundEngine = {
  muted: true,
  enabled: false,
  voicesEnabled: true,
  volume: 0.65,
  base: '/sfx',
  activeByChannel: {},
  timersByChannel: {},
  _getChannel(key) {
    const prefix = String(key).split('/')[0];
    return SFX_CHANNEL_BY_PREFIX[prefix] || 'ui';
  },
  _getSavedMute() {
    return readSavedMutePreference();
  },
  setMuted(m) {
    this.muted = Boolean(m);
    this.enabled = !this.muted;
    saveMutePreference(this.muted);
    if (this.muted) {
      this.stopAll();
    }
  },
  setEnabled(isOn) {
    this.setMuted(!isOn);
  },
  setVoices(isOn) {
    this.voicesEnabled = Boolean(isOn);
    if (!this.voicesEnabled) this.stop('voice');
  },
  stop(channel) {
    if (this.timersByChannel[channel]) {
      clearTimeout(this.timersByChannel[channel]);
      delete this.timersByChannel[channel];
    }
    const audio = this.activeByChannel[channel];
    if (audio) {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (err) {
        // ignore
      }
      delete this.activeByChannel[channel];
    }
  },
  stopAll() {
    Object.keys(this.timersByChannel).forEach((ch) => {
      clearTimeout(this.timersByChannel[ch]);
      delete this.timersByChannel[ch];
    });
    Object.keys(this.activeByChannel).forEach((ch) => {
      this.stop(ch);
    });
    this.stopRadio();
  },
  play(key, options = {}) {
    const level = options.level !== undefined ? options.level : 1;
    const delay = options.delay !== undefined ? options.delay : 0;
    if (this.muted || !this.enabled || typeof window === 'undefined') return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const channel = this._getChannel(key);
    if (channel === 'voice' && !this.voicesEnabled) return;

    this.stop(channel);

    const startPlayback = () => {
      if (this.muted || !this.enabled) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      let audio = null;
      try {
        audio = new Audio(`${this.base}/${key}.mp3`);
        audio.volume = Math.max(0, Math.min(1, this.volume * level));
      } catch (err) {
        return;
      }
      this.activeByChannel[channel] = audio;
      const cleanup = () => {
        if (this.activeByChannel[channel] === audio) {
          delete this.activeByChannel[channel];
        }
      };
      audio.addEventListener('ended', cleanup, { once: true });
      audio.addEventListener('error', cleanup, { once: true });
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(cleanup);
      }
      if (
        channel === 'voice' ||
        channel === 'phone' ||
        channel === 'milestone' ||
        channel === 'rewards'
      ) {
        radioPlayer.duckFor(channel === 'voice' ? 2600 : 2000);
      }
    };

    if (delay > 0) {
      this.timersByChannel[channel] = setTimeout(() => {
        delete this.timersByChannel[channel];
        startPlayback();
      }, delay);
    } else {
      startPlayback();
    }
  },
  playTone(freq, type = 'sine', duration = 0.1, vol = 0.05, endFreq = null) {
    if (this.muted || !this.enabled || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (err) {
      // ignore audio context restrictions
    }
  },
  playChime(f1 = 523, f2 = 784, dur = 0.12) {
    this.playTone(f1, 'triangle', dur, 0.05, f2);
  },
  startRadio() {
    if (this.muted || !this.enabled) return;
    radioPlayer.play();
  },
  stopRadio() {
    radioPlayer.pause();
  },
  dispose() {
    this.stopAll();
    radioPlayer.pause();
  }
};

// ============================================================================
// 3. MOTION MANIFEST & SELF-CONTAINED ViceMotion COMPONENT
// ============================================================================
const CLIP_TIMES = {
  'garage/wa-01': { duration: 1440, loop: false },
  'garage/wa-02': { duration: 1440, loop: false },
  'garage/wa-03': { duration: 1440, loop: false },
  'garage/wa-04': { duration: 1440, loop: false },
  'garage/wa-05': { duration: 1440, loop: false },
  'garage/wa-06': { duration: 1440, loop: false },
  'garage/wa-07': { duration: 1440, loop: false },
  'garage/wa-08': { duration: 1440, loop: false },
  'garage/wa-09': { duration: 1440, loop: false },
  'garage/wa-10': { duration: 1440, loop: false },
  'garage/wa-11': { duration: 1440, loop: false },
  'garage/wa-12': { duration: 1440, loop: false },
  'garage/wa-13': { duration: 1440, loop: false },
  'garage/wa-14': { duration: 1440, loop: false },
  'garage/wa-15': { duration: 1440, loop: false },
  'garage/wa-16': { duration: 1440, loop: false },
  'garage/wa-17': { duration: 1440, loop: false },
  'garage/wa-18': { duration: 1440, loop: false },
  'garage/wa-19': { duration: 1440, loop: false },
  'garage/wa-20': { duration: 1440, loop: false },
  'garage/wa-21': { duration: 1440, loop: false },
  'garage/wa-22': { duration: 1440, loop: false },
  'garage/wa-23': { duration: 1440, loop: false },
  'garage/wa-24': { duration: 1440, loop: false },
  'garage/door-open': { duration: 920, loop: false },
  'garage/neon-idle': { duration: 1800, loop: true },
  'garage/gold-idle': { duration: 1800, loop: true },
  'garage/rev': { duration: 920, loop: false },
  'garage/gold/wa-01': { duration: 1800, loop: true },
  'garage/gold/wa-02': { duration: 1800, loop: true },
  'garage/gold/wa-03': { duration: 1800, loop: true },
  'garage/gold/wa-04': { duration: 1800, loop: true },
  'garage/gold/wa-05': { duration: 1800, loop: true },
  'garage/gold/wa-06': { duration: 1800, loop: true },
  'garage/gold/wa-07': { duration: 1800, loop: true },
  'garage/gold/wa-08': { duration: 1800, loop: true },
  'garage/gold/wa-09': { duration: 1800, loop: true },
  'garage/gold/wa-10': { duration: 1800, loop: true },
  'garage/gold/wa-11': { duration: 1800, loop: true },
  'garage/gold/wa-12': { duration: 1800, loop: true },
  'garage/gold/wa-13': { duration: 1800, loop: true },
  'garage/gold/wa-14': { duration: 1800, loop: true },
  'garage/gold/wa-15': { duration: 1800, loop: true },
  'garage/gold/wa-16': { duration: 1800, loop: true },
  'garage/gold/wa-17': { duration: 1800, loop: true },
  'garage/gold/wa-18': { duration: 1800, loop: true },
  'garage/gold/wa-19': { duration: 1800, loop: true },
  'garage/gold/wa-20': { duration: 1800, loop: true },
  'garage/gold/wa-21': { duration: 1800, loop: true },
  'garage/gold/wa-22': { duration: 1800, loop: true },
  'garage/gold/wa-23': { duration: 1800, loop: true },
  'garage/gold/wa-24': { duration: 1800, loop: true },
  'vault/vault-idle': { duration: 2200, loop: true },
  'vault/vault-hit': { duration: 640, loop: false },
  'vault/vault-critical': { duration: 880, loop: false },
  'vault/vault-breach': { duration: 2000, loop: false },
  'vault/vault-open': { duration: 2400, loop: true },
  'vault/charge-armed': { duration: 1000, loop: false },
  'locks/lock-armed': { duration: 1800, loop: true },
  'locks/lock-targeting': { duration: 1800, loop: true },
  'locks/lock-unlock': { duration: 1040, loop: false },
  'locks/lock-open': { duration: 1800, loop: true },
  'phone/payphone-ring': { duration: 2600, loop: true },
  'phone/payphone-answer': { duration: 1280, loop: false },
  'phone/fixer-call': { duration: 2100, loop: true },
  'icons/fleet': { duration: 1800, loop: true },
  'icons/turf-rank': { duration: 1800, loop: true },
  'icons/vault': { duration: 1800, loop: true },
  'icons/admin': { duration: 1800, loop: true },
  'icons/phone': { duration: 1800, loop: true },
  'icons/star': { duration: 1800, loop: true },
  'icons/bolt': { duration: 1800, loop: true },
  'icons/nitro': { duration: 1600, loop: true },
  'icons/briefcase': { duration: 2200, loop: true },
  'icons/briefcase-claimed': { duration: 1200, loop: true },
  'milestones/cut-in': { duration: 1720, loop: false },
  'milestones/target-100': { duration: 1840, loop: false },
  'milestones/gold-120': { duration: 2080, loop: false },
  'milestones/rank-up': { duration: 2200, loop: false },
  'milestones/nitro-plus-3': { duration: 1800, loop: false },
  'milestones/one-to-go': { duration: 1960, loop: false }
};

const ViceMotion = ({
  clip,
  playKey,
  overlay = false,
  fallback,
  alt = '',
  className = '',
  style = {},
  onDone
}) => {
  const meta = CLIP_TIMES[clip];
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [clip, playKey]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (!meta || meta.loop || !onDone) return;
    const waitMs = reduced ? 0 : meta.duration;
    const timer = setTimeout(() => onDone(), waitMs);
    return () => clearTimeout(timer);
  }, [clip, playKey, reduced]);

  if (reduced || failed || !meta) {
    if (overlay) return null;
    if (fallback) {
      return (
        <img
          src={fallback}
          alt={alt}
          className={className}
          style={{ objectFit: 'contain', ...style }}
        />
      );
    }
    return null;
  }

  const src = playKey
    ? `/motion/${clip}.webp?k=${encodeURIComponent(String(playKey))}`
    : `/motion/${clip}.webp`;

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
      style={{
        objectFit: 'contain',
        ...(overlay
          ? { position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }
          : {}),
        ...style
      }}
    />
  );
};

function extractCarMotionId(imgSrc) {
  if (!imgSrc) return null;
  const match = String(imgSrc).match(/\/(wa-\d{2})\.png$/i);
  return match ? match[1].toLowerCase() : null;
}

const GarageCarMotion = ({ store, visitId, event, onClearEvent, onTapCar }) => {
  const carId = extractCarMotionId(store?.img);
  const [entryDone, setEntryDone] = useState(false);

  useEffect(() => {
    setEntryDone(false);
  }, [visitId, carId]);

  const goldOverlayClip = carId ? `garage/gold/${carId}` : 'garage/gold-idle';

  return (
    <div
      onClick={onTapCar}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTapCar && onTapCar();
        }
      }}
      title="Tap car to rev engine"
      className="relative w-full mx-auto cursor-pointer select-none"
      style={{ aspectRatio: '600 / 250' }}
    >
      {carId ? (
        <ViceMotion
          clip={`garage/${carId}`}
          playKey={visitId}
          fallback={store.img}
          alt={`Crew car ${store.car}`}
          className="w-full h-full"
          onDone={() => setEntryDone(true)}
        />
      ) : (
        <>
          <img src={store.img} alt={store.car} className="w-full h-full object-contain" />
          <ViceMotion
            overlay
            clip="garage/door-open"
            playKey={visitId}
            onDone={() => setEntryDone(true)}
          />
        </>
      )}

      {entryDone && (
        <ViceMotion
          overlay
          clip={store.stretchReached ? goldOverlayClip : 'garage/neon-idle'}
          playKey={`${store.id}-${store.stretchReached ? 'gold' : 'cyan'}`}
        />
      )}

      {entryDone && event && (
        <ViceMotion
          overlay
          clip={event.clip}
          playKey={event.id}
          onDone={() => onClearEvent && onClearEvent(event.id)}
        />
      )}
    </div>
  );
};

// ============================================================================
// 4. SHARED UI COMPONENTS
// ============================================================================
const BrandLogosBar = ({ regionCode = 'WA', onSamsungTap }) => (
  <div className="flex items-center gap-2">
    <button
      onClick={onSamsungTap}
      className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-extrabold tracking-widest text-white hover:border-[#00f0ff] transition cursor-pointer"
      title="Samsung"
    >
      SAMSUNG
    </button>
    <span className="text-[10px] font-bold text-[#ff85b8]">×</span>
    <span className="px-2.5 py-1 rounded-full bg-[#ffcc00] text-[#120822] text-[10px] font-extrabold tracking-wider">
      JB HI-FI {regionCode}
    </span>
  </div>
);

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

const SupercarVisual = ({ imgSrc, flipX = false, cutInReached, stretchReached, size = 'card' }) => {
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
      <circle cx="38" cy="40" r="9.5" fill="#0b0416" stroke={strokeColor} strokeWidth="2.3" />
      <circle cx="122" cy="40" r="9.5" fill="#0b0416" stroke={strokeColor} strokeWidth="2.3" />
    </svg>
  );
};

// ============================================================================
// 5. CSV PARSER HELPER FOR GOOGLE SHEETS SYNC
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

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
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
    } catch (err) {
      return null;
    }
  };

  const saved = useMemo(() => loadSavedForRegion(regionCode), [regionCode]);

  const [enteredCity, setEnteredCity] = useState(saved?.enteredCity ?? false);
  const [activeTab, setActiveTab] = useState('fleet');
  const [muted, setMuted] = useState(() => soundEngine._getSavedMute());

  useEffect(() => {
    soundEngine.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) soundEngine.stopAll();
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      soundEngine.dispose();
    };
  }, []);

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
  const [lockBreakers, setLockBreakers] = useState(saved?.lockBreakers ?? {});
  const [plantedCharges, setPlantedCharges] = useState([]);
  const [battleLog, setBattleLog] = useState(
    saved?.battleLog ?? [
      {
        id: 'init-wa',
        storeName: region.fleet[0]?.name || 'Perth City',
        car: region.fleet[0]?.car || 'Lamborghini Aventador SVJ',
        lockName: 'OUTER PERIMETER GATE',
        damage: 200,
        isCrit: true,
        timestamp: '19:86'
      }
    ]
  );
  const [vaultShaking, setVaultShaking] = useState(false);
  const [floatingHits, setFloatingHits] = useState([]);
  const [intelIndex, setIntelIndex] = useState(0);

  // Motion visual states
  const [garageVisitId, setGarageVisitId] = useState(0);
  const [garageEvent, setGarageEvent] = useState(null);
  const [vaultMotionState, setVaultMotionState] = useState({ mode: 'idle', key: 'init' });
  const [lockUnlockAnims, setLockUnlockAnims] = useState({});
  const [payphoneAnswered, setPayphoneAnswered] = useState(false);

  // Secret Mini-Game: Charlie's Lawn
  const [lawnGrid, setLawnGrid] = useState(() => generateLawnGrid());
  const [samsungTapCount, setSamsungTapCount] = useState(0);
  const [lawnGameOpen, setLawnGameOpen] = useState(false);
  const [lawnActive, setLawnActive] = useState(false);
  const [lawnTimeLeft, setLawnTimeLeft] = useState(60);
  const [goldenGnomeFound, setGoldenGnomeFound] = useState(false);
  const [pizzaBoostTimer, setPizzaBoostTimer] = useState(0);
  const [charliePos, setCharliePos] = useState({ x: 3, y: 2 });
  const [lawnStatusMsg, setLawnStatusMsg] = useState('FIX IT BEFORE DUSK!');

  // Secret Mini-Game: Feed Wasif Pizza
  const [wasifTapCount, setWasifTapCount] = useState(0);
  const [wasifGameOpen, setWasifGameOpen] = useState(false);
  const [wasifActive, setWasifActive] = useState(false);
  const [wasifTimeLeft, setWasifTimeLeft] = useState(15);
  const [wasifScore, setWasifScore] = useState(0);
  const [wasifHighScore, setWasifHighScore] = useState(() => {
    try {
      return Number(localStorage.getItem('wasif_pizza_highscore') || 0);
    } catch (err) {
      return 0;
    }
  });
  const [wasifQuote, setWasifQuote] = useState('NO PIZZA!');
  const [wasifPos, setWasifPos] = useState({ x: 50, y: 50 });
  const [wasifHitFlash, setWasifHitFlash] = useState(false);
  const [wasifMouthOpen, setWasifMouthOpen] = useState(false);

  // Easter eggs & Radio
  const [easterToast, setEasterToast] = useState('');
  const [orionStep, setOrionStep] = useState(0);
  const [orionUnlocked, setOrionUnlocked] = useState(false);
  const [shootingStarKey, setShootingStarKey] = useState(0);
  const [chopperSirenActive, setChopperSirenActive] = useState(false);
  const [speedboatBoosted, setSpeedboatBoosted] = useState(false);
  const [nightVisionMode, setNightVisionMode] = useState(false);
  const [cheatTapCount, setCheatTapCount] = useState(0);
  const [cheatCashRain, setCheatCashRain] = useState(false);
  const [radioStation, setRadioStation] = useState('OFF');
  const [radioTrackTitle, setRadioTrackTitle] = useState('Ocean Drive Sunset');

  useEffect(() => {
    const unsub = radioPlayer.subscribe((state) => {
      if (state?.track?.title) setRadioTrackTitle(state.track.title);
    });
    return unsub;
  }, []);

  // Payphone Hits
  const [activePayphoneWeek, setActivePayphoneWeek] = useState(saved?.activePayphoneWeek ?? 1);
  const [payphoneHits, setPayphoneHits] = useState(
    saved?.payphoneHits ?? buildPayphoneHits(region)
  );
  const [payphoneModalOpen, setPayphoneModalOpen] = useState(false);
  const [payphoneUnread, setPayphoneUnread] = useState(true);

  // Admin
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
  const [adminDashboardFilter, setAdminDashboardFilter] = useState('all');

  const triggerEasterToast = (msg) => {
    setEasterToast(msg);
    setTimeout(() => setEasterToast(''), 3200);
  };

  const triggerAdminToast = (msg) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(''), 3200);
  };

  const queueGarageEvent = (clip) => {
    setGarageEvent({ clip, id: `${clip}-${Date.now()}-${Math.random()}` });
  };

  const clearGarageEvent = (id) => {
    setGarageEvent((curr) => (curr && curr.id === id ? null : curr));
  };

  const openGarageForStore = (storeId) => {
    setGarageVisitId((v) => v + 1);
    setGarageEvent(null);
    setDetailStoreId(storeId);
    soundEngine.play('garage/enter');
    soundEngine.play('fixer/ride-ready', { delay: 420 });
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.play('ui/sound-on');
      if (radioStation !== 'OFF') soundEngine.startRadio();
    }
  };

  // --- Charlie's Lawn ---
  const lawnRating = useMemo(() => {
    if (!lawnGrid.length) return 0;
    const cleanCount = lawnGrid.filter(
      (t) => t === 'mowed' || t === 'gnome' || t === 'pizza'
    ).length;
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
      soundEngine.play('secrets/logo');
      triggerEasterToast("SECRET UNLOCKED: CHARLIE'S LAWN!");
    } else if (next >= 3) {
      soundEngine.play('ui/tap');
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
    soundEngine.play('garage/rev');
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
          soundEngine.play('rewards/nitro');
        } else if (tile === 'shiny') {
          copy[idx] = 'mowed';
          setGoldenGnomeFound(true);
          setLawnStatusMsg('SECRET: GOLDEN GNOME!');
          soundEngine.play('rewards/winner');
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
        if (t === 35) {
          setLawnGrid((g) => {
            const copy = [...g];
            if (copy[10] !== 'gnome') copy[10] = 'pizza';
            return copy;
          });
          setLawnStatusMsg('WASIF DROPPED A PIZZA!');
          soundEngine.play('phone/payphone-ring');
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
      soundEngine.play('rewards/winner');
      setLawnStatusMsg(goldenGnomeFound ? 'TRUE ENDING: GOLDEN GNOME!' : 'HOA APPROVED! 100%!');
    }
  }, [lawnActive, lawnRating, goldenGnomeFound]);

  // --- Feed Wasif Pizza ---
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
      soundEngine.play('secrets/logo');
      triggerEasterToast('SECRET UNLOCKED: FEED WASIF PIZZA!');
    } else if (next >= 3) {
      soundEngine.play('ui/tap');
      triggerEasterToast(`${5 - next} more taps...`);
    }
  };

  const startWasifGame = () => {
    setWasifScore(0);
    setWasifTimeLeft(15);
    setWasifActive(true);
    setWasifQuote('BRO STOP!');
    setWasifPos({ x: 50, y: 50 });
    soundEngine.play('garage/rev');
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
        } catch (err) {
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

  // --- Easter Eggs & Radio ---
  const handleOrionStarTap = (idx) => {
    const notes = ['secrets/alnitak', 'secrets/alnilam', 'secrets/mintaka'];
    soundEngine.play(notes[idx] || 'secrets/alnitak');
    setShootingStarKey((k) => k + 1);
    if (idx === orionStep) {
      const next = orionStep + 1;
      setOrionStep(next);
      if (next >= 3) {
        setOrionUnlocked(true);
        soundEngine.play('secrets/orion', { delay: 220 });
        triggerEasterToast("CONSTELLATION ALIGNED! ORION'S BELT UNLOCKED.");
      }
    } else {
      setOrionStep(1);
    }
  };

  const handleChopperTap = () => {
    soundEngine.play('secrets/chopper');
    setChopperSirenActive((prev) => !prev);
    triggerEasterToast('VCPD 5-STAR PURSUIT SIREN TOGGLED!');
  };

  const handleSpeedboatTap = () => {
    soundEngine.play('secrets/speedboat');
    setSpeedboatBoosted(true);
    setTimeout(() => setSpeedboatBoosted(false), 1800);
    triggerEasterToast('OCEAN DRIVE HYDRO-BOOST ENGAGED!');
  };

  const handleBillboardTap = () => {
    const next = !nightVisionMode;
    soundEngine.play(next ? 'secrets/night-vision' : 'secrets/daylight');
    setNightVisionMode(next);
    triggerEasterToast('GALAXY AI NIGHT-VISION SHADER TOGGLED!');
  };

  const handleCheatTap = () => {
    const next = cheatTapCount + 1;
    setCheatTapCount(next);
    if (next >= 5) {
      setCheatTapCount(0);
      setCheatCashRain(true);
      soundEngine.play('secrets/cheat-code');
      triggerEasterToast('CHEAT ACTIVATED: FYF BONUS RAIN!');
      setTimeout(() => setCheatCashRain(false), 3200);
    }
  };

  const handleCycleRadio = () => {
    const stations = ['LEONIDA HEAT', 'OFF'];
    const next = stations[(stations.indexOf(radioStation) + 1) % stations.length];
    setRadioStation(next);
    soundEngine.play('ui/toggle');
    if (next === 'OFF') {
      soundEngine.stopRadio();
      triggerEasterToast('RADIO OFF');
    } else {
      if (muted) {
        setMuted(false);
        soundEngine.setMuted(false);
      }
      soundEngine.startRadio();
      triggerEasterToast(`NOW PLAYING: ${radioTrackTitle}`);
    }
  };

  const handleSkipRadioTrack = (e) => {
    if (e) e.stopPropagation();
    soundEngine.play('ui/tap');
    radioPlayer.nextTrack();
  };

  // --- Auth & Navigation ---
  const handlePasscodeSubmit = (e) => {
    if (e) e.preventDefault();
    if (!loginModalStore) return;
    if (passcodeInput.trim() === loginModalStore.passcode) {
      soundEngine.play('access/granted');
      setLoggedStoreId(loginModalStore.id);
      openGarageForStore(loginModalStore.id);
      setLoginModalStore(null);
      setLoginError('');
    } else {
      soundEngine.play('access/denied');
      setLoginError('INVALID CREW PIN. TRY AGAIN.');
    }
  };

  const handleQuickDemoLogin = (store) => {
    soundEngine.play('access/granted');
    setLoggedStoreId(store.id);
    openGarageForStore(store.id);
    setLoginModalStore(null);
  };

  const handleEnterViceCity = () => {
    if (!muted) {
      soundEngine.setEnabled(true);
      soundEngine.play('ui/enter-city');
      soundEngine.play('fixer/welcome', { delay: 380 });
    }
    setEnteredCity(true);
  };

  const handleStoreCardClick = (store) => {
    if (loggedStoreId === store.id) {
      openGarageForStore(store.id);
    } else {
      soundEngine.play('access/crew-select');
      setLoginModalStore(store);
      setPasscodeInput('');
      setLoginError('');
    }
  };

  const handleWeeklyCheckIn = (storeId) => {
    const currentWeekKey = getWeekKey();
    const existing = weeklyCheckIns[storeId] || { lastWeek: '', streak: 0 };
    if (existing.lastWeek === currentWeekKey) return;
    soundEngine.play('milestones/nitro-plus-3');
    soundEngine.play('fixer/check-in', { delay: 360 });
    setWeeklyCheckIns((prev) => ({
      ...prev,
      [storeId]: { lastWeek: currentWeekKey, streak: existing.streak + 1 }
    }));
    setBonusCharges((prev) => ({
      ...prev,
      [storeId]: (prev[storeId] || 0) + 3
    }));
    queueGarageEvent('milestones/nitro-plus-3');
    triggerEasterToast('WEEKLY CHECK-IN CLAIMED! +3 FREE NITRO CHARGES.');
  };

  const handleSwitchRegion = (nextCode) => {
    const target = REGION_CONFIGS[nextCode];
    if (!target) return;
    soundEngine.play('ui/toggle');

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
          car: target.fleet[0]?.car || 'Lamborghini Aventador SVJ',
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
    } catch (err) {
      // ignore storage quota errors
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

  const enrichedStores = useMemo(() => {
    return stores.map((s) => {
      const pct = s.fullTarget > 0 ? Math.round((s.currentSales / s.fullTarget) * 1000) / 10 : 0;
      const cutInReached = s.currentSales >= s.cutInTarget;
      const fullReached = pct >= 100;
      const stretchReached = pct >= 120;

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

  const rankedStores = useMemo(
    () => [...enrichedStores].sort((a, b) => b.pct - a.pct || b.currentSales - a.currentSales),
    [enrichedStores]
  );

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
    if (!loggedStore || loggedStore.availableCharges <= 0 || vaultHp <= 0) {
      soundEngine.play('vault/empty');
      return;
    }

    setSpentCharges((prev) => ({
      ...prev,
      [loggedStore.id]: (prev[loggedStore.id] || 0) + 1
    }));

    soundEngine.play('vault/charge-armed');

    const chargeId = `c4-${Date.now()}-${Math.random()}`;
    const posX = Math.floor(24 + Math.random() * 52);
    const posY = Math.floor(26 + Math.random() * 44);
    const strikerStore = { ...loggedStore };
    const targetLockName =
      INITIAL_VAULT_LOCKS[Math.min(2, activeLockIndex)]?.name || 'STAR ISLAND VAULT';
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

      setVaultShaking(true);
      setTimeout(() => setVaultShaking(false), 450);

      let willBreach = false;
      let unlockedLockId = null;
      setVaultHp((prevHp) => {
        const nextHp = Math.max(0, prevHp - damage);
        const nowKey = `${Date.now()}-${Math.random()}`;
        if (prevHp > lock1Threshold && nextHp <= lock1Threshold) {
          unlockedLockId = 1;
          setLockBreakers((b) => ({ ...b, 1: strikerStore.name }));
          setLockUnlockAnims((a) => ({ ...a, 1: nowKey }));
        }
        if (prevHp > lock2Threshold && nextHp <= lock2Threshold) {
          unlockedLockId = 2;
          setLockBreakers((b) => ({ ...b, 2: strikerStore.name }));
          setLockUnlockAnims((a) => ({ ...a, 2: nowKey }));
        }
        if (prevHp > 0 && nextHp === 0) {
          willBreach = true;
          unlockedLockId = 3;
          setLockBreakers((b) => ({ ...b, 3: strikerStore.name }));
          setLockUnlockAnims((a) => ({ ...a, 3: nowKey }));
        }
        return nextHp;
      });

      if (willBreach || vaultHp - damage <= 0) {
        soundEngine.play('vault/vault-breach');
        soundEngine.play('fixer/vault', { delay: 480 });
        setVaultMotionState({ mode: 'breach', key: `breach-${Date.now()}` });
      } else if (isCrit) {
        soundEngine.play('vault/vault-critical');
        soundEngine.play('fixer/critical', { delay: 320 });
        setVaultMotionState({ mode: 'critical', key: `hit-${Date.now()}-${Math.random()}` });
      } else {
        soundEngine.play('vault/vault-hit');
        setVaultMotionState({ mode: 'hit', key: `hit-${Date.now()}-${Math.random()}` });
      }

      if (unlockedLockId) {
        soundEngine.play(`locks/unlock-${unlockedLockId}`, { delay: 220 });
      }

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

  // --- Payphone Hits ---
  const openPayphoneModal = () => {
    setPayphoneUnread(false);
    setPayphoneAnswered(false);
    setPayphoneModalOpen(true);
    soundEngine.play('phone/payphone-ring');
  };

  const handleAnswerPayphone = () => {
    soundEngine.stop('phone');
    setPayphoneAnswered(true);
    soundEngine.play('phone/payphone-answer', { level: 0.7 });
    soundEngine.play('fixer/briefing', { delay: 310 });
  };

  const handleDismissPayphone = () => {
    soundEngine.stop('phone');
    soundEngine.stop('voice');
    soundEngine.play('phone/hang-up');
    setPayphoneModalOpen(false);
  };

  const handleCopyThatPayphone = () => {
    soundEngine.stop('phone');
    soundEngine.stop('voice');
    soundEngine.play('phone/copy-that');
    setPayphoneModalOpen(false);
  };

  // --- TM Admin ---
  const handleAdminPinSubmit = (e) => {
    if (e) e.preventDefault();
    if (adminPinInput.trim() === '0427') {
      soundEngine.play('access/granted');
      setAdminUnlocked(true);
      setAdminPinError('');
      setAdminPinInput('');
    } else {
      soundEngine.play('access/denied');
      setAdminPinError('ACCESS DENIED. INVALID TM PASSCODE.');
    }
  };

  const handleGoogleSheetSync = async () => {
    soundEngine.play('ui/tap');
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
        const idCol = sHeaders.findIndex(
          (h) => h.includes('id') || h.includes('code') || h.includes('store')
        );
        const salesCol = sHeaders.findIndex(
          (h) =>
            h.includes('sale') ||
            h.includes('actual') ||
            h.includes('rev') ||
            h.includes('unit') ||
            h.includes('total')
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
          const updated = { ...store };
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
      soundEngine.play('ui/sync');
      setSyncStatus({
        state: 'success',
        message: `Live CSV Sync Complete (${Math.max(regRows.length - 1, region.fleet.length)} rows checked)`,
        lastSynced: nowTime,
        rowsParsed: updatedCount
      });
    } catch (err) {
      soundEngine.play('ui/error');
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
    soundEngine.play('rewards/nitro');
    setBonusCharges((prev) => ({
      ...prev,
      [adminGrantStoreId]: (prev[adminGrantStoreId] || 0) + 1
    }));
    const targetStore = stores.find((s) => s.id === adminGrantStoreId);
    triggerAdminToast(
      `+1 NITRO CHARGE GRANTED TO ${targetStore?.name.toUpperCase() || adminGrantStoreId}`
    );
  };

  const handleResetVaultHp = () => {
    soundEngine.play('ui/confirm');
    setVaultHp(VAULT_MAX_HP);
    setPlantedCharges([]);
    setLockBreakers({});
    setLockUnlockAnims({});
    setVaultMotionState({ mode: 'idle', key: `reset-${Date.now()}` });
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

  // --- TM Dashboard Stats (Private to unlocked TM Admin Console) ---
  const tmDashboardStats = useMemo(() => {
    const currentWeek = getWeekKey();
    const totalStores = enrichedStores.length;
    const eligibleCount = enrichedStores.filter((s) => s.cutInReached).length;
    const goldCount = enrichedStores.filter((s) => s.stretchReached).length;
    const checkedInCount = enrichedStores.filter(
      (s) => (weeklyCheckIns[s.id]?.lastWeek || '') === currentWeek
    ).length;
    const totalCurrentUnits = enrichedStores.reduce((sum, s) => sum + s.currentUnits, 0);
    const totalFullUnits = enrichedStores.reduce((sum, s) => sum + s.fullUnits, 0);
    const overallPct =
      totalFullUnits > 0 ? Math.round((totalCurrentUnits / totalFullUnits) * 1000) / 10 : 0;

    return {
      currentWeek,
      totalStores,
      eligibleCount,
      goldCount,
      checkedInCount,
      totalCurrentUnits,
      totalFullUnits,
      overallPct
    };
  }, [enrichedStores, weeklyCheckIns]);

  const filteredDashboardStores = useMemo(() => {
    const currentWeek = getWeekKey();
    return [...rankedStores].filter((s) => {
      if (adminDashboardFilter === 'below-cutin') return !s.cutInReached;
      if (adminDashboardFilter === 'no-checkin') {
        return (weeklyCheckIns[s.id]?.lastWeek || '') !== currentWeek;
      }
      if (adminDashboardFilter === 'gold') return s.stretchReached;
      return true;
    });
  }, [rankedStores, adminDashboardFilter, weeklyCheckIns]);

  const handleCopyHuddleSummary = () => {
    const currentWeek = getWeekKey();
    const belowCutIn = rankedStores.filter((s) => !s.cutInReached).map((s) => s.name);
    const noCheckIn = rankedStores
      .filter((s) => (weeklyCheckIns[s.id]?.lastWeek || '') !== currentWeek)
      .map((s) => s.name);

    const summary = [
      `VICE CITY HUSTLE — ${region.code} TM SNAPSHOT (${currentWeek})`,
      `• State Units: ${tmDashboardStats.totalCurrentUnits} / ${tmDashboardStats.totalFullUnits} (${tmDashboardStats.overallPct}%)`,
      `• FYF Eligible (Past Cut-In): ${tmDashboardStats.eligibleCount}/${tmDashboardStats.totalStores}`,
      `• Checked In This Week: ${tmDashboardStats.checkedInCount}/${tmDashboardStats.totalStores}`,
      `• 120% Gold Crews: ${tmDashboardStats.goldCount}`,
      belowCutIn.length ? `• Needs Cut-In Nudge: ${belowCutIn.join(', ')}` : '• All stores past Cut-In!',
      noCheckIn.length ? `• Missing Weekly Check-In: ${noCheckIn.join(', ')}` : '• 100% Weekly Check-In!'
    ].join('\n');

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(summary)
        .then(() => {
          soundEngine.play('ui/confirm');
          triggerAdminToast('HUDDLE SUMMARY COPIED TO CLIPBOARD!');
        })
        .catch(() => {
          soundEngine.play('ui/error');
          triggerAdminToast('UNABLE TO ACCESS CLIPBOARD');
        });
    } else {
      soundEngine.play('ui/confirm');
      triggerAdminToast('SUMMARY READY (CLIPBOARD UNAVAILABLE)');
    }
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
            <div className="flex items-center gap-1">
              <button
                onClick={handleCycleRadio}
                className={`px-2.5 py-1.5 rounded-full border text-[10px] font-extrabold flex items-center gap-1 transition cursor-pointer ${
                  radioStation !== 'OFF'
                    ? 'bg-[#ff2a85]/25 border-[#ff2a85] text-[#ffcc00] shadow-[0_0_12px_rgba(255,42,133,0.5)]'
                    : 'bg-[#1a0b30]/90 border-white/15 text-purple-200/80 hover:border-[#00f0ff]'
                }`}
                title="Toggle LEONIDA HEAT Radio"
              >
                <Radio className={`w-3.5 h-3.5 ${radioStation !== 'OFF' ? 'animate-spin' : ''}`} />
                <span className="max-w-[110px] truncate">
                  {radioStation === 'OFF' ? 'LEONIDA HEAT' : radioTrackTitle}
                </span>
              </button>
              {radioStation !== 'OFF' && (
                <button
                  onClick={handleSkipRadioTrack}
                  className="p-1.5 rounded-full bg-[#1a0b30]/90 border border-[#ff2a85]/50 text-[#ffcc00] hover:border-[#00f0ff] transition cursor-pointer text-[10px] leading-none"
                  aria-label="Skip to next track"
                  title="Next track"
                >
                  ⏭
                </button>
              )}
            </div>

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
              cutInReached={true}
              stretchReached={true}
              size="hero"
            />
          </div>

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
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                                className={`w-full h-full object-contain p-0.5 ${
                                  pizzaBoostTimer > 0 ? 'animate-bounce' : ''
                                }`}
                              />
                            ) : tile === 'weed' ? (
                              <img
                                src="/lawn-weed.png"
                                alt="Weed"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                                className="w-full h-full object-contain p-0.5"
                              />
                            ) : tile === 'gnome' ? (
                              <img
                                src="/lawn-gnome.png"
                                alt="Gnome"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                                className="w-full h-full object-contain p-0.5"
                              />
                            ) : tile === 'pizza' ? (
                              <img
                                src="/pizza-slice.png"
                                alt="Pizza"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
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
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                          className="w-36 h-36 object-contain drop-shadow-[0_0_24px_rgba(255,204,0,0.85)] animate-bounce"
                        />
                      ) : (
                        <img
                          src="/charlie-mower-front.png"
                          alt="Charlie's Lawn"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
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
                soundEngine.play('ui/back');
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
                  onClick={() => openGarageForStore(loggedStore.id)}
                  className="text-[11px] font-bold text-[#00f0ff] underline cursor-pointer"
                >
                  Garage
                </button>
                <button
                  onClick={() => {
                    soundEngine.stopAll();
                    soundEngine.play('access/log-out');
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
          onClick={() => {
            soundEngine.play('ui/intel');
            setIntelIndex((prev) => (prev + 1) % tickerHeadlines.length);
          }}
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

        {/* VIEW 1: FLEET */}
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

        {/* VIEW 2: TURF RANK */}
        {activeTab === 'leaderboard' && (
          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-vice text-3xl text-white tracking-wider leading-none">
                  {region.code} TURF RANK &amp; ${region.poolTotal.toLocaleString()} FYF POOL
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

        {/* VIEW 3: VAULT HEIST */}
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
                    : 'VAULT BREACHED — ALL 3 LOCKS CLAIMED!'}
                </div>

                <div className="font-vice text-5xl sm:text-6xl text-white tracking-wider drop-shadow-[0_0_16px_rgba(255,204,0,0.45)]">
                  {vaultHp.toLocaleString()} HP
                </div>
                <div className="text-[11px] font-bold text-purple-300/75">
                  OF {VAULT_MAX_HP.toLocaleString()} TOTAL VAULT ARMOR
                </div>
              </div>

              <div className="relative my-3 flex items-center justify-center">
                <div
                  className="relative w-48 sm:w-56 flex items-center justify-center"
                  style={{ aspectRatio: '384 / 248' }}
                >
                  {vaultMotionState.mode === 'breach' ? (
                    <ViceMotion
                      clip="vault/vault-breach"
                      playKey={vaultMotionState.key}
                      fallback="/vault-open.png"
                      alt="Star Island Vault Breaching"
                      className="w-full h-full drop-shadow-[0_0_30px_rgba(255,204,0,0.85)]"
                      onDone={() =>
                        setVaultMotionState({ mode: 'open', key: `open-${Date.now()}` })
                      }
                    />
                  ) : vaultHp <= 0 || vaultMotionState.mode === 'open' ? (
                    <ViceMotion
                      clip="vault/vault-open"
                      playKey="vault-open"
                      fallback="/vault-open.png"
                      alt="Star Island Vault Breached"
                      className="w-full h-full drop-shadow-[0_0_30px_rgba(255,204,0,0.85)]"
                    />
                  ) : vaultMotionState.mode === 'critical' ? (
                    <ViceMotion
                      clip="vault/vault-critical"
                      playKey={vaultMotionState.key}
                      fallback="/vault-closed.png"
                      alt="Vault Critical Hit"
                      className="w-full h-full drop-shadow-[0_0_30px_rgba(255,204,0,0.9)]"
                      onDone={() => setVaultMotionState({ mode: 'idle', key: 'idle' })}
                    />
                  ) : vaultMotionState.mode === 'hit' ? (
                    <ViceMotion
                      clip="vault/vault-hit"
                      playKey={vaultMotionState.key}
                      fallback="/vault-closed.png"
                      alt="Vault Hit"
                      className="w-full h-full drop-shadow-[0_0_24px_rgba(0,240,255,0.85)]"
                      onDone={() => setVaultMotionState({ mode: 'idle', key: 'idle' })}
                    />
                  ) : (
                    <ViceMotion
                      clip="vault/vault-idle"
                      playKey="vault-idle"
                      fallback="/vault-closed.png"
                      alt="Star Island Armored Vault"
                      className="w-full h-full drop-shadow-[0_0_24px_rgba(255,42,133,0.65)]"
                    />
                  )}
                </div>

                {plantedCharges.map((charge) => (
                  <div
                    key={charge.id}
                    style={{ left: `${charge.x}%`, top: `${charge.y}%` }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center"
                  >
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <ViceMotion
                        clip="vault/charge-armed"
                        playKey={charge.id}
                        fallback="/c4-charge.png"
                        alt="Armed Nitro Charge"
                        className="w-12 h-12 drop-shadow-[0_0_16px_#ff2a85]"
                      />
                    </div>
                    <span className="-mt-1 px-1.5 py-0.2 rounded bg-[#120822] border border-[#ff2a85] font-vice text-[10px] text-[#ffcc00] tracking-wider">
                      ARMED • 1.0s
                    </span>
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
                  const unlockAnimKey = lockUnlockAnims[lock.id];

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
                      <div className="flex justify-center mb-1 h-7 items-center">
                        {isBroken ? (
                          unlockAnimKey ? (
                            <ViceMotion
                              clip="locks/lock-unlock"
                              playKey={unlockAnimKey}
                              alt={`Unlocking Lock 0${lock.id}`}
                              className="w-7 h-7"
                              onDone={() =>
                                setLockUnlockAnims((prev) => {
                                  const next = { ...prev };
                                  delete next[lock.id];
                                  return next;
                                })
                              }
                            />
                          ) : (
                            <ViceMotion
                              clip="locks/lock-open"
                              alt={`Lock 0${lock.id} Open`}
                              className="w-7 h-7"
                            />
                          )
                        ) : isCurrentTarget ? (
                          <ViceMotion
                            clip="locks/lock-targeting"
                            alt={`Lock 0${lock.id} Targeting`}
                            className="w-7 h-7"
                          />
                        ) : (
                          <ViceMotion
                            clip="locks/lock-armed"
                            alt={`Lock 0${lock.id} Armed`}
                            className="w-7 h-7"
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
                        <ViceMotion
                          clip={isBroken ? 'icons/briefcase-claimed' : 'icons/briefcase'}
                          fallback="/briefcase.png"
                          alt={isBroken ? 'Briefcase Claimed' : 'Mystery Briefcase'}
                          className="w-6 h-6 drop-shadow-[0_0_8px_rgba(255,204,0,0.65)]"
                        />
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
                  SELECT &amp; UNLOCK YOUR STORE IN FLEET TO PLANT CHARGES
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

        {/* VIEW 4: TM ADMIN CONSOLE (PASSCODE: 0427) */}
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
                  onChange={(e) => {
                    const next = e.target.value;
                    if (next.length > adminPinInput.length) {
                      soundEngine.play('access/pin-key');
                    } else if (next.length < adminPinInput.length) {
                      soundEngine.play('access/pin-delete');
                    }
                    setAdminPinInput(next);
                  }}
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

                {/* Territory Switcher (Siloed WA / SA / NT) */}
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

                {/* TM Territory Overview Dashboard (Private to TM Admin) */}
                <div className="bg-[#180a2e]/95 border border-[#00f0ff]/45 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-vice text-lg text-[#00f0ff] tracking-wider block leading-none">
                        {region.code} TERRITORY DASHBOARD
                      </span>
                      <span className="text-[10px] text-purple-300/75 font-semibold">
                        Private unit totals &amp; weekly check-in health
                      </span>
                    </div>
                    <button
                      onClick={handleCopyHuddleSummary}
                      className="px-2.5 py-1.5 rounded-xl bg-[#ffcc00] text-[#120822] font-vice text-sm tracking-wider cursor-pointer hover:brightness-110 transition shrink-0"
                    >
                      COPY SUMMARY
                    </button>
                  </div>

                  {/* Top KPI Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div className="bg-[#120822] border border-white/10 rounded-xl p-2">
                      <div className="text-[9px] font-bold text-purple-300/75 uppercase">
                        State Units
                      </div>
                      <div className="font-vice text-xl text-[#00f0ff] leading-tight">
                        {tmDashboardStats.totalCurrentUnits}/{tmDashboardStats.totalFullUnits}
                      </div>
                      <div className="text-[9px] font-extrabold text-white/90">
                        {tmDashboardStats.overallPct}%
                      </div>
                    </div>
                    <div className="bg-[#120822] border border-white/10 rounded-xl p-2">
                      <div className="text-[9px] font-bold text-purple-300/75 uppercase">
                        Eligible
                      </div>
                      <div className="font-vice text-xl text-[#ffcc00] leading-tight">
                        {tmDashboardStats.eligibleCount}/{tmDashboardStats.totalStores}
                      </div>
                      <div className="text-[9px] text-purple-300/70">PAST CUT-IN</div>
                    </div>
                    <div className="bg-[#120822] border border-white/10 rounded-xl p-2">
                      <div className="text-[9px] font-bold text-purple-300/75 uppercase">
                        Checked In
                      </div>
                      <div className="font-vice text-xl text-[#4ade80] leading-tight">
                        {tmDashboardStats.checkedInCount}/{tmDashboardStats.totalStores}
                      </div>
                      <div className="text-[9px] text-purple-300/70">THIS WEEK</div>
                    </div>
                    <div className="bg-[#120822] border border-white/10 rounded-xl p-2">
                      <div className="text-[9px] font-bold text-purple-300/75 uppercase">
                        120% Gold
                      </div>
                      <div className="font-vice text-xl text-[#ff85b8] leading-tight">
                        {tmDashboardStats.goldCount}
                      </div>
                      <div className="text-[9px] text-purple-300/70">OVER-PERF</div>
                    </div>
                  </div>

                  {/* Quick Filter Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: 'ALL' },
                      { id: 'below-cutin', label: 'BELOW CUT-IN' },
                      { id: 'no-checkin', label: 'NO CHECK-IN' },
                      { id: 'gold', label: '120% GOLD' }
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        onClick={() => {
                          soundEngine.play('ui/tap');
                          setAdminDashboardFilter(pill.id);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold tracking-wide border transition cursor-pointer ${
                          adminDashboardFilter === pill.id
                            ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff]'
                            : 'bg-black/30 border-white/10 text-purple-200/80 hover:border-white/30'
                        }`}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>

                  {/* Store Health List */}
                  <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                    {filteredDashboardStores.length === 0 ? (
                      <div className="text-center text-xs text-purple-300/70 py-4 bg-[#120822] rounded-xl border border-white/10">
                        No stores match this filter.
                      </div>
                    ) : (
                      filteredDashboardStores.map((store) => {
                        const checkedInThisWeek =
                          (weeklyCheckIns[store.id]?.lastWeek || '') ===
                          tmDashboardStats.currentWeek;
                        const streak = weeklyCheckIns[store.id]?.streak || 0;
                        return (
                          <div
                            key={store.id}
                            className="bg-[#120822] border border-white/10 rounded-xl px-3 py-2 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-xs text-white truncate">
                                  {store.name}
                                </span>
                                {store.stretchReached && (
                                  <span className="text-[8px] font-extrabold px-1 py-0.2 rounded bg-[#ffcc00] text-[#120822]">
                                    GOLD
                                  </span>
                                )}
                                {!store.cutInReached && (
                                  <span className="text-[8px] font-extrabold px-1 py-0.2 rounded bg-[#ff2a85]/25 text-[#ff85b8] border border-[#ff2a85]/50">
                                    CUT-IN
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-purple-300/75 mt-0.5 flex items-center gap-2">
                                <span>
                                  {store.currentUnits}/{store.fullUnits}u (Min {store.cutInUnits}u)
                                </span>
                                <span
                                  className={
                                    checkedInThisWeek
                                      ? 'text-[#4ade80] font-bold'
                                      : 'text-purple-400/70'
                                  }
                                >
                                  {checkedInThisWeek ? `✓ Wk (${streak})` : '— No check-in'}
                                </span>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="font-vice text-lg text-[#ffcc00] leading-none">
                                {store.pct}%
                              </div>
                              <div className="text-[9px] font-bold text-[#00f0ff]">
                                {store.availableCharges} NITRO
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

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
                onChange={(e) => {
                  const next = e.target.value;
                  if (next.length > passcodeInput.length) {
                    soundEngine.play('access/pin-key');
                  } else if (next.length < passcodeInput.length) {
                    soundEngine.play('access/pin-delete');
                  }
                  setPasscodeInput(next);
                }}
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
                onClick={() => {
                  soundEngine.play('garage/close');
                  setDetailStoreId(null);
                }}
                className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
                aria-label="Close Garage"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <GarageCarMotion
                key={`${detailStore.id}-${garageVisitId}`}
                store={detailStore}
                visitId={garageVisitId}
                event={garageEvent}
                onClearEvent={clearGarageEvent}
                onTapCar={() => {
                  soundEngine.play('garage/rev');
                  queueGarageEvent('garage/rev');
                }}
              />

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-[#120822] border border-white/10 rounded-xl p-2.5">
                  <div className="text-[9px] font-bold text-purple-300/75 uppercase">Current</div>
                  <div className="font-vice text-2xl text-[#00f0ff]">
                    {detailStore.currentUnits}
                  </div>
                  <div className="text-[9px] text-purple-300/70">UNITS</div>
                </div>
                <div className="bg-[#120822] border border-white/10 rounded-xl p-2.5">
                  <div className="text-[9px] font-bold text-purple-300/75 uppercase">
                    Cut-In Min.
                  </div>
                  <div className="font-vice text-2xl text-[#ff85b8]">
                    {detailStore.cutInUnits}
                  </div>
                  <div className="text-[9px] text-purple-300/70">UNITS</div>
                </div>
                <div className="bg-[#120822] border border-white/10 rounded-xl p-2.5">
                  <div className="text-[9px] font-bold text-purple-300/75 uppercase">
                    Full Target
                  </div>
                  <div className="font-vice text-2xl text-[#ffcc00]">
                    {detailStore.fullUnits}
                  </div>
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
                  {detailStore.cutInReached
                    ? '● ELIGIBLE FOR FYF POOL'
                    : '● HIT CUT-IN TO QUALIFY'}
                </span>
              </div>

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
                onClick={handleDismissPayphone}
                className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
                aria-label="Close Payphone Hit"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => {
                  if (!payphoneAnswered) handleAnswerPayphone();
                }}
              >
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#00f0ff] shadow-[0_0_16px_rgba(0,240,255,0.4)] shrink-0 bg-[#120822]">
                  <ViceMotion
                    clip="phone/fixer-call"
                    fallback="/fixer.png"
                    alt="The Fixer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-[#120822] border border-[#ff2a85]/50 p-1 shrink-0 flex items-center justify-center">
                  {payphoneAnswered ? (
                    <ViceMotion
                      clip="phone/payphone-answer"
                      playKey={`ans-${activePayphoneWeek}-${payphoneAnswered}`}
                      fallback="/payphone.png"
                      alt="Call Answered"
                      className="w-full h-full"
                    />
                  ) : (
                    <ViceMotion
                      clip="phone/payphone-ring"
                      fallback="/payphone.png"
                      alt="Incoming Payphone Call"
                      className="w-full h-full"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-[#ff85b8] tracking-widest uppercase leading-tight">
                    {payphoneHits[activePayphoneWeek]?.caller}
                  </div>
                  <div className="text-xs text-purple-200/80 mt-0.5">
                    {payphoneAnswered ? 'Line Connected' : 'Tap to Answer Directive'}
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
                onClick={handleCopyThatPayphone}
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
                aria-label="Close Feed Wasif Pizza"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 text-center space-y-3">
              <div className="flex items-center justify-between text-xs font-extrabold px-2">
                <span className="text-[#00f0ff]">TIME: {wasifTimeLeft}s</span>
                <span className="text-[#ff85b8]">{wasifQuote}</span>
                <span className="text-[#ffcc00]">SCORE: {wasifScore}</span>
              </div>

              <div className="relative h-60 w-full rounded-2xl bg-[#120822] border border-white/10 overflow-hidden">
                {wasifActive ? (
                  <button
                    onClick={handleFeedWasifTap}
                    style={{
                      left: `${wasifPos.x}%`,
                      top: `${wasifPos.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    className={`absolute w-28 h-28 rounded-full border-4 border-[#ffcc00] overflow-hidden shadow-[0_0_24px_rgba(255,204,0,0.55)] cursor-pointer transition-transform ${
                      wasifHitFlash ? 'scale-110' : 'scale-100'
                    }`}
                  >
                    <img
                      src={wasifMouthOpen ? '/wasif-open.png' : '/wasif-closed.png'}
                      alt="Wasif"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center p-4">
                    <span className="text-5xl mb-2">🍕</span>
                    <p className="text-xs text-purple-200/80">
                      Tap Wasif to feed him as many slices as you can in 15 seconds!
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={wasifActive ? handleFeedWasifTap : startWasifGame}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ff2a85] to-[#ffcc00] text-[#120822] font-vice text-xl tracking-wider cursor-pointer"
              >
                {wasifActive ? 'THROW PIZZA 🍕' : 'START GAME'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION BAR */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-[#120822]/95 backdrop-blur-lg border-t border-[#ff2a85]/40 px-2 py-2">
        <div className="max-w-xl mx-auto grid grid-cols-4 gap-1">
          {[
            { id: 'fleet', label: 'Fleet', icon: Car, motionIcon: 'icons/fleet', sfx: 'nav/fleet' },
            {
              id: 'leaderboard',
              label: 'Turf Rank',
              icon: Trophy,
              motionIcon: 'icons/turf-rank',
              sfx: 'nav/turf-rank'
            },
            {
              id: 'vault',
              label: 'Vault Heist',
              icon: ShieldAlert,
              motionIcon: 'icons/vault',
              sfx: 'nav/vault-heist'
            },
            {
              id: 'admin',
              label: 'TM Admin',
              icon: Sliders,
              motionIcon: 'icons/admin',
              sfx: 'nav/tm-admin'
            }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.play(tab.sfx);
                  setActiveTab(tab.id);
                }}
                aria-label={tab.label}
                className={`py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                  active
                    ? 'bg-gradient-to-t from-[#ff2a85]/25 to-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/45 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                    : 'text-purple-300/65 hover:text-white'
                }`}
              >
                {active ? (
                  <ViceMotion clip={tab.motionIcon} alt={tab.label} className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
                <span className="text-[10px] font-extrabold tracking-wide">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}