import React, { useState, useEffect, useRef } from 'react';
import { useShop } from '../context/ShopContext';
import { Send, MessageSquare, Shield, CheckCheck, Crown, ExternalLink, Gamepad2, UserCheck, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';

export const LiveChat: React.FC = () => {
  const {
    user,
    orders,
    activeChatOrderId,
    setActiveChatOrderId,
    chatMessages,
    sendChatMessage,
    chatRooms,
    refreshChatRooms,
    refreshChatMessages,
    updateOrderStatus,
    sseConnected
  } = useShop();

  const [inputMessage, setInputMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Set default active chat room if none selected
  useEffect(() => {
    if (!activeChatOrderId && chatRooms.length > 0) {
      setActiveChatOrderId(chatRooms[0].orderId);
    }
  }, [activeChatOrderId, chatRooms, setActiveChatOrderId]);

  // Find active room info & active order
  const currentRoom = chatRooms.find(r => r.orderId === activeChatOrderId);
  const currentOrder = orders.find(o => o.id === activeChatOrderId);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isSending) return;

    setIsSending(true);
    const success = await sendChatMessage(inputMessage);
    if (success) {
      setInputMessage('');
    }
    setIsSending(false);
  };

  const handleQuickTemplate = (text: string) => {
    setInputMessage(text);
  };

  const handleMarkDelivered = async () => {
    if (activeChatOrderId) {
      await updateOrderStatus(activeChatOrderId, 'delivered', 'Admin tarafından oyunda teslim edildi.');
    }
  };

  const handleMarkInDelivery = async () => {
    if (activeChatOrderId) {
      await updateOrderStatus(activeChatOrderId, 'in_delivery', 'Admin oyuna giriş yaptı.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-4 px-4 h-[calc(100vh-140px)] min-h-[600px] flex flex-col">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-purple-400" />
            <span>CANLI SOHBET & OYUN İÇİ TESLİMAT</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Gerçek Zamanlı
            </span>
          </h1>
          <p className="text-xs text-slate-400">
            Admin Ömer (CBBOSS) ile birebir canlı konuşup Brainrot'ınızı Roblox'ta anında teslim alın.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              refreshChatRooms();
              if (activeChatOrderId) refreshChatMessages(activeChatOrderId);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Yenile</span>
          </button>
          
          <a
            href="https://www.roblox.com/tr/games/77956189816312/Youtube-CBBOSS#!/store"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/30 text-red-300 border border-red-500/40 text-xs font-bold hover:bg-red-600/50 transition-colors"
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Roblox Sunucusuna Git</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Chat Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 bg-[#080d1c] border border-cyan-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-950/20">
        
        {/* Left Column: Chat Rooms List */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-800 bg-[#060914] flex flex-col h-64 lg:h-full">
          
          <div className="p-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
            <span className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>Sohbet Odaları ({chatRooms.length})</span>
            </span>
            {user?.isAdmin && (
              <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40">
                ADMIN MODU
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {chatRooms.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-xs space-y-2">
                <MessageSquare className="w-8 h-8 mx-auto text-slate-700" />
                <p>Henüz aktif bir sipariş sohbetiniz bulunmuyor.</p>
                <p className="text-[11px] text-slate-600">Sepetinizden bir ürün satın aldığınızda burada özel canlı sohbet odanız açılacaktır.</p>
              </div>
            ) : (
              chatRooms.map((room) => {
                const isSelected = activeChatOrderId === room.orderId;
                return (
                  <div
                    key={room.orderId}
                    id={`chat-room-${room.orderId}`}
                    onClick={() => setActiveChatOrderId(room.orderId)}
                    className={`p-3 rounded-2xl cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-purple-950/40 border-purple-500/60 shadow-lg shadow-purple-950/30'
                        : 'bg-slate-900/60 hover:bg-slate-800/60 border-slate-800/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600 text-black flex items-center justify-center font-black text-xs shrink-0 shadow-md">
                          👑
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                            <span>{room.userName}</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              #{room.orderNumber}
                            </span>
                          </h4>
                          <p className="text-[11px] text-cyan-300 font-mono">
                            Roblox: @{room.robloxUsername || 'Belirtilmedi'}
                          </p>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        room.orderStatus === 'delivered'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : room.orderStatus === 'in_delivery'
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 animate-pulse'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}>
                        {room.orderStatus === 'delivered' ? 'Teslim Edildi' : room.orderStatus === 'in_delivery' ? 'Oyunda / Teslimatta' : 'Sırada Bekliyor'}
                      </span>
                    </div>

                    <div className="mt-2 text-[11px] text-slate-400 line-clamp-1">
                      {room.lastMessage || 'Sohbet başladı...'}
                    </div>

                    <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                      <span className="text-yellow-400/80 font-mono font-bold">
                        {room.totalRobux} Robux
                      </span>
                      <span>
                        {new Date(room.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Right Column: Active Conversation */}
        <div className="lg:col-span-8 flex flex-col h-[500px] lg:h-full bg-[#090e1f]/90">
          
          {/* Conversation Top Bar */}
          <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-600 p-0.5">
                  <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                    <Crown className="w-5 h-5 text-yellow-400" />
                  </div>
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full"></span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-white">
                    {user?.isAdmin ? (currentRoom?.userName || 'Müşteri Sohbeti') : 'CBBOSS Yönetici (Ömer) Canlı Destek'}
                  </h3>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    Çevrimiçi
                  </span>
                </div>
                <p className="text-xs text-cyan-300 font-mono">
                  Roblox Nick: @{currentRoom?.robloxUsername || 'Belirtilmedi'} {currentRoom?.orderNumber && `| Sipariş: ${currentRoom.orderNumber}`}
                </p>
              </div>
            </div>

            {/* Admin Order Status Controls */}
            {user?.isAdmin && currentRoom && (
              <div className="flex items-center gap-2">
                <button
                  id="btn-admin-mark-in-delivery"
                  onClick={handleMarkInDelivery}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all"
                >
                  🚀 Oyuna Girdim
                </button>
                <button
                  id="btn-admin-mark-delivered"
                  onClick={handleMarkDelivered}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all"
                >
                  ✅ Teslim Edildi Yap
                </button>
              </div>
            )}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            
            {/* System Info Banner */}
            <div className="p-3 bg-cyan-950/30 border border-cyan-500/30 rounded-2xl flex items-start gap-2.5 text-xs text-cyan-200">
              <Shield className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-cyan-300 block">CBBOSS SHOP Güvenli Teslimat Garantisi:</strong>
                <span>Game Pass alımınızdan sonra admin Roblox hesabınıza oyundan ulaşıp Brainrot'ınızı trade ile aktarır. Lütfen Roblox nickinizi yazmayı unutmayın!</span>
              </div>
            </div>

            {chatMessages.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                <MessageSquare className="w-10 h-10 mx-auto text-slate-700 mb-2" />
                <p>Henüz mesaj yok. İlk mesajı siz gönderin!</p>
              </div>
            ) : (
              chatMessages.map((msg) => {
                const isMe = (user?.isAdmin && msg.senderRole === 'admin') || (!user?.isAdmin && msg.senderRole === 'user');
                const isSystem = msg.senderRole === 'system';

                if (isSystem) {
                  return (
                    <div key={msg.id} className="flex justify-center my-2">
                      <div className="max-w-md bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-2 text-center text-xs text-slate-300 shadow-md">
                        <span className="font-bold text-yellow-400 block mb-0.5">🔔 SİSTEM BİLDİRİMİ</span>
                        <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                        <span className="text-[9px] text-slate-500 mt-1 block">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center gap-1.5 mb-1 px-1 text-[11px] text-slate-400">
                      <span className="font-bold text-slate-300">{msg.senderName}</span>
                      {msg.senderRole === 'admin' && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-rose-500 text-white font-bold">
                          ADMIN
                        </span>
                      )}
                      <span>• {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>

                    <div
                      className={`max-w-lg p-3.5 rounded-2xl text-xs sm:text-sm font-medium shadow-md leading-relaxed ${
                        isMe
                          ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-tr-none'
                          : 'bg-slate-800 text-slate-100 border border-slate-700 rounded-tl-none'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>
                  </div>
                );
              })
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Message Templates (Especially useful for Admin or Fast Buyer) */}
          <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-[10px] font-bold text-slate-400 shrink-0">Hızlı Yanıt:</span>
            {user?.isAdmin ? (
              <>
                <button
                  onClick={() => handleQuickTemplate('👋 Selam! Roblox kullanıcı adınızı doğrular mısınız?')}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 whitespace-nowrap border border-slate-800"
                >
                  Roblox nick sor
                </button>
                <button
                  onClick={() => handleQuickTemplate('🎮 Oyuna katılıyorum, üssünüzde bekleyin geliyorum!')}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 whitespace-nowrap border border-slate-800"
                >
                  Oyuna katılıyorum
                </button>
                <button
                  onClick={() => handleQuickTemplate('🤝 Trade isteği attım, kabul edin lütfen!')}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 whitespace-nowrap border border-slate-800"
                >
                  Trade attım
                </button>
                <button
                  onClick={() => handleQuickTemplate('✅ Brainrot teslim edildi! CBBOSS SHOP iyi oyunlar diler! 👑')}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-emerald-400 whitespace-nowrap border border-slate-800"
                >
                  Teslim edildi
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleQuickTemplate('👋 Game Pass aldım, Roblox nickim: ' + (user?.robloxUsername || ''))}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 whitespace-nowrap border border-slate-800"
                >
                  Game Pass'i aldım
                </button>
                <button
                  onClick={() => handleQuickTemplate('🎮 Oyundayım, ne zaman teslim edebilirsiniz?')}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 whitespace-nowrap border border-slate-800"
                >
                  Oyundayım bekliyorum
                </button>
              </>
            )}
          </div>

          {/* Message Input Box */}
          <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <input
              id="input-chat-message"
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Mesajınızı yazın (Örn: Roblox nickim ProOyuncu_123, oyundayım)..."
              className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700/80 rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
            />
            <button
              id="btn-send-chat-message"
              type="submit"
              disabled={isSending || !inputMessage.trim()}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-purple-950/50 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Gönder</span>
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
