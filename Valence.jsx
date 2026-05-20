import { useState, useEffect, useRef, useCallback } from "react";
import {
  Zap, Leaf, Wallet, ChevronRight, Activity, Battery,
  MapPin, ToggleLeft, ToggleRight, ShoppingCart, TrendingUp,
  Clock, Wind, Cpu, Radio, Star, ArrowUpRight, Circle,
  CheckCircle, AlertCircle, Plug, Car, Home, Lock,
  BarChart2, Globe, Layers, X, Copy, LogOut, ExternalLink,
  ChevronDown, Shield
} from "lucide-react";

// ── Wallet SVG Icons — faithful inline logos ─────────────────

// Phantom: purple gradient bg + ghost/visor shape
const PhantomIcon = () => (
  <svg width="28" height="28" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ph_bg" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
        <stop stopColor="#534BB1"/>
        <stop offset="1" stopColor="#551BF9"/>
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="26" fill="url(#ph_bg)"/>
    {/* Ghost head outline */}
    <path d="M64 22C43.5 22 27 38.5 27 59C27 72 32 80 40 86C41.5 87.1 42 89 41.5 90.8C40.5 94 39 97 37 100C42 99 47 96.5 51 93.5C52.5 92.4 54.5 92.2 56.2 92.8C58.7 93.6 61.3 94 64 94C84.5 94 101 78.5 101 59C101 38.5 84.5 22 64 22Z" fill="white"/>
    {/* Left eye */}
    <ellipse cx="52" cy="57" rx="7" ry="8.5" fill="#534BB1"/>
    <ellipse cx="54" cy="55" rx="2.5" ry="2.5" fill="white"/>
    {/* Right eye */}
    <ellipse cx="76" cy="57" rx="7" ry="8.5" fill="#534BB1"/>
    <ellipse cx="78" cy="55" rx="2.5" ry="2.5" fill="white"/>
    {/* Visor band */}
    <path d="M57 70C57 68.3 58.3 67 60 67H68C69.7 67 71 68.3 71 70C71 75.5 67.5 80 64 80C60.5 80 57 75.5 57 70Z" fill="#534BB1"/>
  </svg>
);

// Solflare: dark bg + orange flame/sun burst — official brand
const SolflareIcon = () => (
  <svg width="28" height="28" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sf_flame" x1="64" y1="15" x2="64" y2="113" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFC10B"/>
        <stop offset="0.5" stopColor="#FB8C00"/>
        <stop offset="1" stopColor="#E65100"/>
      </linearGradient>
      <linearGradient id="sf_glow" x1="40" y1="40" x2="88" y2="88" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFD740"/>
        <stop offset="1" stopColor="#FF6D00"/>
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="26" fill="#1A1A1A"/>
    {/* Outer rays */}
    <path d="M64 15L68 48H60L64 15Z" fill="url(#sf_flame)" opacity="0.5"/>
    <path d="M64 113L60 80H68L64 113Z" fill="url(#sf_flame)" opacity="0.5"/>
    <path d="M15 64L48 60V68L15 64Z" fill="url(#sf_flame)" opacity="0.5"/>
    <path d="M113 64L80 68V60L113 64Z" fill="url(#sf_flame)" opacity="0.5"/>
    <path d="M28 28L52 52L46 58L22 34L28 28Z" fill="url(#sf_flame)" opacity="0.4"/>
    <path d="M100 100L76 76L82 70L106 94L100 100Z" fill="url(#sf_flame)" opacity="0.4"/>
    <path d="M100 28L76 52L82 58L106 34L100 28Z" fill="url(#sf_flame)" opacity="0.4"/>
    <path d="M28 100L52 76L46 70L22 94L28 100Z" fill="url(#sf_flame)" opacity="0.4"/>
    {/* Core sun circle */}
    <circle cx="64" cy="64" r="22" fill="url(#sf_glow)"/>
    <circle cx="64" cy="64" r="13" fill="#FFF8E1" opacity="0.95"/>
    <circle cx="64" cy="64" r="7" fill="url(#sf_flame)"/>
  </svg>
);

// Backpack: red bg + backpack bag silhouette — official brand
const BackpackIcon = () => (
  <svg width="28" height="28" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="128" height="128" rx="26" fill="#E33E3F"/>
    {/* Shoulder strap top arc */}
    <path d="M46 38C46 27.5 54.5 20 64 20C73.5 20 82 27.5 82 38" stroke="white" strokeWidth="8" strokeLinecap="round" fill="none"/>
    {/* Strap connector bar */}
    <rect x="40" y="36" width="48" height="8" rx="4" fill="white"/>
    {/* Main bag body */}
    <rect x="30" y="44" width="68" height="60" rx="12" fill="white"/>
    {/* Center pocket */}
    <rect x="44" y="58" width="40" height="30" rx="8" fill="#E33E3F"/>
    {/* Pocket zipper pull */}
    <rect x="60" y="54" width="8" height="8" rx="4" fill="white"/>
    {/* Pocket horizontal line (zipper) */}
    <line x1="44" y1="70" x2="84" y2="70" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

// Torus (Web3Auth): blue gradient bg + key/shield icon — official brand colors
const TorusIcon = () => (
  <svg width="28" height="28" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="torus_bg" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1A73E8"/>
        <stop offset="1" stopColor="#0D47A1"/>
      </linearGradient>
      <linearGradient id="torus_key" x1="40" y1="30" x2="90" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF"/>
        <stop offset="1" stopColor="#BBDEFB"/>
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="26" fill="url(#torus_bg)"/>
    {/* Key ring */}
    <circle cx="57" cy="50" r="18" stroke="url(#torus_key)" strokeWidth="9" fill="none"/>
    {/* Key shaft */}
    <rect x="69" y="56" width="30" height="9" rx="4.5" fill="url(#torus_key)"/>
    {/* Key teeth */}
    <rect x="82" y="65" width="7" height="10" rx="3" fill="url(#torus_key)"/>
    <rect x="93" y="65" width="7" height="7" rx="3" fill="url(#torus_key)"/>
  </svg>
);

// ── Solana Wallet Adapters ───────────────────────────────────
const WALLETS = [
  {
    id: "phantom",
    name: "Phantom",
    IconComponent: PhantomIcon,
    url: "https://phantom.app",
    getProvider: () => {
      if (typeof window !== "undefined") {
        if (window.phantom?.solana?.isPhantom) return window.phantom.solana;
        if (window.solana?.isPhantom) return window.solana;
      }
      return null;
    },
  },
  {
    id: "solflare",
    name: "Solflare",
    IconComponent: SolflareIcon,
    url: "https://solflare.com",
    getProvider: () => {
      if (typeof window !== "undefined") {
        if (window.solflare?.isSolflare) return window.solflare;
      }
      return null;
    },
  },
  {
    id: "backpack",
    name: "Backpack",
    IconComponent: BackpackIcon,
    url: "https://www.backpack.app",
    getProvider: () => {
      if (typeof window !== "undefined") {
        if (window.backpack) return window.backpack;
        if (window.xnft?.solana) return window.xnft.solana;
      }
      return null;
    },
  },
  {
    id: "torus",
    name: "Torus",
    IconComponent: TorusIcon,
    url: "https://tor.us",
    getProvider: () => {
      if (typeof window !== "undefined") {
        if (window.torus) return window.torus;
      }
      return null;
    },
  },
];

function shortenAddress(addr) {
  if (!addr) return "";
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
}

// ── Simulated Data ───────────────────────────────────────────
const DRIVER_SESSIONS = [
  { id: 1, date: "May 19, 2026", location: "Valence Hub — Jakarta Selatan", kwh: 24.5, val: 12.25, duration: "1h 14m" },
  { id: 2, date: "May 17, 2026", location: "GreenPort — Sudirman", kwh: 18.0, val: 9.0, duration: "52m" },
  { id: 3, date: "May 15, 2026", location: "EcoDock — BSD City", kwh: 32.0, val: 16.0, duration: "1h 38m" },
  { id: 4, date: "May 12, 2026", location: "Valence Hub — Kelapa Gading", kwh: 8.5, val: 4.25, duration: "24m" },
];
const MAP_NODES = [
  { id: 1, name: "Valence Hub — Sudirman", lat: 28, lng: 40, status: "available", price: 0.5, power: "22 kW", rating: 4.9 },
  { id: 2, name: "GreenPort — Senayan", lat: 55, lng: 22, status: "busy", price: 0.45, power: "11 kW", rating: 4.7 },
  { id: 3, name: "EcoDock — SCBD", lat: 38, lng: 65, status: "available", price: 0.6, power: "50 kW", rating: 5.0 },
  { id: 4, name: "Valence Node — Kemang", lat: 68, lng: 48, status: "available", price: 0.4, power: "7 kW", rating: 4.5 },
];

// ── PulseDot ─────────────────────────────────────────────────
function PulseDot({ color = "#10b981" }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ backgroundColor: color }} />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: color }} />
    </span>
  );
}

// ── StatCard ─────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, accent = "#10b981", trend }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-[#0d1a14] to-[#0a0f0c] p-5 group hover:border-emerald-500/20 transition-all duration-300">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(ellipse at top left, ${accent}08 0%, transparent 70%)` }} />
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-xl" style={{ backgroundColor: `${accent}15`, border: `1px solid ${accent}20` }}>
          <Icon size={18} style={{ color: accent }} />
        </div>
        {trend && (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
            <ArrowUpRight size={12} /> {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-black tracking-tight text-white mb-1">{value}</p>
      <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">{label}</p>
      {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  WALLET MODAL
// ══════════════════════════════════════════════════════════════
function WalletModal({ onClose, onConnect, notify }) {
  const [connecting, setConnecting] = useState(null);

  const handleWalletClick = useCallback(async (wallet) => {
    setConnecting(wallet.id);
    try {
      const provider = wallet.getProvider();

      if (!provider) {
        // Wallet not installed — open install page
        window.open(wallet.url, "_blank");
        notify(`${wallet.name} not found. Opening install page…`, "info");
        setConnecting(null);
        return;
      }

      // Request connection
      const resp = await provider.connect();
      const pubkey = resp?.publicKey?.toString?.() ?? resp?.publicKey ?? null;

      if (!pubkey) throw new Error("No public key returned");

      onConnect({ wallet: wallet.name, address: pubkey });
      notify(`${wallet.name} connected!`);
      onClose();
    } catch (err) {
      console.error(err);
      if (err?.code === 4001 || err?.message?.toLowerCase().includes("user rejected")) {
        notify("Connection rejected by user", "error");
      } else {
        notify(`Failed to connect ${wallet.name}`, "error");
      }
    } finally {
      setConnecting(null);
    }
  }, [onConnect, onClose, notify]);

  // Detect installed wallets
  const isInstalled = (w) => !!w.getProvider();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="relative w-full max-w-sm rounded-3xl border border-white/10 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0d1a14 0%, #060c09 100%)" }}>

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div>
            <h2 className="text-lg font-black tracking-tight text-white">Connect Wallet</h2>
            <p className="text-xs text-slate-500 mt-0.5">Choose a Solana wallet to continue</p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all">
            <X size={14} />
          </button>
        </div>

        {/* Solana badge */}
        <div className="px-6 pt-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-purple-500/8 border border-purple-500/15">
            <div className="w-4 h-4 rounded-full" style={{ background: "linear-gradient(135deg, #9945FF, #14F195)" }} />
            <span className="text-xs font-semibold text-purple-300">Solana Network</span>
            <span className="ml-auto text-[10px] text-purple-400/60 mono">mainnet-beta</span>
          </div>
        </div>

        {/* Wallet list */}
        <div className="p-4 space-y-2">
          {WALLETS.map((w) => {
            const installed = isInstalled(w);
            const isLoading = connecting === w.id;
            return (
              <button key={w.id} onClick={() => handleWalletClick(w)} disabled={!!connecting}
                className="w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 text-left group
                  border-white/5 hover:border-emerald-500/25 hover:bg-emerald-500/5 disabled:opacity-60 disabled:cursor-not-allowed">

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 bg-white/5 border border-white/8 flex items-center justify-center">
                  <w.IconComponent />
                </div>

                {/* Name + status */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">{w.name}</p>
                  <p className="text-xs mt-0.5 flex items-center gap-1.5">
                    {installed
                      ? <><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /><span className="text-emerald-500">Detected</span></>
                      : <><span className="w-1.5 h-1.5 rounded-full bg-slate-600 inline-block" /><span className="text-slate-500">Not installed</span></>
                    }
                  </p>
                </div>

                {/* Right */}
                <div className="flex-shrink-0">
                  {isLoading ? (
                    <div className="w-5 h-5 rounded-full border-2 border-emerald-500/30 border-t-emerald-500 animate-spin" />
                  ) : installed ? (
                    <ChevronRight size={16} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
                  ) : (
                    <ExternalLink size={14} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/2 border border-white/5">
            <Shield size={13} className="text-emerald-500 mt-0.5 flex-shrink-0" />
            <p className="text-[11px] text-slate-500 leading-relaxed">
              By connecting, you agree to Valence's Terms of Service. We never store your private keys or seed phrases.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  WALLET DROPDOWN (after connected)
// ══════════════════════════════════════════════════════════════
function WalletDropdown({ walletInfo, onDisconnect }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const copyAddress = () => {
    navigator.clipboard.writeText(walletInfo.address).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/8 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-200">
        <PulseDot />
        <span className="mono text-xs text-emerald-300 hidden sm:inline">{shortenAddress(walletInfo.address)}</span>
        <ChevronDown size={12} className={`text-emerald-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-white/10 overflow-hidden shadow-2xl z-50"
          style={{ background: "linear-gradient(160deg, #0d1a14, #060c09)" }}>

          {/* Wallet info */}
          <div className="p-4 border-b border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl overflow-hidden bg-white/5 border border-white/8 flex items-center justify-center">
                {(() => { const w = WALLETS.find(w => w.name === walletInfo.wallet); return w ? <w.IconComponent /> : null; })()}
              </div>
              <div>
                <p className="text-xs font-bold text-white">{walletInfo.wallet}</p>
                <p className="text-[10px] text-emerald-500">Connected · Solana</p>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-white/3 border border-white/5">
              <p className="mono text-[11px] text-slate-300 break-all leading-relaxed">{walletInfo.address}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="p-2">
            <button onClick={copyAddress}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors text-left">
              {copied ? <CheckCircle size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? "Copied!" : "Copy Address"}
            </button>
            <a href={`https://explorer.solana.com/address/${walletInfo.address}`} target="_blank" rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors">
              <ExternalLink size={14} /> View on Explorer
            </a>
            <div className="border-t border-white/5 mt-1 pt-1">
              <button onClick={() => { onDisconnect(); setOpen(false); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors text-left">
                <LogOut size={14} /> Disconnect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  MAIN APP
// ══════════════════════════════════════════════════════════════
export default function ValenceApp() {
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [walletInfo, setWalletInfo] = useState(null); // { wallet, address, icon }
  const [activeTab, setActiveTab] = useState("driver");
  const [stationOn, setStationOn] = useState(true);
  const [stakeAmount, setStakeAmount] = useState("");
  const [totalStaked, setTotalStaked] = useState(1250);
  const [selectedNode, setSelectedNode] = useState(null);
  const [boughtNode, setBoughtNode] = useState(false);
  const [notification, setNotification] = useState(null);
  const [batteryLevel] = useState(73);

  const connected = !!walletInfo;

  const notify = useCallback((msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  }, []);

  const handleConnect = (info) => setWalletInfo(info);

  const handleDisconnect = useCallback(async () => {
    try {
      const w = WALLETS.find(w => w.name === walletInfo?.wallet);
      const provider = w?.getProvider();
      if (provider?.disconnect) await provider.disconnect();
    } catch (_) {}
    setWalletInfo(null);
    notify("Wallet disconnected", "info");
  }, [walletInfo, notify]);

  const handleStake = () => {
    const amt = parseFloat(stakeAmount);
    if (!amt || amt <= 0) { notify("Enter a valid amount", "error"); return; }
    setTotalStaked(prev => prev + amt);
    setStakeAmount("");
    notify(`Staked ${amt} $VAL — Tier upgraded!`);
  };

  const handleBuy = () => { setBoughtNode(true); notify("Valence IoT Node order placed!"); };

  // Listen for wallet account changes / disconnects
  useEffect(() => {
    if (!walletInfo) return;
    const w = WALLETS.find(w => w.name === walletInfo.wallet);
    const provider = w?.getProvider();
    if (!provider) return;
    const onDisconnect = () => { setWalletInfo(null); notify("Wallet disconnected by provider", "info"); };
    const onAccountChange = (pk) => {
      if (!pk) { onDisconnect(); return; }
      setWalletInfo(prev => prev ? { ...prev, address: pk.toString() } : null);
    };
    provider.on?.("disconnect", onDisconnect);
    provider.on?.("accountChanged", onAccountChange);
    return () => {
      provider.off?.("disconnect", onDisconnect);
      provider.off?.("accountChanged", onAccountChange);
    };
  }, [walletInfo, notify]);

  return (
    <div className="min-h-screen bg-[#060c09] text-white" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        .mono { font-family: 'Space Mono', monospace; }
        .glow-green { box-shadow: 0 0 20px #10b98133, 0 0 60px #10b98111; }
        .glow-green-sm { box-shadow: 0 0 10px #10b98155; }
        .grid-bg { background-image: linear-gradient(rgba(16,185,129,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.04) 1px, transparent 1px); background-size: 40px 40px; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes scanY { 0%{top:-2px} 100%{top:100%} }
        .float { animation: float 4s ease-in-out infinite; }
        .tab-active { background: linear-gradient(135deg, #10b98120, #10b98108); border-color: #10b98140 !important; color: #10b981; }
        ::-webkit-scrollbar { width:4px } ::-webkit-scrollbar-track { background:#0a0f0c } ::-webkit-scrollbar-thumb { background:#10b98140; border-radius:2px }
      `}</style>

      {/* Toast */}
      {notification && (
        <div className={`fixed top-5 right-5 z-[60] flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium shadow-2xl
          ${notification.type === "error" ? "bg-red-950 border-red-500/30 text-red-300"
            : notification.type === "info" ? "bg-slate-900 border-slate-600/30 text-slate-300"
            : "bg-emerald-950 border-emerald-500/30 text-emerald-300"}`}>
          {notification.type === "error" ? <AlertCircle size={15} /> : <CheckCircle size={15} />}
          {notification.msg}
          <button onClick={() => setNotification(null)}><X size={13} className="opacity-50 hover:opacity-100" /></button>
        </div>
      )}

      {/* Wallet Modal */}
      {showWalletModal && (
        <WalletModal
          onClose={() => setShowWalletModal(false)}
          onConnect={handleConnect}
          notify={notify}
        />
      )}

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#060c09]/80 backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center glow-green-sm" style={{ background: "linear-gradient(135deg,#10b981,#059669)" }}>
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <span className="text-lg font-black tracking-tight">Valence</span>
          <span className="hidden sm:inline text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 ml-1 uppercase tracking-widest">DePIN</span>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
          {["Dashboard","Network","Marketplace","Staking"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-emerald-400 transition-colors">{l}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {connected ? (
            <WalletDropdown walletInfo={walletInfo} onDisconnect={handleDisconnect} />
          ) : (
            <button onClick={() => setShowWalletModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold glow-green text-white hover:scale-105 active:scale-95 transition-all duration-300"
              style={{ background: "linear-gradient(135deg,#10b981,#059669)" }}>
              <Wallet size={14} /> Connect Wallet
            </button>
          )}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-16">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background:"radial-gradient(circle,#10b981,transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-8 blur-3xl" style={{ background:"radial-gradient(circle,#34d399,transparent)" }} />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" style={{ animation:"scanY 6s linear infinite" }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/25 bg-emerald-500/5 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-8">
            <PulseDot /> Live Network · 847 Active Nodes · 12 Countries
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-none mb-6">
            <span className="block text-white">Power the</span>
            <span className="block" style={{ background:"linear-gradient(135deg,#10b981 0%,#34d399 40%,#6ee7b7 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              Valence
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed mb-10">
            Valence is a DePIN protocol turning every EV charger into a revenue-generating node.
            Drive green, earn <span className="text-emerald-400 font-bold">$VAL</span>, and power the world's first community-owned charging infrastructure.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button onClick={() => connected ? null : setShowWalletModal(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold glow-green text-white hover:scale-105 active:scale-95 transition-all duration-300"
              style={{ background:"linear-gradient(135deg,#10b981,#059669)" }}>
              {connected ? <><CheckCircle size={18} /> Dashboard Ready</> : <><Wallet size={18} /> Connect & Start Earning</>}
            </button>
            <a href="#map" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-white/10 text-slate-300 text-base font-bold hover:border-emerald-500/30 hover:text-emerald-400 transition-all duration-300">
              <Globe size={18} /> Explore Network
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[["2.4M","Total $VAL Minted"],["1,847","CO₂ Offset (tonnes)"],["9,230","Energy Shared (MWh)"],["18.4%","Avg APY Staking"]].map(([v,l]) => (
              <div key={l} className="p-4 rounded-2xl border border-white/5 bg-white/2 backdrop-blur-sm">
                <p className="text-xl font-black text-white">{v}</p>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs text-slate-500 uppercase tracking-widest">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-emerald-500 to-transparent" />
        </div>
      </section>

      {/* ── DASHBOARD ── */}
      <section id="dashboard" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-black tracking-tight">Your Dashboard</h2>
            <p className="text-slate-500 text-sm mt-1">
              {connected ? <span className="mono">{shortenAddress(walletInfo.address)} · {walletInfo.wallet}</span> : "Connect wallet to see live data"}
            </p>
          </div>
          <div className="flex items-center gap-2 p-1.5 rounded-2xl border border-white/5 bg-white/2">
            {[{id:"driver",label:"EV Driver",icon:Car},{id:"host",label:"Charging Host",icon:Home}].map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-300 ${activeTab===t.id?"tab-active":"border-transparent text-slate-400 hover:text-slate-200"}`}>
                <t.icon size={15} /> {t.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "driver" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard icon={Zap} label="Total $VAL Earned" value={connected?"41.50 $VAL":"—"} trend="+12.3%" accent="#10b981" sub="≈ $8.30 USD" />
              <StatCard icon={Leaf} label="CO₂ Saved" value={connected?"83 kg":"—"} trend="+4.1 kg" accent="#34d399" sub="Equivalent to 4 trees" />
              <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-[#0d1a14] to-[#0a0f0c] p-5 hover:border-emerald-500/20 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 rounded-xl" style={{backgroundColor:"#10b98115",border:"1px solid #10b98120"}}><Battery size={18} className="text-emerald-400"/></div>
                  <span className="text-xs font-bold text-emerald-400">{batteryLevel}%</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1 h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full rounded-full" style={{width:`${batteryLevel}%`,background:"linear-gradient(90deg,#10b981,#34d399)"}} />
                  </div>
                  <div className="w-1.5 h-2 rounded-sm bg-slate-600" />
                </div>
                <p className="text-2xl font-black text-white mb-1">{batteryLevel}%</p>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">Car Battery</p>
                <p className="text-xs text-slate-500 mt-1">Est. range: 212 km</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#0d1a14] to-[#080d0a] overflow-hidden">
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <div className="flex items-center gap-2"><Clock size={16} className="text-emerald-400" /><h3 className="font-bold text-sm">Recent Charging Sessions</h3></div>
                <span className="text-xs text-slate-500">{DRIVER_SESSIONS.length} sessions this month</span>
              </div>
              <div className={`divide-y divide-white/3 ${!connected?"opacity-40 blur-sm pointer-events-none":""}`}>
                {DRIVER_SESSIONS.map(s => (
                  <div key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-white/2 transition-colors gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:"linear-gradient(135deg,#10b98120,#10b98108)",border:"1px solid #10b98130"}}>
                        <Plug size={14} className="text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{s.location}</p>
                        <p className="text-xs text-slate-500">{s.date} · {s.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 ml-12 sm:ml-0">
                      <div className="text-right"><p className="text-xs text-slate-500 uppercase tracking-wider">Energy</p><p className="text-sm font-bold text-white">{s.kwh} kWh</p></div>
                      <div className="text-right"><p className="text-xs text-slate-500 uppercase tracking-wider">Minted</p><p className="text-sm font-bold text-emerald-400">+{s.val} $VAL</p></div>
                    </div>
                  </div>
                ))}
              </div>
              {!connected && (
                <div className="flex flex-col items-center justify-center py-8 -mt-16 relative z-10">
                  <Lock size={24} className="text-slate-500 mb-2" />
                  <p className="text-sm text-slate-400 mb-3">Connect wallet to view sessions</p>
                  <button onClick={() => setShowWalletModal(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white glow-green"
                    style={{background:"linear-gradient(135deg,#10b981,#059669)"}}>
                    <Wallet size={12}/> Connect Wallet
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "host" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-[#0d1a14] to-[#0a0f0c] p-5 hover:border-emerald-500/20 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 rounded-xl" style={{backgroundColor:stationOn?"#10b98115":"#ef444415",border:`1px solid ${stationOn?"#10b98120":"#ef444420"}`}}>
                    <Radio size={18} style={{color:stationOn?"#10b981":"#ef4444"}} />
                  </div>
                  <PulseDot color={stationOn?"#10b981":"#ef4444"} />
                </div>
                <p className="text-2xl font-black mb-1" style={{color:stationOn?"#10b981":"#ef4444"}}>{stationOn?"Active":"Offline"}</p>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-4">Station Status</p>
                <button onClick={() => { setStationOn(!stationOn); notify(`Station turned ${stationOn?"offline":"online"}.`, stationOn?"info":"success"); }}
                  className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all duration-300 border ${stationOn?"border-red-500/25 text-red-400 hover:bg-red-500/10":"border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/10"}`}>
                  {stationOn ? <><ToggleRight size={14}/> Turn Off</> : <><ToggleLeft size={14}/> Turn On</>}
                </button>
              </div>
              <StatCard icon={BarChart2} label="Total Energy Shared" value={connected?"284 kWh":"—"} trend="+22 kWh" accent="#34d399" sub="Lifetime total" />
              <StatCard icon={TrendingUp} label="Passive Income" value={connected?"142 $VAL":"—"} trend="+18.2%" accent="#10b981" sub="≈ $28.40 USD" />
            </div>

            <div className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#0d1a14] to-[#080d0a] p-5">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2"><BarChart2 size={16} className="text-emerald-400"/><h3 className="font-bold text-sm">Weekly Earnings</h3></div>
                <span className="text-xs text-emerald-400 font-semibold">+34% vs last week</span>
              </div>
              <div className="flex items-end gap-2 h-28">
                {[30,55,42,78,65,90,48].map((h,i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full rounded-t-lg hover:opacity-80 transition-all duration-700"
                      style={{height:`${h}%`,background:i===5?"linear-gradient(180deg,#10b981,#059669)":"linear-gradient(180deg,#10b98140,#10b98115)",border:"1px solid #10b98130"}} />
                    <span className="text-[10px] text-slate-600">{["M","T","W","T","F","S","S"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ── MAP ── */}
      <section id="map" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Globe size={11}/> Live Network Map
          </div>
          <h2 className="text-3xl font-black tracking-tight mb-2">Valence Node Network</h2>
          <p className="text-slate-500 text-sm">Discover charging stations near you. Updated every 30 seconds.</p>
        </div>

        <div className="rounded-3xl border border-white/5 overflow-hidden" style={{background:"#080d0a"}}>
          <div className="relative h-72 md:h-96 overflow-hidden grid-bg" style={{background:"linear-gradient(135deg,#060c09,#0a1410)"}}>
            <div className="absolute inset-0 opacity-20">
              {Array.from({length:8}).map((_,i)=><div key={i} className="absolute w-px h-full bg-emerald-500/20" style={{left:`${(i+1)*12.5}%`}}/>)}
              {Array.from({length:6}).map((_,i)=><div key={i} className="absolute h-px w-full bg-emerald-500/20" style={{top:`${(i+1)*16.6}%`}}/>)}
            </div>
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="28" y1="40" x2="55" y2="22" stroke="#10b981" strokeWidth="0.3" strokeDasharray="2,2"/>
              <line x1="55" y1="22" x2="38" y2="65" stroke="#10b981" strokeWidth="0.3" strokeDasharray="2,2"/>
              <line x1="38" y1="65" x2="68" y2="48" stroke="#10b981" strokeWidth="0.3" strokeDasharray="2,2"/>
            </svg>
            {MAP_NODES.map(node => (
              <button key={node.id} onClick={() => setSelectedNode(selectedNode?.id===node.id?null:node)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{left:`${node.lng}%`,top:`${node.lat}%`}}>
                <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{backgroundColor:node.status==="available"?"#10b981":"#f59e0b",transform:"scale(2)"}}/>
                <span className="relative flex items-center justify-center w-9 h-9 rounded-full border-2 transition-all duration-300 group-hover:scale-110"
                  style={{backgroundColor:node.status==="available"?"#10b98120":"#f59e0b20",borderColor:node.status==="available"?"#10b981":"#f59e0b",boxShadow:`0 0 15px ${node.status==="available"?"#10b98150":"#f59e0b50"}`}}>
                  <Plug size={14} style={{color:node.status==="available"?"#10b981":"#f59e0b"}}/>
                </span>
              </button>
            ))}
            <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 text-xs">
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"/>Available</div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"/>Busy</div>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-xs">
              <PulseDot/>{MAP_NODES.length} nodes online
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
            {MAP_NODES.map(node => (
              <div key={node.id} onClick={() => setSelectedNode(selectedNode?.id===node.id?null:node)}
                className={`p-4 cursor-pointer transition-all duration-300 hover:bg-white/2 ${selectedNode?.id===node.id?"bg-emerald-500/5":""}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${node.status==="available"?"bg-emerald-500/15 text-emerald-400":"bg-amber-500/15 text-amber-400"}`}>{node.status}</span>
                  <div className="flex items-center gap-0.5 text-amber-400"><Star size={10} fill="currentColor"/><span className="text-xs">{node.rating}</span></div>
                </div>
                <p className="text-xs font-bold text-white leading-snug mb-1">{node.name}</p>
                <p className="text-xs text-slate-500">{node.power} · {node.price} $VAL/kWh</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARKETPLACE + STAKING ── */}
      <section id="marketplace" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* IoT Node */}
          <div>
            <div className="flex items-center gap-2 mb-6"><Cpu size={16} className="text-emerald-400"/><h2 className="text-xl font-black tracking-tight">IoT Node Marketplace</h2></div>
            <div className="relative rounded-3xl border border-white/5 overflow-hidden bg-gradient-to-br from-[#0d1a14] to-[#060c09] p-6">
              <div className="absolute top-5 right-5 flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500 text-[10px] font-black uppercase tracking-widest text-black"><Star size={9} fill="black"/>Best Seller</div>
              <div className="float mx-auto mb-6 w-36 h-36 rounded-3xl flex items-center justify-center" style={{background:"linear-gradient(135deg,#10b98120,#10b98108)",border:"1px solid #10b98130"}}>
                <div className="relative"><Plug size={52} className="text-emerald-400"/><div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center"><Zap size={8} className="text-black"/></div></div>
              </div>
              <h3 className="text-xl font-black text-white mb-1">Valence IoT Node v2</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">Transform any outlet into a DePIN charging node. Earn $VAL passively, contribute to the green grid, and unlock community governance rights.</p>
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[["Max Power","22 kW"],["Connectivity","5G / WiFi"],["Blockchain","Solana"],["ROI (avg)","6–8 months"]].map(([l,v])=>(
                  <div key={l} className="p-3 rounded-xl border border-white/5 bg-white/2"><p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{l}</p><p className="text-sm font-bold text-white">{v}</p></div>
                ))}
              </div>
              <div className="flex items-end justify-between mb-5">
                <div><p className="text-xs text-slate-500 mb-1">Node Price</p><div className="flex items-baseline gap-2"><span className="text-3xl font-black text-white">0.15 ETH</span><span className="text-slate-400 text-sm">≈ $375</span></div></div>
                <div className="text-right"><p className="text-xs text-slate-500 mb-1">or pay in</p><span className="text-lg font-black text-emerald-400">750 $VAL</span></div>
              </div>
              <button onClick={handleBuy} disabled={boughtNode}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-black transition-all duration-300 ${boughtNode?"bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 cursor-default":"glow-green text-white hover:scale-[1.02] active:scale-[0.98]"}`}
                style={boughtNode?{}:{background:"linear-gradient(135deg,#10b981,#059669)"}}>
                {boughtNode?<><CheckCircle size={16}/>Order Placed!</>:<><ShoppingCart size={16}/>Buy Node Now</>}
              </button>
            </div>
          </div>

          {/* Staking */}
          <div id="staking">
            <div className="flex items-center gap-2 mb-6"><Layers size={16} className="text-emerald-400"/><h2 className="text-xl font-black tracking-tight">$VAL Staking</h2></div>
            <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-[#0d1a14] to-[#060c09] p-6 h-[calc(100%-52px)]">
              <div className="flex items-center justify-between p-4 rounded-2xl mb-5" style={{background:"linear-gradient(135deg,#10b98115,#10b98105)",border:"1px solid #10b98125"}}>
                <div><p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Current APY</p><p className="text-3xl font-black text-emerald-400">18.4%</p></div>
                <div className="text-right"><p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Total Locked</p><p className="text-lg font-black text-white">{totalStaked.toLocaleString()} $VAL</p></div>
              </div>
              <div className="mb-5">
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-3">Station Tiers</p>
                <div className="space-y-2">
                  {[{tier:"Bronze",min:0,max:500,color:"#cd7f32"},{tier:"Silver",min:500,max:2000,color:"#9ca3af"},{tier:"Gold",min:2000,max:5000,color:"#f59e0b"},{tier:"Platinum",min:5000,max:Infinity,color:"#10b981"}].map(t=>{
                    const active = totalStaked>=t.min&&totalStaked<t.max;
                    return (
                      <div key={t.tier} className={`flex items-center justify-between p-3 rounded-xl border transition-all ${active?"border-opacity-30":"border-white/5 opacity-50"}`}
                        style={active?{borderColor:t.color+"40",background:t.color+"08"}:{}}>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{backgroundColor:t.color}}/>
                          <span className="text-sm font-bold" style={active?{color:t.color}:{color:"#64748b"}}>{t.tier}</span>
                          {active&&<span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold" style={{color:t.color,backgroundColor:t.color+"20"}}>CURRENT</span>}
                        </div>
                        <span className="text-xs text-slate-500 mono">{t.min.toLocaleString()}+ $VAL</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-xs text-slate-400 uppercase tracking-widest">Stake More $VAL</p>
                <div className="relative flex items-center gap-2 p-1 rounded-2xl border border-white/10 bg-white/2 focus-within:border-emerald-500/30 transition-all">
                  <input type="number" placeholder="Enter amount..." value={stakeAmount} onChange={e=>setStakeAmount(e.target.value)}
                    className="flex-1 bg-transparent px-3 py-2 text-sm font-bold text-white placeholder-slate-600 outline-none"/>
                  <span className="text-xs font-bold text-emerald-400 pr-2 mono">$VAL</span>
                </div>
                <div className="flex gap-2">
                  {[100,250,500].map(amt=>(
                    <button key={amt} onClick={()=>setStakeAmount(amt.toString())}
                      className="flex-1 py-2 rounded-xl border border-white/10 text-xs font-bold text-slate-400 hover:border-emerald-500/25 hover:text-emerald-400 transition-all">+{amt}</button>
                  ))}
                </div>
                <button onClick={handleStake}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-black transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] glow-green"
                  style={{background:"linear-gradient(135deg,#10b981,#059669)"}}>
                  <Lock size={15}/> Stake $VAL Tokens
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-10 px-6 mt-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{background:"linear-gradient(135deg,#10b981,#059669)"}}>
              <Zap size={13} className="text-white" fill="white"/>
            </div>
            <span className="font-black text-sm tracking-tight">Valence Protocol</span>
          </div>
          <p className="text-xs text-slate-600 text-center">© 2026 Valence DePIN · Solana Network · <span className="text-emerald-700">$VAL</span> token · Not financial advice</p>
          <div className="flex items-center gap-1 text-xs text-slate-600"><PulseDot color="#10b981"/><span>Network Operational</span></div>
        </div>
      </footer>
    </div>
  );
}
