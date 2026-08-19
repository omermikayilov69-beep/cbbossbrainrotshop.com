import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Item, CartItem, User, Order, ChatMessage, ChatRoom, OrderStatus } from '../types';

interface ShopContextType {
  items: Item[];
  isLoadingItems: boolean;
  cart: CartItem[];
  cartCount: number;
  totalRobux: number;
  totalTL: number;
  addToCart: (item: Item, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, qty: number) => void;
  clearCart: () => void;
  user: User | null;
  adminToken: string | null;
  login: (credentials: { email: string; password?: string; name?: string; avatarUrl?: string; robloxUsername?: string }) => Promise<{ success: boolean; error?: string; user?: User }>;
  logout: () => void;
  addItem: (itemData: Partial<Item>) => Promise<{ success: boolean; error?: string; item?: Item }>;
  editItem: (id: string, itemData: Partial<Item>) => Promise<{ success: boolean; error?: string; item?: Item }>;
  deleteItem: (id: string) => Promise<{ success: boolean; error?: string }>;
  orders: Order[];
  createOrder: (robloxUsername: string, notes?: string) => Promise<{ success: boolean; order?: Order; error?: string }>;
  confirmOrderPayment: (orderId: string, robloxUsername?: string) => Promise<{ success: boolean; order?: Order; error?: string }>;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => Promise<{ success: boolean; error?: string }>;
  activeTab: 'shop' | 'cart' | 'chat' | 'admin' | 'orders';
  setActiveTab: (tab: 'shop' | 'cart' | 'chat' | 'admin' | 'orders') => void;
  activeChatOrderId: string | null;
  setActiveChatOrderId: (orderId: string | null) => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string, robloxTradeInfo?: any) => Promise<boolean>;
  chatRooms: ChatRoom[];
  refreshChatRooms: () => Promise<void>;
  refreshChatMessages: (orderId: string) => Promise<void>;
  sseConnected: boolean;
  openAuthModal: boolean;
  setOpenAuthModal: (open: boolean) => void;
  openCheckoutModal: boolean;
  setOpenCheckoutModal: (open: boolean) => void;
  latestCreatedOrder: Order | null;
  setLatestCreatedOrder: (order: Order | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoadingItems, setIsLoadingItems] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('cbboss_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('cbboss_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [adminToken, setAdminToken] = useState<string | null>(() => {
    return localStorage.getItem('cbboss_admin_token') || null;
  });

  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'shop' | 'cart' | 'chat' | 'admin' | 'orders'>('shop');
  const [activeChatOrderId, setActiveChatOrderId] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const [sseConnected, setSseConnected] = useState(false);
  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [openCheckoutModal, setOpenCheckoutModal] = useState(false);
  const [latestCreatedOrder, setLatestCreatedOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Save Cart to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('cbboss_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  // Fetch Items
  const fetchItems = useCallback(async () => {
    try {
      setIsLoadingItems(true);
      const res = await fetch('/api/items');
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (err) {
      console.error('Failed to load items:', err);
    } finally {
      setIsLoadingItems(false);
    }
  }, []);

  // Fetch Orders
  const fetchOrders = useCallback(async () => {
    try {
      const headers: Record<string, string> = {};
      if (adminToken) {
        headers['Authorization'] = `Bearer ${adminToken}`;
      }
      const url = user ? `/api/orders?email=${encodeURIComponent(user.email)}` : '/api/orders';
      const res = await fetch(url, { headers });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    }
  }, [adminToken, user]);

  // Fetch Chat Rooms
  const refreshChatRooms = useCallback(async () => {
    try {
      const headers: Record<string, string> = {};
      if (adminToken) {
        headers['Authorization'] = `Bearer ${adminToken}`;
      }
      const url = user ? `/api/chats?email=${encodeURIComponent(user.email)}` : '/api/chats';
      const res = await fetch(url, { headers });
      if (res.ok) {
        const data = await res.json();
        setChatRooms(data);
      }
    } catch (err) {
      console.error('Failed to fetch chat rooms:', err);
    }
  }, [adminToken, user]);

  // Fetch Chat Messages for active room
  const refreshChatMessages = useCallback(async (orderId: string) => {
    try {
      const res = await fetch(`/api/chats/${orderId}/messages`);
      if (res.ok) {
        const data = await res.json();
        setChatMessages(data);
      }
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    }
  }, []);

  // Initial Load
  useEffect(() => {
    fetchItems();
    fetchOrders();
    refreshChatRooms();
  }, [fetchItems, fetchOrders, refreshChatRooms]);

  // Messages load on activeChatOrderId change
  useEffect(() => {
    if (activeChatOrderId) {
      refreshChatMessages(activeChatOrderId);
    }
  }, [activeChatOrderId, refreshChatMessages]);

  // Setup Server-Sent Events (SSE) for Instant Real-Time Sync
  useEffect(() => {
    const eventSource = new EventSource('/api/events');

    eventSource.onopen = () => {
      setSseConnected(true);
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'ITEM_ADDED') {
          setItems(prev => [data.payload, ...prev.filter(i => i.id !== data.payload.id)]);
        } else if (data.type === 'ITEM_UPDATED') {
          setItems(prev => prev.map(i => i.id === data.payload.id ? data.payload : i));
        } else if (data.type === 'ITEM_DELETED') {
          setItems(prev => prev.filter(i => i.id !== data.payload.id));
        } else if (data.type === 'ORDER_CREATED' || data.type === 'ORDER_UPDATED') {
          fetchOrders();
          refreshChatRooms();
        } else if (data.type === 'CHAT_MESSAGE') {
          const { orderId, message } = data.payload;
          setChatMessages(prev => {
            if (activeChatOrderId === orderId) {
              if (prev.some(m => m.id === message.id)) return prev;
              return [...prev, message];
            }
            return prev;
          });
          refreshChatRooms();
        }
      } catch (err) {
        console.error('SSE parse error:', err);
      }
    };

    eventSource.onerror = () => {
      setSseConnected(false);
    };

    return () => {
      eventSource.close();
    };
  }, [activeChatOrderId, fetchOrders, refreshChatRooms]);

  // Cart operations
  const addToCart = (item: Item, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { item, quantity }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.item.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(i => i.item.id === itemId ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalRobux = cart.reduce((sum, i) => sum + (i.item.priceRobux * i.quantity), 0);
  const totalTL = cart.reduce((sum, i) => sum + (i.item.priceTL * i.quantity), 0);

  // Authentication
  const login = async (credentials: { email: string; password?: string; name?: string; avatarUrl?: string; robloxUsername?: string }) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Giriş yapılamadı' };
      }

      setUser(data.user);
      localStorage.setItem('cbboss_user', JSON.stringify(data.user));

      if (data.user.isAdmin) {
        setAdminToken(data.token);
        localStorage.setItem('cbboss_admin_token', data.token);
      } else {
        setAdminToken(null);
        localStorage.removeItem('cbboss_admin_token');
      }

      fetchOrders();
      refreshChatRooms();
      return { success: true, user: data.user };
    } catch (err: any) {
      return { success: false, error: err.message || 'Bağlantı hatası' };
    }
  };

  const logout = () => {
    setUser(null);
    setAdminToken(null);
    localStorage.removeItem('cbboss_user');
    localStorage.removeItem('cbboss_admin_token');
    fetchOrders();
    refreshChatRooms();
  };

  // Add Item (Admin)
  const addItem = async (itemData: Partial<Item>) => {
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(itemData)
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'İlan eklenemedi' };
      }

      return { success: true, item: data };
    } catch (err: any) {
      return { success: false, error: err.message || 'Sunucu hatası' };
    }
  };

  // Edit Item (Admin)
  const editItem = async (id: string, itemData: Partial<Item>) => {
    try {
      const res = await fetch(`/api/items/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(itemData)
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'İlan güncellenemedi' };
      }

      return { success: true, item: data };
    } catch (err: any) {
      return { success: false, error: err.message || 'Sunucu hatası' };
    }
  };

  // Delete Item (Admin)
  const deleteItem = async (id: string) => {
    try {
      const res = await fetch(`/api/items/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${adminToken}`
        }
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'İlan silinemedi' };
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Sunucu hatası' };
    }
  };

  // Create Order
  const createOrder = async (robloxUsername: string, notes?: string) => {
    if (cart.length === 0) {
      return { success: false, error: 'Sepetiniz boş.' };
    }

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || 'guest_' + Date.now(),
          userEmail: user?.email || 'guest@cbboss.com',
          userName: user?.name || 'Müşteri',
          robloxUsername: robloxUsername || user?.robloxUsername || 'Belirtilmedi',
          items: cart,
          totalRobux,
          totalTL,
          notes
        })
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Sipariş oluşturulamadı' };
      }

      setLatestCreatedOrder(data);
      clearCart();
      fetchOrders();
      refreshChatRooms();
      return { success: true, order: data };
    } catch (err: any) {
      return { success: false, error: err.message || 'Sunucu hatası' };
    }
  };

  // Confirm Order Payment
  const confirmOrderPayment = async (orderId: string, robloxUsername?: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/confirm`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ robloxUsername })
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Onaylanamadı' };
      }

      fetchOrders();
      refreshChatRooms();
      return { success: true, order: data };
    } catch (err: any) {
      return { success: false, error: err.message || 'Sunucu hatası' };
    }
  };

  // Update Order Status (Admin)
  const updateOrderStatus = async (orderId: string, status: OrderStatus, note?: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status, note })
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Durum güncellenemedi' };
      }

      fetchOrders();
      refreshChatRooms();
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Sunucu hatası' };
    }
  };

  // Send Chat Message
  const sendChatMessage = async (text: string, robloxTradeInfo?: any) => {
    if (!activeChatOrderId || !text.trim()) return false;

    try {
      const isSenderAdmin = user?.isAdmin && Boolean(adminToken);
      const res = await fetch(`/api/chats/${activeChatOrderId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderId: user?.id || 'user_' + Date.now(),
          senderName: user?.name || (isSenderAdmin ? 'CBBOSS Admin (Ömer)' : 'Müşteri'),
          senderEmail: user?.email || '',
          senderRole: isSenderAdmin ? 'admin' : 'user',
          text,
          robloxTradeInfo
        })
      });

      if (res.ok) {
        const msg = await res.json();
        setChatMessages(prev => [...prev, msg]);
        refreshChatRooms();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed to send message:', err);
      return false;
    }
  };

  return (
    <ShopContext.Provider
      value={{
        items,
        isLoadingItems,
        cart,
        cartCount,
        totalRobux,
        totalTL,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        user,
        adminToken,
        login,
        logout,
        addItem,
        editItem,
        deleteItem,
        orders,
        createOrder,
        confirmOrderPayment,
        updateOrderStatus,
        activeTab,
        setActiveTab,
        activeChatOrderId,
        setActiveChatOrderId,
        chatMessages,
        sendChatMessage,
        chatRooms,
        refreshChatRooms,
        refreshChatMessages,
        sseConnected,
        openAuthModal,
        setOpenAuthModal,
        openCheckoutModal,
        setOpenCheckoutModal,
        latestCreatedOrder,
        setLatestCreatedOrder,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
