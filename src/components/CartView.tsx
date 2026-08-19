import React from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Gamepad2, Sparkles } from 'lucide-react';

export const CartView: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, clearCart, totalRobux, totalTL, setOpenCheckoutModal, setActiveTab, items, addToCart } = useShop();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center space-y-8">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-slate-900/90 border border-slate-800 flex items-center justify-center text-slate-500 shadow-xl">
          <ShoppingBag className="w-12 h-12 text-slate-600" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white">Sepetiniz Boş</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Roblox Steal a Brainrot mağazamızdan en güçlü ve gizli Brainrotları seçip hemen sepetinize ekleyin!
          </p>
        </div>

        <button
          onClick={() => setActiveTab('shop')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-cyan-950/50 hover:scale-105 active:scale-95 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>Mağazayı Keşfet & Brainrot Seç</span>
        </button>

        {/* Suggested Quick Add Items */}
        {items.length > 0 && (
          <div className="pt-8 border-t border-slate-800/80 text-left">
            <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span>Önerilen Popüler Brainrotlar:</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {items.slice(0, 3).map(it => (
                <div key={it.id} className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
                  <img src={it.imageUrl} alt={it.title} className="w-12 h-12 rounded-lg object-contain bg-slate-950" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{it.title}</h4>
                    <p className="text-[11px] text-yellow-400 font-bold">{it.priceRobux} Robux</p>
                  </div>
                  <button
                    onClick={() => addToCart(it)}
                    className="px-2.5 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500 hover:text-black text-xs font-bold transition-colors"
                  >
                    + Ekle
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-6 px-4">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
            <span>SEPETİM</span>
            <span className="text-sm px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
              {cart.reduce((sum, i) => sum + i.quantity, 0)} Ürün
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Seçtiğiniz Steal a Brainrot eşyaları
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-slate-400 hover:text-rose-400 flex items-center gap-1 p-2 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Sepeti Temizle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map(({ item, quantity }) => (
            <div
              key={item.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-slate-950 p-1 shrink-0 border border-slate-800 flex items-center justify-center">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400">
                      {item.rarity}
                    </span>
                    {item.badgeText && (
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-400">
                        {item.badgeText}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white mt-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1.5 text-xs">
                    <span className="text-yellow-400 font-bold font-mono text-sm">
                      {item.priceRobux} Robux
                    </span>
                    <span className="text-slate-400">({item.priceTL} ₺)</span>
                  </div>
                </div>
              </div>

              {/* Quantity Controls & Delete */}
              <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-1">
                  <button
                    onClick={() => updateCartQuantity(item.id, quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => updateCartQuantity(item.id, quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right min-w-[90px]">
                  <span className="text-sm font-black text-yellow-400 block font-mono">
                    {item.priceRobux * quantity} R$
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    {item.priceTL * quantity} ₺
                  </span>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 rounded-lg transition-colors"
                  title="Ürünü Kaldır"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Checkout Summary Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-gradient-to-b from-[#0f1730] to-[#0a0f20] border-2 border-yellow-500/40 rounded-3xl p-6 shadow-2xl shadow-yellow-500/10 space-y-6">
            
            <h2 className="text-lg font-black text-white flex items-center justify-between">
              <span>SİPARİŞ ÖZETİ</span>
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </h2>

            <div className="space-y-3 text-xs border-y border-slate-800 py-4">
              <div className="flex items-center justify-between text-slate-300">
                <span>Ara Toplam (Robux)</span>
                <span className="font-bold text-white font-mono text-sm">{totalRobux} Robux</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Ara Toplam (TL)</span>
                <span className="font-bold text-white font-mono">{totalTL} ₺</span>
              </div>
              <div className="flex items-center justify-between text-emerald-400 font-semibold">
                <span>Teslimat Ücreti</span>
                <span>ÜCRETSİZ (Canlı Chat)</span>
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-slate-400 block font-semibold">TOPLAM TUTAR</span>
                <span className="text-2xl font-black text-yellow-400 font-mono drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">
                  {totalRobux} Robux
                </span>
              </div>
              <span className="text-sm font-bold text-slate-300">
                ({totalTL} ₺)
              </span>
            </div>

            {/* Satın Al Button */}
            <button
              id="btn-cart-checkout"
              onClick={() => setOpenCheckoutModal(true)}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 hover:from-yellow-400 hover:to-amber-300 text-black font-black text-base shadow-xl shadow-yellow-500/30 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
            >
              <span>Satın Al</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="bg-slate-900/90 border border-cyan-500/20 rounded-xl p-3 text-[11px] text-slate-300 space-y-1.5">
              <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>Nasıl Teslim Alırım?</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Satın Al butonuna bastıktan sonra Game Pass alım talimatı açılacaktır. Alımı onayladığınız an Canlı Sohbet üzerinden Roblox trade teslimatı başlatılır.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
