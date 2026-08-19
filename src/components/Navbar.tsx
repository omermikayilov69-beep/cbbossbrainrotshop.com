import React from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingCart, MessageSquare, Shield, Crown, LogIn, LogOut, User as UserIcon, Zap, Sparkles, ExternalLink } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    cartCount,
    user,
    logout,
    setOpenAuthModal,
    sseConnected,
    chatRooms
  } = useShop();

  // Calculate unread or active chats
  const activeChatCount = chatRooms.filter(r => r.orderStatus !== 'delivered' && r.orderStatus !== 'cancelled').length;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070b16]/95 backdrop-blur-md border-b border-cyan-500/20 shadow-lg shadow-cyan-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div
            id="brand-logo"
            onClick={() => setActiveTab('shop')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 p-0.5 shadow-lg shadow-yellow-500/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#090d1a] rounded-[10px] flex items-center justify-center overflow-hidden">
                <Crown className="w-7 h-7 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full flex items-center justify-center animate-pulse">
                <Zap className="w-2.5 h-2.5 text-black" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-black tracking-wider bg-gradient-to-r from-yellow-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(234,179,8,0.4)]">
                  CBBOSS
                </span>
                <span className="text-xl sm:text-2xl font-extrabold text-cyan-400 tracking-tight">
                  SHOP
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Steal a Brainrot Resmi Pazarı</span>
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-2">
            <button
              id="nav-tab-shop"
              onClick={() => setActiveTab('shop')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'shop'
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Mağaza & İlanlar</span>
            </button>

            <button
              id="nav-tab-cart"
              onClick={() => setActiveTab('cart')}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'cart'
                  ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/40 shadow-sm shadow-yellow-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <ShoppingCart className="w-4 h-4 text-yellow-400" />
              <span>Sepetim</span>
              {cartCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold bg-gradient-to-r from-amber-500 to-yellow-400 text-black rounded-full shadow-md animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              id="nav-tab-chat"
              onClick={() => setActiveTab('chat')}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'chat'
                  ? 'bg-purple-500/15 text-purple-400 border border-purple-500/40 shadow-sm shadow-purple-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-purple-400" />
              <span>Canlı Sohbet & Teslimat</span>
              {activeChatCount > 0 && (
                <span className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-ping"></span>
              )}
            </button>

            <button
              id="nav-tab-admin"
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'admin'
                  ? 'bg-rose-500/15 text-rose-400 border border-rose-500/40 shadow-sm shadow-rose-500/20'
                  : user?.isAdmin
                  ? 'text-rose-400 hover:bg-rose-950/40 border border-rose-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Shield className="w-4 h-4 text-rose-400" />
              <span>Yönetici Paneli</span>
              {user?.isAdmin && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/30 text-rose-300 font-bold border border-rose-500/50">
                  ADMİN
                </span>
              )}
            </button>

            {/* Official Roblox Gamepass Link */}
            <a
              id="nav-roblox-store-link"
              href="https://www.roblox.com/tr/games/77956189816312/Youtube-CBBOSS#!/store"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-colors"
            >
              <span>Roblox Store</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            </a>
          </nav>

          {/* Right Action: Auth / Status */}
          <div className="flex items-center gap-3">
            {/* Live SSE Status Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400 font-medium">
              <span className={`w-2 h-2 rounded-full ${sseConnected ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-amber-400'}`}></span>
              <span>{sseConnected ? 'Canlı Senkronize' : 'Bağlanıyor...'}</span>
            </div>

            {user ? (
              <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 rounded-xl p-1.5 pr-3">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-lg bg-slate-800 border border-cyan-500/30 object-cover"
                />
                <div className="text-left hidden sm:block">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-200 truncate max-w-[120px]">
                      {user.name}
                    </span>
                    {user.isAdmin && (
                      <span className="text-[10px] px-1 py-0.2 rounded bg-rose-500 text-white font-bold">
                        ADMIN
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-cyan-400 font-mono">
                    {user.robloxUsername ? `@${user.robloxUsername}` : user.email.split('@')[0]}
                  </span>
                </div>
                <button
                  id="btn-logout"
                  onClick={logout}
                  title="Çıkış Yap"
                  className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                id="btn-open-auth"
                onClick={() => setOpenAuthModal(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-md shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <LogIn className="w-4 h-4" />
                <span>Giriş Yap</span>
              </button>
            )}
          </div>

        </div>

        {/* Mobile Navigation bar */}
        <div className="md:hidden flex items-center justify-around py-2.5 border-t border-slate-800/80">
          <button
            onClick={() => setActiveTab('shop')}
            className={`flex flex-col items-center gap-1 text-[11px] font-semibold ${
              activeTab === 'shop' ? 'text-cyan-400' : 'text-slate-400'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Mağaza</span>
          </button>
          <button
            onClick={() => setActiveTab('cart')}
            className={`relative flex flex-col items-center gap-1 text-[11px] font-semibold ${
              activeTab === 'cart' ? 'text-yellow-400' : 'text-slate-400'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Sepet ({cartCount})</span>
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center gap-1 text-[11px] font-semibold ${
              activeTab === 'chat' ? 'text-purple-400' : 'text-slate-400'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Canlı Sohbet</span>
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center gap-1 text-[11px] font-semibold ${
              activeTab === 'admin' ? 'text-rose-400' : 'text-slate-400'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Admin</span>
          </button>
        </div>

      </div>
    </header>
  );
};
