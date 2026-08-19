import React from 'react';
import { Item, RarityType } from '../types';
import { useShop } from '../context/ShopContext';
import { ShoppingCart, Zap, Trash2, Edit, Sparkles, Check } from 'lucide-react';

interface ItemCardProps {
  item: Item;
  onEdit?: (item: Item) => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, onEdit }) => {
  const { addToCart, user, deleteItem, setOpenCheckoutModal } = useShop();
  const [addedAnimation, setAddedAnimation] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const getRarityConfig = (rarity: RarityType) => {
    switch (rarity) {
      case 'Secret':
        return {
          badge: 'bg-gradient-to-r from-purple-600 via-pink-500 to-amber-400 text-white',
          border: 'border-purple-500/60 hover:border-pink-400 shadow-purple-900/30',
          text: 'text-pink-400',
          glow: 'hover:shadow-[0_0_25px_rgba(236,72,153,0.35)]'
        };
      case 'Godly':
        return {
          badge: 'bg-gradient-to-r from-yellow-500 to-amber-600 text-black',
          border: 'border-yellow-500/60 hover:border-yellow-300 shadow-yellow-900/30',
          text: 'text-yellow-400',
          glow: 'hover:shadow-[0_0_25px_rgba(234,179,8,0.35)]'
        };
      case 'Mythic':
        return {
          badge: 'bg-gradient-to-r from-red-600 to-rose-600 text-white',
          border: 'border-red-500/60 hover:border-red-400 shadow-red-900/30',
          text: 'text-red-400',
          glow: 'hover:shadow-[0_0_25px_rgba(239,68,68,0.35)]'
        };
      case 'Legendary':
        return {
          badge: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white',
          border: 'border-amber-500/50 hover:border-amber-400 shadow-amber-900/30',
          text: 'text-amber-400',
          glow: 'hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]'
        };
      default:
        return {
          badge: 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white',
          border: 'border-cyan-500/50 hover:border-cyan-400 shadow-cyan-900/30',
          text: 'text-cyan-400',
          glow: 'hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]'
        };
    }
  };

  const rarityStyle = getRarityConfig(item.rarity);

  const handleAddToCart = () => {
    addToCart(item);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  const handleDirectBuy = () => {
    addToCart(item);
    setOpenCheckoutModal(true);
  };

  const handleDelete = async () => {
    if (window.confirm(`"${item.title}" ilanını silmek istediğinize emin misiniz? Bu işlem tüm kullanıcılarda anında silinecektir.`)) {
      setIsDeleting(true);
      await deleteItem(item.id);
      setIsDeleting(false);
    }
  };

  return (
    <div
      id={`item-card-${item.id}`}
      className={`group relative flex flex-col bg-[#0b1021]/90 rounded-2xl border ${rarityStyle.border} ${rarityStyle.glow} transition-all duration-300 hover:-translate-y-1 shadow-lg overflow-hidden`}
    >
      {/* Top Banner Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md ${rarityStyle.badge}`}>
          {item.rarity}
        </span>
        {item.badgeText && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-cyan-500/90 text-black shadow-md">
            {item.badgeText}
          </span>
        )}
      </div>

      {/* Stock badge */}
      <div className="absolute top-3 right-3 z-10">
        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${item.stock > 0 ? 'bg-slate-900/80 text-emerald-400 border border-emerald-500/30' : 'bg-red-950/80 text-red-400 border border-red-500/30'}`}>
          {item.stock > 0 ? `Stok: ${item.stock}` : 'Tükendi'}
        </span>
      </div>

      {/* Item Image */}
      <div className="relative w-full h-48 sm:h-52 bg-slate-950/80 overflow-hidden flex items-center justify-center p-2">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-full object-contain rounded-xl group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            // fallback if custom URL fails
            (e.target as HTMLImageElement).src = '/src/assets/images/sneaker_shark_1787148091432.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1021] via-transparent to-transparent opacity-80"></div>
      </div>

      {/* Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        
        <div>
          <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1">
            {item.title}
          </h3>

          {/* Stats Bar */}
          {item.stats && (
            <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
              <span className="truncate">{item.stats}</span>
            </div>
          )}

          <p className="mt-2 text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Pricing & Purchase Area */}
        <div className="pt-3 border-t border-slate-800/80">
          
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-black text-yellow-400 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">
                  {item.priceRobux}
                </span>
                <span className="text-xs font-bold text-amber-300">R$ Robux</span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">
                veya {item.priceTL} ₺
              </span>
            </div>

            <span className="text-[10px] text-slate-500 font-mono">
              #{item.id.replace('item_', '')}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              id={`btn-add-cart-${item.id}`}
              onClick={handleAddToCart}
              disabled={item.stock <= 0}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs transition-all ${
                addedAnimation
                  ? 'bg-emerald-500 text-white scale-95'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 active:scale-95'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Eklendi!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Sepete At</span>
                </>
              )}
            </button>

            <button
              id={`btn-buy-now-${item.id}`}
              onClick={handleDirectBuy}
              disabled={item.stock <= 0}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-black shadow-md shadow-yellow-500/20 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-black" />
              <span>Hemen Al</span>
            </button>
          </div>

          {/* Admin Management Controls */}
          {user?.isAdmin && (
            <div className="mt-3 pt-2.5 border-t border-rose-500/30 flex items-center justify-between">
              <span className="text-[10px] font-bold text-rose-400">YÖNETİCİ KONTROLÜ:</span>
              <div className="flex items-center gap-1.5">
                {onEdit && (
                  <button
                    id={`btn-edit-item-${item.id}`}
                    onClick={() => onEdit(item)}
                    className="p-1.5 text-amber-400 hover:bg-amber-950/40 rounded-lg border border-amber-500/30 transition-colors"
                    title="İlanı Düzenle"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  id={`btn-delete-item-${item.id}`}
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="p-1.5 text-rose-400 hover:bg-rose-950/40 rounded-lg border border-rose-500/30 transition-colors"
                  title="İlanı Herkesten Sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
