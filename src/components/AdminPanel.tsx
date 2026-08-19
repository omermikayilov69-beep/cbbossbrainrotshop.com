import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Item, RarityType, CategoryType } from '../types';
import { Shield, Plus, Edit, Trash2, CheckCircle, AlertTriangle, Sparkles, MessageSquare, Package, DollarSign, Image, Lock, RefreshCw } from 'lucide-react';

export const AdminPanel: React.FC<{ onOpenEditItem?: (item: Item) => void }> = () => {
  const {
    user,
    adminToken,
    items,
    orders,
    addItem,
    editItem,
    deleteItem,
    updateOrderStatus,
    setActiveTab,
    setActiveChatOrderId,
    setOpenAuthModal
  } = useShop();

  const [activeAdminTab, setActiveAdminTab] = useState<'items' | 'orders' | 'add'>('items');
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('brainrots');
  const [priceRobux, setPriceRobux] = useState('500');
  const [priceTL, setPriceTL] = useState('150');
  const [rarity, setRarity] = useState<RarityType>('Mythic');
  const [stats, setStats] = useState('⚡ +300% Hız | 🧠 15M Çalma Gücü');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('/src/assets/images/sneaker_shark_1787148091432.jpg');
  const [stock, setStock] = useState('10');
  const [badgeText, setBadgeText] = useState('🔥 YENİ');
  const [isFeatured, setIsFeatured] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Preset Brainrot Images for easy one-click selection
  const presetImages = [
    { label: 'Sneaker Shark 🦈', url: '/src/assets/images/sneaker_shark_1787148091432.jpg' },
    { label: 'UFO Inek 🛸', url: '/src/assets/images/ufo_cow_1787148104455.jpg' },
    { label: 'Cimen Fil 🐘', url: '/src/assets/images/grass_elephant_1787148119085.jpg' },
    { label: 'CBBOSS Banner 👑', url: '/src/assets/images/cbboss_banner_1787148075961.jpg' }
  ];

  // If not admin, show secure access denied & login trigger
  if (!user?.isAdmin || !adminToken) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center">
        <div className="bg-gradient-to-b from-[#160c1d] to-[#0d0714] border-2 border-rose-500/50 rounded-3xl p-8 shadow-2xl shadow-rose-950/40 text-white space-y-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/20 border border-rose-500/50 flex items-center justify-center text-rose-400">
            <Lock className="w-8 h-8 text-rose-400" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white">YÖNETİCİ KİLİDİ</h2>
            <p className="text-xs text-rose-300 font-semibold">
              Bu panel yalnızca yönetici (<code className="bg-slate-900 px-2 py-0.5 rounded text-rose-200">omermikayilov69@gmail.com</code>) erişimine açıktır.
            </p>
            <p className="text-xs text-slate-400">
              İlan eklemek, silmek ve sipariş teslimatlarını yönetmek için yönetici şifrenizle giriş yapınız.
            </p>
          </div>
          <button
            onClick={() => setOpenAuthModal(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-black text-xs shadow-lg shadow-rose-950/50 hover:scale-105 active:scale-95 transition-all"
          >
            👑 Yönetici Şifresi ile Giriş Yap
          </button>
        </div>
      </div>
    );
  }

  // Populate form for edit
  const handleStartEdit = (item: Item) => {
    setEditingItem(item);
    setTitle(item.title);
    setCategory(item.category);
    setPriceRobux(String(item.priceRobux));
    setPriceTL(String(item.priceTL));
    setRarity(item.rarity);
    setStats(item.stats || '');
    setDescription(item.description || '');
    setImageUrl(item.imageUrl || '');
    setStock(String(item.stock));
    setBadgeText(item.badgeText || '');
    setIsFeatured(Boolean(item.isFeatured));
    setActiveAdminTab('add');
    setStatusMessage(null);
  };

  const handleResetForm = () => {
    setEditingItem(null);
    setTitle('');
    setCategory('brainrots');
    setPriceRobux('500');
    setPriceTL('150');
    setRarity('Mythic');
    setStats('⚡ +300% Hız | 🧠 15M Çalma Gücü');
    setDescription('');
    setImageUrl('/src/assets/images/sneaker_shark_1787148091432.jpg');
    setStock('10');
    setBadgeText('🔥 YENİ');
    setIsFeatured(false);
    setStatusMessage(null);
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setStatusMessage({ type: 'error', text: 'Lütfen bir ilan başlığı girin.' });
      return;
    }

    setIsSaving(true);
    setStatusMessage(null);

    const itemPayload = {
      title: title.trim(),
      category,
      priceRobux: Number(priceRobux) || 0,
      priceTL: Number(priceTL) || 0,
      rarity,
      stats: stats.trim(),
      description: description.trim(),
      imageUrl,
      stock: Number(stock) || 1,
      badgeText: badgeText.trim(),
      isFeatured
    };

    let res;
    if (editingItem) {
      res = await editItem(editingItem.id, itemPayload);
    } else {
      res = await addItem(itemPayload);
    }

    setIsSaving(false);

    if (res.success) {
      setStatusMessage({
        type: 'success',
        text: editingItem ? '✅ İlan başarıyla güncellendi ve tüm kullanıcılarda senkronize edildi!' : '🎉 Yeni ilan eklendi ve tüm kullanıcılara canlı olarak yayınlandı!'
      });
      handleResetForm();
      setActiveAdminTab('items');
    } else {
      setStatusMessage({ type: 'error', text: res.error || 'İşlem başarısız oldu.' });
    }
  };

  const handleDeleteItem = async (id: string, itemTitle: string) => {
    if (window.confirm(`"${itemTitle}" ilanını silmek istediğinize emin misiniz? Bu işlem tüm kullanıcılarda anında silinecektir.`)) {
      const res = await deleteItem(id);
      if (res.success) {
        setStatusMessage({ type: 'success', text: `"${itemTitle}" ilanı herkesten silindi!` });
      }
    }
  };

  const handleGoToOrderChat = (orderId: string) => {
    setActiveChatOrderId(orderId);
    setActiveTab('chat');
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-rose-950/80 via-slate-900 to-slate-950 border border-rose-500/40 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-wider border border-rose-500/40">
            <Shield className="w-3.5 h-3.5 text-rose-400" />
            <span>YÖNETİCİ KONTROL MERKEZİ (CBBOSS)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            İLAN VE SİPARİŞ YÖNETİMİ
          </h1>
          <p className="text-xs text-slate-300">
            Yönetici: <strong className="text-yellow-400">{user.name}</strong> ({user.email})
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => { handleResetForm(); setActiveAdminTab('add'); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-black font-black text-xs shadow-lg shadow-emerald-950/50 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4 text-black" />
            <span>Yeni İlan Ekle</span>
          </button>
        </div>
      </div>

      {/* Admin Nav Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveAdminTab('items')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeAdminTab === 'items'
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Tüm İlanlar ({items.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('orders')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeAdminTab === 'orders'
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Siparişler & Teslimatlar ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('add')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeAdminTab === 'add'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{editingItem ? 'İlanı Düzenle' : 'Yeni İlan Formu'}</span>
        </button>
      </div>

      {statusMessage && (
        <div className={`p-4 rounded-2xl border text-xs font-bold flex items-center justify-between ${
          statusMessage.type === 'success'
            ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
            : 'bg-red-950/60 border-red-500/50 text-red-300'
        }`}>
          <span>{statusMessage.text}</span>
          <button onClick={() => setStatusMessage(null)} className="text-slate-400 hover:text-white ml-2">✕</button>
        </div>
      )}

      {/* TAB 1: ADD / EDIT ITEM FORM */}
      {activeAdminTab === 'add' && (
        <div className="bg-[#0b1021] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <span>{editingItem ? `İLAN DÜZENLE: ${editingItem.title}` : 'YENİ BRAINROT / EŞYA İLANI EKLE'}</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Eklediğiniz veya değiştirdiğiniz her bilgi anında tüm oyuncuların ekranına canlı olarak yansıyacaktır.
              </p>
            </div>
            {editingItem && (
              <button
                onClick={handleResetForm}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                Vazgeç & Yeni Form
              </button>
            )}
          </div>

          <form onSubmit={handleSaveItem} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              
              {/* Title */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  İlan Başlığı:
                </label>
                <input
                  id="admin-item-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örn: Sneaker Shark (Ayakkabılı Köpekbalığı)"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Kategori:
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryType)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
                >
                  <option value="brainrots">🧠 Brainrotlar</option>
                  <option value="secret">✨ Secret & Gizli</option>
                  <option value="pets">🦈 Petler & Koruyucu</option>
                  <option value="gamepass">👑 VIP Gamepass</option>
                  <option value="cash">💰 Cash Paketleri</option>
                </select>
              </div>

              {/* Price Robux */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Robux Fiyatı (R$):
                </label>
                <input
                  type="number"
                  value={priceRobux}
                  onChange={(e) => setPriceRobux(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-yellow-400 font-bold font-mono focus:border-cyan-500 focus:outline-none"
                  required
                />
              </div>

              {/* Price TL */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  TL Fiyatı (₺):
                </label>
                <input
                  type="number"
                  value={priceTL}
                  onChange={(e) => setPriceTL(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white font-mono focus:border-cyan-500 focus:outline-none"
                  required
                />
              </div>

              {/* Rarity */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Nadirlik Seviyesi:
                </label>
                <select
                  value={rarity}
                  onChange={(e) => setRarity(e.target.value as RarityType)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
                >
                  <option value="Godly">👑 Godly</option>
                  <option value="Secret">✨ Secret</option>
                  <option value="Mythic">🔥 Mythic</option>
                  <option value="Legendary">⭐ Legendary</option>
                  <option value="Epic">💜 Epic</option>
                  <option value="Rare">💙 Rare</option>
                </select>
              </div>

              {/* Stats */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Özel İstatistik / Güç Rozeti:
                </label>
                <input
                  type="text"
                  value={stats}
                  onChange={(e) => setStats(e.target.value)}
                  placeholder="Örn: ⚡ +350% Hız | 🦈 10M Çalma Gücü | 👑 Özel Taç"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-cyan-300 font-semibold focus:border-cyan-500 focus:outline-none"
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Stok Miktarı:
                </label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
                  required
                />
              </div>

              {/* Badge Text */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Öne Çıkan Rozet Metni:
                </label>
                <input
                  type="text"
                  value={badgeText}
                  onChange={(e) => setBadgeText(e.target.value)}
                  placeholder="Örn: 🔥 ÇOK SATAN, ✨ SECRET"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>

              {/* Image URL with Presets */}
              <div className="sm:col-span-2 space-y-2">
                <label className="block text-xs font-bold text-slate-300">
                  Görsel Seç veya URL Gir:
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... veya resim yolu"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-cyan-500 focus:outline-none font-mono"
                />

                {/* Quick Presets */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="text-[11px] text-slate-400 font-bold self-center">Hızlı Seçim:</span>
                  {presetImages.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setImageUrl(p.url)}
                      className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                        imageUrl === p.url
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500 font-bold'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  İlan Açıklaması:
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Bu Brainrot'un özellikleri, oyun içi avantajları ve detayları..."
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>

            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={handleResetForm}
                className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700 transition-colors"
              >
                Temizle
              </button>
              <button
                id="btn-admin-save-item"
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-black font-black text-xs shadow-lg shadow-yellow-500/20 hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
              >
                <CheckCircle className="w-4 h-4" />
                <span>{isSaving ? 'Kaydediliyor...' : (editingItem ? 'İlanı Güncelle & Yayınla' : 'İlanı Oluştur & Herkese Yayınla')}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 2: ALL ITEMS MANAGEMENT TABLE */}
      {activeAdminTab === 'items' && (
        <div className="bg-[#0b1021] border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-white flex items-center gap-2">
              <Package className="w-5 h-5 text-cyan-400" />
              <span>YAYINDAKİ İLANLAR ({items.length})</span>
            </h2>
            <button
              onClick={() => { handleResetForm(); setActiveAdminTab('add'); }}
              className="text-xs px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500 hover:text-black font-bold transition-colors"
            >
              + Yeni İlan Ekle
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-bold border-b border-slate-800">
                <tr>
                  <th className="p-3">Görsel</th>
                  <th className="p-3">İlan Başlığı</th>
                  <th className="p-3">Kategori</th>
                  <th className="p-3">Nadirlik</th>
                  <th className="p-3">Fiyat</th>
                  <th className="p-3">Stok</th>
                  <th className="p-3 text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-900/60 transition-colors">
                    <td className="p-3">
                      <img src={item.imageUrl} alt={item.title} className="w-10 h-10 rounded-lg object-contain bg-slate-950 border border-slate-800" />
                    </td>
                    <td className="p-3 font-bold text-white max-w-xs truncate">
                      {item.title}
                    </td>
                    <td className="p-3 text-slate-300 capitalize">
                      {item.category}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-slate-800 text-cyan-300">
                        {item.rarity}
                      </span>
                    </td>
                    <td className="p-3 font-mono font-bold text-yellow-400">
                      {item.priceRobux} R$ ({item.priceTL} ₺)
                    </td>
                    <td className="p-3 font-semibold text-emerald-400">
                      {item.stock}
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => handleStartEdit(item)}
                        className="p-1.5 text-amber-400 hover:bg-amber-950/40 rounded-lg border border-amber-500/30 transition-colors"
                        title="Düzenle"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id, item.title)}
                        className="p-1.5 text-rose-400 hover:bg-rose-950/40 rounded-lg border border-rose-500/30 transition-colors"
                        title="Herkesten Sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS MANAGEMENT TABLE */}
      {activeAdminTab === 'orders' && (
        <div className="bg-[#0b1021] border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-white flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              <span>GELEN SİPARİŞLER VE TESLİMATLAR ({orders.length})</span>
            </h2>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              Henüz gelen bir sipariş bulunmuyor.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 font-bold border-b border-slate-800">
                  <tr>
                    <th className="p-3">Sipariş No</th>
                    <th className="p-3">Müşteri & Roblox Nick</th>
                    <th className="p-3">Ürünler</th>
                    <th className="p-3">Tutar</th>
                    <th className="p-3">Durum</th>
                    <th className="p-3 text-right">Canlı Sohbet & İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-900/60 transition-colors">
                      <td className="p-3 font-mono font-bold text-cyan-400">
                        {order.orderNumber}
                      </td>
                      <td className="p-3">
                        <div className="font-bold text-white">{order.userName}</div>
                        <div className="text-yellow-400 font-mono text-[11px]">@{order.robloxUsername || 'Belirtilmedi'}</div>
                      </td>
                      <td className="p-3 text-slate-300 max-w-xs truncate">
                        {order.items.map(it => `${it.quantity}x ${it.item.title}`).join(', ')}
                      </td>
                      <td className="p-3 font-mono font-bold text-yellow-400">
                        {order.totalRobux} R$ ({order.totalTL} ₺)
                      </td>
                      <td className="p-3">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                            order.status === 'delivered'
                              ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                              : order.status === 'in_delivery'
                              ? 'bg-cyan-950 text-cyan-300 border-cyan-500/50'
                              : 'bg-amber-950 text-amber-300 border-amber-500/50'
                          }`}
                        >
                          <option value="pending_payment">Ödeme Bekliyor</option>
                          <option value="paid_verified">Game Pass Alındı</option>
                          <option value="in_delivery">Oyunda / Teslimatta</option>
                          <option value="delivered">✅ Teslim Edildi</option>
                          <option value="cancelled">❌ İptal Edildi</option>
                        </select>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleGoToOrderChat(order.id)}
                          className="flex items-center gap-1.5 ml-auto px-3 py-1.5 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 border border-purple-500/40 text-xs font-bold transition-all"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Müşteriyle Canlı Konuş</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
