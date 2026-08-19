import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ExternalLink, AlertTriangle, CheckCircle, Shield, Gamepad2, ArrowRight, UserCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { cart, totalRobux, totalTL, user, createOrder, confirmOrderPayment } = useShop();
  const [robloxUsername, setRobloxUsername] = useState(user?.robloxUsername || '');
  const [notes, setNotes] = useState('');
  const [hasClickedStore, setHasClickedStore] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleRobloxStoreRedirect = () => {
    setHasClickedStore(true);
    window.open('https://www.roblox.com/tr/games/77956189816312/Youtube-CBBOSS#!/store', '_blank');
  };

  const handleConfirmPurchase = async () => {
    if (!robloxUsername.trim()) {
      setErrorMessage('Lütfen Brainrot teslimatı için Roblox kullanıcı adınızı girin!');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      // 1. Create order
      const res = await createOrder(robloxUsername.trim(), notes);
      if (!res.success || !res.order) {
        setErrorMessage(res.error || 'Sipariş oluşturulamadı.');
        setIsSubmitting(false);
        return;
      }

      // 2. Mark as Game Pass Bought
      await confirmOrderPayment(res.order.id, robloxUsername.trim());

      // 3. Trigger Congrats Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.error(e);
      }

      onSuccess(res.order.id);
    } catch (err: any) {
      setErrorMessage(err.message || 'Beklenmeyen bir hata oluştu.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#0e162c] via-[#090d1c] to-[#060813] border-2 border-yellow-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-yellow-500/20 text-white animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
        >
          ✕
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-yellow-400 shadow-lg shadow-yellow-500/30">
            <AlertTriangle className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            SATIN ALIM TALİMATI
          </h2>
          <p className="text-xs text-yellow-300 font-semibold uppercase tracking-wider">
            Lütfen aşağıdaki adımları sırasıyla uygulayın
          </p>
        </div>

        {/* Selected Items Summary */}
        <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
            <span>SEPET ÖZETİ ({cart.length} Ürün)</span>
            <span className="text-yellow-400 font-black text-sm">{totalRobux} Robux ({totalTL} ₺)</span>
          </div>
          <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1">
            {cart.map(item => (
              <div key={item.item.id} className="flex items-center justify-between text-xs text-slate-200 bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                <span className="font-semibold truncate max-w-[240px]">{item.quantity}x {item.item.title}</span>
                <span className="font-mono text-yellow-400 font-bold">{item.item.priceRobux * item.quantity} R$</span>
              </div>
            ))}
          </div>
        </div>

        {/* The Exact Mandatory Steps Requested by User */}
        <div className="space-y-4 mb-6">
          
          {/* Step 1 */}
          <div className="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-4 flex items-start gap-4">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-black font-black text-base flex items-center justify-center shrink-0 shadow-md">
              1
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-black text-amber-300">
                Satın Al'a Tıklayın ve Game Pass Sayfasına Gidin
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Aşağıdaki butona tıklayarak Roblox CBBOSS resmi oyun mağazasını yeni sekmede açın.
              </p>
              <button
                id="btn-goto-roblox-store"
                onClick={handleRobloxStoreRedirect}
                className="mt-3 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs shadow-lg shadow-red-950/50 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Roblox Mağazasına Git & Game Pass Al</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-4 flex items-start gap-4">
            <div className="w-8 h-8 rounded-xl bg-cyan-500 text-black font-black text-base flex items-center justify-center shrink-0 shadow-md">
              2
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-black text-cyan-300">
                Ürününüzün Olduğu Fiyata Sahip Olan Game Pass'i Alın
              </h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Açılan Roblox mağazasında, sepet tutarınız olan <strong className="text-yellow-400 font-bold">{totalRobux} Robux</strong> değerindeki Game Pass'i satın alın.
              </p>
            </div>
          </div>

          {/* User Roblox Nickname Input */}
          <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 space-y-2">
            <label className="block text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-cyan-400" />
              <span>Roblox Kullanıcı Adınız (Teslimat için Zorunlu):</span>
            </label>
            <input
              id="input-roblox-username"
              type="text"
              value={robloxUsername}
              onChange={(e) => setRobloxUsername(e.target.value)}
              placeholder="Örn: ProPlayer_123"
              className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-mono"
            />
            <p className="text-[11px] text-slate-400">
              Admin oyunda sizi bulup Brainrot'ınızı trade ile teslim etmek için bu kullanıcı adını kullanacak.
            </p>
          </div>

        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-950/80 border border-red-500/50 rounded-xl text-red-300 text-xs font-medium text-center">
            {errorMessage}
          </div>
        )}

        {/* Confirm Purchase Action */}
        <div className="space-y-3">
          <button
            id="btn-confirm-gamepass-purchased"
            onClick={handleConfirmPurchase}
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-400 hover:to-green-400 text-black font-black text-base shadow-xl shadow-emerald-950/50 hover:scale-[1.01] active:scale-95 transition-all"
          >
            <CheckCircle className="w-5 h-5 text-black" />
            <span>{isSubmitting ? 'Doğrulanıyor...' : "Game Pass'i Aldım, İşlemi Onayla!"}</span>
            <ArrowRight className="w-5 h-5 text-black" />
          </button>

          <p className="text-center text-[11px] text-slate-400">
            Onayladıktan sonra doğrudan <strong className="text-purple-300">Canlı Sohbete</strong> yönlendirileceksiniz ve Admin Ömer ile iletişime geçeceksiniz.
          </p>
        </div>

      </div>
    </div>
  );
};
