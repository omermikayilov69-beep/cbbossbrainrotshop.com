import React, { useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles, MessageSquare, CheckCircle, Gift, Crown, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CongratsModalProps {
  isOpen: boolean;
  orderId: string | null;
  onClose: () => void;
  onGoToChat: (orderId: string) => void;
}

export const CongratsModal: React.FC<CongratsModalProps> = ({ isOpen, orderId, onClose, onGoToChat }) => {
  const { latestCreatedOrder } = useShop();

  useEffect(() => {
    if (isOpen) {
      // Fire confetti burst
      try {
        const end = Date.now() + 1.5 * 1000;
        const colors = ['#f59e0b', '#06b6d4', '#ec4899', '#10b981'];

        (function frame() {
          confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
          });
          confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        })();
      } catch (e) {
        console.error(e);
      }
    }
  }, [isOpen]);

  if (!isOpen || !orderId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-[#111936] via-[#0a1024] to-[#050814] border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-emerald-950/40 text-center text-white animate-in zoom-in-95 duration-300">
        
        {/* Crown & Success Animation */}
        <div className="relative mx-auto w-20 h-20 mb-5">
          <div className="absolute inset-0 bg-emerald-500/20 rounded-3xl blur-xl animate-pulse"></div>
          <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-emerald-400 via-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/40">
            <CheckCircle className="w-12 h-12 text-black" />
          </div>
          <div className="absolute -top-3 -right-2 bg-yellow-400 text-black p-1.5 rounded-full shadow-md animate-bounce">
            <Crown className="w-4 h-4 text-black" />
          </div>
        </div>

        {/* Title & Celebration */}
        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CONGRATS! İŞLEM BAŞARILI</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            TEBRİKLER! 🎉
          </h2>
          <p className="text-sm text-slate-300 font-medium max-w-md mx-auto">
            Game Pass satın alımınız sisteme kaydedildi! Şimdi canlı sohbete geçerek Roblox'ta Brainrot'ınızı teslim alabilirsiniz.
          </p>
        </div>

        {/* Order Info Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 mb-6 text-left space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-semibold">Sipariş Kodu:</span>
            <span className="font-mono text-cyan-400 font-bold">
              {latestCreatedOrder?.orderNumber || '#CB-SUCCESS'}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-semibold">Roblox Kullanıcı Adı:</span>
            <span className="font-mono text-yellow-400 font-bold">
              {latestCreatedOrder?.robloxUsername || 'Belirtildi'}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-semibold">Teslimat Durumu:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Admin Canlı Sohbette Bekliyor
            </span>
          </div>
        </div>

        {/* Action Button: Canlı Sohbete Git */}
        <div className="space-y-3">
          <button
            id="btn-congrats-go-to-chat"
            onClick={() => onGoToChat(orderId)}
            className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-700 hover:from-purple-500 hover:to-fuchsia-500 text-white font-black text-base shadow-xl shadow-purple-950/60 hover:scale-[1.02] active:scale-95 transition-all"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Canlı Sohbete Git & Brainrotunu Al</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
          >
            Alışverişe Devam Et
          </button>
        </div>

      </div>
    </div>
  );
};
