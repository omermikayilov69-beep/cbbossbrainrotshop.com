import React, { useState } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { ItemCard } from './components/ItemCard';
import { CartView } from './components/CartView';
import { LiveChat } from './components/LiveChat';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';
import { CongratsModal } from './components/CongratsModal';
import { Item } from './types';
import { Sparkles, ShieldCheck, Crown, Gamepad2, Heart, ExternalLink } from 'lucide-react';

const ShopContent: React.FC = () => {
  const {
    items,
    isLoadingItems,
    activeTab,
    setActiveTab,
    searchQuery,
    selectedCategory,
    openCheckoutModal,
    setOpenCheckoutModal,
    setActiveChatOrderId
  } = useShop();

  const [congratsOrderId, setCongratsOrderId] = useState<string | null>(null);
  const [isCongratsOpen, setIsCongratsOpen] = useState(false);

  // Filter items by category & search query
  const filteredItems = items.filter(item => {
    const matchesSearch = searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.stats.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.rarity.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleCheckoutSuccess = (orderId: string) => {
    setOpenCheckoutModal(false);
    setCongratsOrderId(orderId);
    setIsCongratsOpen(true);
  };

  const handleGoToChatFromCongrats = (orderId: string) => {
    setIsCongratsOpen(false);
    setActiveChatOrderId(orderId);
    setActiveTab('chat');
  };

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* SHOP TAB */}
        {activeTab === 'shop' && (
          <div>
            <HeroBanner />

            {/* Listings Section Header */}
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                  <Crown className="w-5 h-5 text-yellow-400" />
                  <span>GÜNCEL BRAINROT İLANLARI</span>
                </h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30">
                  {filteredItems.length} İlan
                </span>
              </div>
            </div>

            {/* Items Grid */}
            {isLoadingItems ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 py-8">
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <div key={n} className="h-96 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse"></div>
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="py-16 text-center bg-slate-900/40 rounded-3xl border border-slate-800">
                <Sparkles className="w-12 h-12 mx-auto text-slate-600 mb-3" />
                <h3 className="text-lg font-bold text-slate-300">Aradığınız kriterde ilan bulunamadı</h3>
                <p className="text-xs text-slate-500 mt-1">Farklı bir arama kelimesi deneyin veya tüm ilanları görüntüleyin.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(item => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onEdit={() => setActiveTab('admin')}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* CART TAB */}
        {activeTab === 'cart' && <CartView />}

        {/* LIVE CHAT TAB */}
        {activeTab === 'chat' && <LiveChat />}

        {/* ADMIN PANEL TAB */}
        {activeTab === 'admin' && <AdminPanel />}

      </main>

      {/* Modals */}
      <AuthModal />
      <CheckoutModal
        isOpen={openCheckoutModal}
        onClose={() => setOpenCheckoutModal(false)}
        onSuccess={handleCheckoutSuccess}
      />
      <CongratsModal
        isOpen={isCongratsOpen}
        orderId={congratsOrderId}
        onClose={() => setIsCongratsOpen(false)}
        onGoToChat={handleGoToChatFromCongrats}
      />

      {/* Footer */}
      <footer className="mt-16 bg-[#04060d] border-t border-slate-800/80 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-yellow-500 text-black flex items-center justify-center font-black text-xs">
              CB
            </div>
            <span className="font-bold text-slate-200">CBBOSS SHOP</span>
            <span>• Roblox Steal a Brainrot Pazarı</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Game Pass Güvenli Ödeme
            </span>
            <a
              href="https://www.roblox.com/tr/games/77956189816312/Youtube-CBBOSS#!/store"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline flex items-center gap-1"
            >
              <span>Resmi Roblox Sayfası</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <p className="text-[11px] text-slate-500">
            © 2026 CBBOSS SHOP. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <ShopContent />
    </ShopProvider>
  );
}
