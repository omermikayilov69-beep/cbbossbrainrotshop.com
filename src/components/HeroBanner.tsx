import React from 'react';
import { useShop } from '../context/ShopContext';
import { Search, Sparkles, ShieldCheck, Zap, MessageCircle, ExternalLink, Gamepad2 } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useShop();

  const categories = [
    { id: 'all', label: 'Tüm İlanlar', icon: '🔥' },
    { id: 'brainrots', label: 'Brainrotlar', icon: '🧠' },
    { id: 'secret', label: 'Secret & Gizli', icon: '✨' },
    { id: 'pets', label: 'Petler & Koruyucu', icon: '🦈' },
    { id: 'gamepass', label: 'VIP Gamepass', icon: '👑' },
    { id: 'cash', label: 'Cash Paketleri', icon: '💰' },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0e162c] via-[#090e1d] to-[#060913] border border-cyan-500/30 p-6 sm:p-8 lg:p-10 shadow-2xl shadow-cyan-950/40 mb-10">
      
      {/* Background Glow Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Col: Hero Information */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-extrabold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>Roblox Steal a Brainrot Resmi Satış Platformu</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            EN GÜÇLÜ <span className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(234,179,8,0.5)]">BRAINROTLAR</span> VE EŞYALAR
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
            CBBOSS güvencesiyle en nadir <strong className="text-cyan-300">Secret</strong>, <strong className="text-amber-300">Godly</strong> ve <strong className="text-yellow-400">Mythic</strong> Brainrotları hemen satın alın! Game Pass ile güvenli ödeyin, <strong className="text-purple-300">Canlı Sohbet</strong> üzerinden oyun içi anında teslim alın.
          </p>

          {/* Quick Steps Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-slate-900/80 border border-cyan-500/20 rounded-xl p-3 flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-black text-xs shrink-0 border border-cyan-500/40">
                1
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-100">İlanı Seç & Sepete At</h4>
                <p className="text-[11px] text-slate-400">İstediğin Brainrotu seç</p>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-amber-500/20 rounded-xl p-3 flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-xs shrink-0 border border-amber-500/40">
                2
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-100">Game Pass Satın Al</h4>
                <p className="text-[11px] text-slate-400">Roblox resmi mağazasından</p>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-purple-500/20 rounded-xl p-3 flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-black text-xs shrink-0 border border-purple-500/40">
                3
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-100">Canlı Sohbette Al</h4>
                <p className="text-[11px] text-slate-400">Adminle konuşup teslim al</p>
              </div>
            </div>
          </div>

          {/* Search & Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Brainrot veya item ara..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/90 border border-slate-700/80 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <a
              id="hero-roblox-store-btn"
              href="https://www.roblox.com/tr/games/77956189816312/Youtube-CBBOSS#!/store"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-sm shadow-lg shadow-rose-950/50 transition-all hover:scale-[1.02] active:scale-95 whitespace-nowrap"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Roblox Game Pass Mağazası</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/80" />
            </a>
          </div>

        </div>

        {/* Right Col: Visual Banner Art */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md rounded-2xl overflow-hidden border-2 border-yellow-500/40 shadow-2xl shadow-yellow-500/20 bg-slate-950 group">
            <img
              src="/src/assets/images/cbboss_banner_1787148075961.jpg"
              alt="CBBOSS SHOP Steal a Brainrot"
              className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-yellow-500 text-black text-xs font-black uppercase tracking-wider">
                  👑 CBBOSS YOUTUBE
                </span>
                <span className="text-xs font-bold text-cyan-300 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  %100 Doğrulanmış Teslimat
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Category Filter Chips */}
      <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map(cat => (
          <button
            key={cat.id}
            id={`filter-cat-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30 scale-105'
                : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

    </div>
  );
};
