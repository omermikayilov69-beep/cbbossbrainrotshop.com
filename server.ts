import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Data Directory
const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const ITEMS_FILE = path.join(DATA_DIR, 'items.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const CHATS_FILE = path.join(DATA_DIR, 'chats.json');

// Initial seed data
const initialItems = [
  {
    id: 'item_1',
    title: 'Sneaker Shark (Ayakkabılı Köpekbalığı)',
    category: 'brainrots',
    priceRobux: 500,
    priceTL: 150,
    rarity: 'Godly',
    stats: '⚡ +350% Hız | 🦈 10M Çalma Gücü | 👑 Özel Taç Etkisi',
    description: 'Roblox Steal a Brainrot efsanevi ayakkabılı köpekbalığı! En hızlı koşu ve yüksek çalma çarpanı sağlar.',
    imageUrl: '/src/assets/images/sneaker_shark_1787148091432.jpg',
    stock: 12,
    isFeatured: true,
    badgeText: '🔥 ÇOK SATAN',
    createdAt: new Date().toISOString()
  },
  {
    id: 'item_2',
    title: 'Rainbow UFO Cow (Gökkuşağı UFO İneği)',
    category: 'secret',
    priceRobux: 850,
    priceTL: 250,
    rarity: 'Secret',
    stats: '🛸 Uçma Yeteneği | 🌈 Gökkuşağı İzi | 💰 25M/sn Cash',
    description: 'Gizli UFO Uzaylı İnek! Oyunun en nadir gizli Brainrotlarından biri. Yüksek pasif gelir ve harita üzerinde uçuş avantajı sunar.',
    imageUrl: '/src/assets/images/ufo_cow_1787148104455.jpg',
    stock: 5,
    isFeatured: true,
    badgeText: '✨ SECRET',
    createdAt: new Date().toISOString()
  },
  {
    id: 'item_3',
    title: 'Voxel Grass Elephant (Çimen Voxel Fil)',
    category: 'pets',
    priceRobux: 350,
    priceTL: 100,
    rarity: 'Mythic',
    stats: '🐘 +200% Depolama | 🌿 Görünmezlik Kalkanı | 🛡️ Çalınamaz',
    description: 'Bloklu Voxel yeşil çimen fili! Brainrotlarınızı diğer oyunculardan koruyan özel zırh ve devasa taşıma kapasitesi.',
    imageUrl: '/src/assets/images/grass_elephant_1787148119085.jpg',
    stock: 18,
    isFeatured: true,
    badgeText: '🛡️ TANK',
    createdAt: new Date().toISOString()
  },
  {
    id: 'item_4',
    title: 'Golden Wooden Bat Dummy (Altın Sopalı Kukla)',
    category: 'brainrots',
    priceRobux: 450,
    priceTL: 130,
    rarity: 'Legendary',
    stats: '🏏 +400% Vuruş Gücü | 💥 Rakipleri Bayıltma',
    description: 'Elinde altın sopasıyla dolaşan koruyucu Brainrot! Rakip oyuncular senin üssüne yaklaşınca otomatik saldırır.',
    imageUrl: '/src/assets/images/cbboss_banner_1787148075961.jpg',
    stock: 9,
    isFeatured: false,
    badgeText: '⚔️ SALDIRI',
    createdAt: new Date().toISOString()
  },
  {
    id: 'item_5',
    title: 'Instant Steal VIP Gamepass (Anında Çalma VIP)',
    category: 'gamepass',
    priceRobux: 600,
    priceTL: 180,
    rarity: 'Godly',
    stats: '⏱️ Bekleme Süresi Yok | 🔓 2x Kasa Hızı',
    description: 'Oyun içi Steal a Brainrot VIP Gamepass. Tüm kasaları anında açın ve bekleme süresi olmadan çalın.',
    imageUrl: '/src/assets/images/cbboss_banner_1787148075961.jpg',
    stock: 99,
    isFeatured: false,
    badgeText: '👑 VIP',
    createdAt: new Date().toISOString()
  },
  {
    id: 'item_6',
    title: '500,000,000 Brainrot Cash Paketi',
    category: 'cash',
    priceRobux: 250,
    priceTL: 75,
    rarity: 'Rare',
    stats: '💵 500.000.000 Nakit | 🚀 Anında Yükseltme',
    description: 'Oyunda üssünüzü ve ekipmanlarınızı anında son seviyeye taşımak için 500 Milyon Brainrot Cash paketi.',
    imageUrl: '/src/assets/images/sneaker_shark_1787148091432.jpg',
    stock: 50,
    isFeatured: false,
    badgeText: '💰 CASH',
    createdAt: new Date().toISOString()
  }
];

function readData<T>(file: string, defaultValue: T): T {
  try {
    if (fs.existsSync(file)) {
      const data = fs.readFileSync(file, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error(`Error reading ${file}:`, err);
  }
  return defaultValue;
}

function writeData<T>(file: string, data: T) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing ${file}:`, err);
  }
}

// Initialize files if not exists
if (!fs.existsSync(ITEMS_FILE)) {
  writeData(ITEMS_FILE, initialItems);
}
if (!fs.existsSync(ORDERS_FILE)) {
  writeData(ORDERS_FILE, []);
}
if (!fs.existsSync(CHATS_FILE)) {
  writeData(CHATS_FILE, {});
}

// SSE Clients for Real-time BroadCast
interface SSEClient {
  id: string;
  res: express.Response;
}
let sseClients: SSEClient[] = [];

function broadcastEvent(type: string, payload: any) {
  const message = `data: ${JSON.stringify({ type, payload, timestamp: Date.now() })}\n\n`;
  sseClients.forEach(client => {
    try {
      client.res.write(message);
    } catch (err) {
      // client disconnected
    }
  });
}

// ================= API ROUTES =================

// Real-time Event Stream (SSE)
app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const clientId = Math.random().toString(36).substring(2);
  const client: SSEClient = { id: clientId, res };
  sseClients.push(client);

  res.write(`data: ${JSON.stringify({ type: 'CONNECTED', clientId })}\n\n`);

  req.on('close', () => {
    sseClients = sseClients.filter(c => c.id !== clientId);
  });
});

// Admin Authentication check helper
const ADMIN_EMAIL = 'omermikayilov69@gmail.com';
const ADMIN_PASS = 'Baku2025_123123';

app.post('/api/auth/login', (req, res) => {
  const { email, password, name, avatarUrl, robloxUsername } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'E-posta adresi gereklidir.' });
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedEmail === ADMIN_EMAIL.toLowerCase()) {
    if (password === ADMIN_PASS) {
      return res.json({
        user: {
          id: 'admin_omermikayilov',
          email: ADMIN_EMAIL,
          name: name || 'CBBOSS Yönetici (Ömer)',
          avatarUrl: avatarUrl || 'https://api.dicebear.com/7.x/bottts/svg?seed=cbboss_admin',
          robloxUsername: robloxUsername || 'CBBOSS_Owner',
          role: 'admin',
          isAdmin: true
        },
        token: 'cbboss_admin_secret_token_2026'
      });
    } else {
      return res.status(401).json({
        error: 'Hatalı yönetici şifresi! Yetkilendirme reddedildi.'
      });
    }
  }

  // Regular user login with Google or email
  const userId = 'usr_' + Buffer.from(normalizedEmail).toString('base64').replace(/=/g, '');
  return res.json({
    user: {
      id: userId,
      email: normalizedEmail,
      name: name || normalizedEmail.split('@')[0],
      avatarUrl: avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${normalizedEmail}`,
      robloxUsername: robloxUsername || '',
      role: 'user',
      isAdmin: false
    },
    token: `user_token_${userId}`
  });
});

// GET Items
app.get('/api/items', (req, res) => {
  const items = readData(ITEMS_FILE, initialItems);
  res.json(items);
});

// POST Add Item (Admin only)
app.post('/api/items', (req, res) => {
  const adminToken = req.headers.authorization?.replace('Bearer ', '');
  const { title, category, priceRobux, priceTL, rarity, stats, description, imageUrl, stock, isFeatured, badgeText } = req.body;

  if (adminToken !== 'cbboss_admin_secret_token_2026') {
    return res.status(403).json({ error: 'Bu işlem için yönetici yetkisi gereklidir.' });
  }

  if (!title || priceRobux === undefined || priceTL === undefined) {
    return res.status(400).json({ error: 'Başlık ve fiyat zorunludur.' });
  }

  const items = readData(ITEMS_FILE, initialItems);
  const newItem = {
    id: 'item_' + Date.now(),
    title,
    category: category || 'brainrots',
    priceRobux: Number(priceRobux) || 0,
    priceTL: Number(priceTL) || 0,
    rarity: rarity || 'Mythic',
    stats: stats || '',
    description: description || '',
    imageUrl: imageUrl || '/src/assets/images/sneaker_shark_1787148091432.jpg',
    stock: Number(stock) || 1,
    isFeatured: Boolean(isFeatured),
    badgeText: badgeText || '',
    createdAt: new Date().toISOString()
  };

  items.unshift(newItem);
  writeData(ITEMS_FILE, items);

  broadcastEvent('ITEM_ADDED', newItem);
  res.status(201).json(newItem);
});

// PUT Edit Item (Admin only)
app.put('/api/items/:id', (req, res) => {
  const adminToken = req.headers.authorization?.replace('Bearer ', '');
  const { id } = req.params;

  if (adminToken !== 'cbboss_admin_secret_token_2026') {
    return res.status(403).json({ error: 'Bu işlem için yönetici yetkisi gereklidir.' });
  }

  const items = readData(ITEMS_FILE, initialItems);
  const index = items.findIndex((it: any) => it.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'İlan bulunamadı.' });
  }

  const updatedItem = {
    ...items[index],
    ...req.body,
    id // preserve id
  };

  items[index] = updatedItem;
  writeData(ITEMS_FILE, items);

  broadcastEvent('ITEM_UPDATED', updatedItem);
  res.json(updatedItem);
});

// DELETE Item (Admin only)
app.delete('/api/items/:id', (req, res) => {
  const adminToken = req.headers.authorization?.replace('Bearer ', '');
  const { id } = req.params;

  if (adminToken !== 'cbboss_admin_secret_token_2026') {
    return res.status(403).json({ error: 'Bu işlem için yönetici yetkisi gereklidir.' });
  }

  let items = readData(ITEMS_FILE, initialItems);
  const itemToDelete = items.find((it: any) => it.id === id);

  if (!itemToDelete) {
    return res.status(404).json({ error: 'İlan bulunamadı.' });
  }

  items = items.filter((it: any) => it.id !== id);
  writeData(ITEMS_FILE, items);

  broadcastEvent('ITEM_DELETED', { id });
  res.json({ success: true, id });
});

// POST Create Order
app.post('/api/orders', (req, res) => {
  const { userId, userEmail, userName, robloxUsername, items, totalRobux, totalTL, notes } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Sepetiniz boş.' });
  }

  const orders = readData(ORDERS_FILE, []);
  const orderNumber = 'CB-' + Math.floor(100000 + Math.random() * 900000);
  const orderId = 'ord_' + Date.now();

  const newOrder = {
    id: orderId,
    orderNumber,
    userId: userId || 'guest_' + Date.now(),
    userEmail: userEmail || 'misafir@cbbossshop.com',
    userName: userName || 'Misafir Oyuncu',
    robloxUsername: robloxUsername || 'Belirtilmedi',
    items,
    totalRobux: Number(totalRobux) || 0,
    totalTL: Number(totalTL) || 0,
    status: 'pending_payment',
    gamepassLink: 'https://www.roblox.com/tr/games/77956189816312/Youtube-CBBOSS#!/store',
    createdAt: new Date().toISOString(),
    notes: notes || ''
  };

  orders.unshift(newOrder);
  writeData(ORDERS_FILE, orders);

  // Initialize chat room for this order
  const chats = readData<Record<string, any[]>>(CHATS_FILE, {});
  chats[orderId] = [
    {
      id: 'msg_welcome_' + Date.now(),
      orderId,
      senderId: 'system',
      senderName: 'CBBOSS Güvenlik & Teslimat Botu',
      senderEmail: 'system@cbboss.com',
      senderRole: 'system',
      text: `🎉 Tebrikler! Siparişiniz (#${orderNumber}) oluşturuldu.\nLütfen Game Pass satın aldıktan sonra Roblox kullanıcı adınızı buradan iletin. Admin Ömer (CBBOSS) en kısa sürede oyuna gelip teslimatınızı yapacaktır!`,
      timestamp: new Date().toISOString()
    }
  ];
  writeData(CHATS_FILE, chats);

  broadcastEvent('ORDER_CREATED', newOrder);
  res.status(201).json(newOrder);
});

// PUT Confirm Order (User confirms Gamepass purchase)
app.put('/api/orders/:id/confirm', (req, res) => {
  const { id } = req.params;
  const { robloxUsername } = req.body;

  const orders = readData(ORDERS_FILE, []);
  const index = orders.findIndex((o: any) => o.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Sipariş bulunamadı.' });
  }

  orders[index].status = 'paid_verified';
  if (robloxUsername) {
    orders[index].robloxUsername = robloxUsername;
  }
  writeData(ORDERS_FILE, orders);

  // Add system message to chat
  const chats = readData<Record<string, any[]>>(CHATS_FILE, {});
  if (!chats[id]) chats[id] = [];
  const systemMsg = {
    id: 'msg_paid_' + Date.now(),
    orderId: id,
    senderId: 'system',
    senderName: 'CBBOSS Sistem',
    senderEmail: 'system@cbboss.com',
    senderRole: 'system',
    text: `⚡ Müşteri Game Pass satın alımını onayladı! Roblox Kullanıcı Adı: ${orders[index].robloxUsername || 'Henüz girilmedi'}. Teslimat sırasına alındı.`,
    timestamp: new Date().toISOString()
  };
  chats[id].push(systemMsg);
  writeData(CHATS_FILE, chats);

  broadcastEvent('ORDER_UPDATED', orders[index]);
  broadcastEvent('CHAT_MESSAGE', { orderId: id, message: systemMsg });

  res.json(orders[index]);
});

// PUT Update Order Status (Admin only)
app.put('/api/orders/:id/status', (req, res) => {
  const adminToken = req.headers.authorization?.replace('Bearer ', '');
  const { id } = req.params;
  const { status, note } = req.body;

  if (adminToken !== 'cbboss_admin_secret_token_2026') {
    return res.status(403).json({ error: 'Bu işlem için yönetici yetkisi gereklidir.' });
  }

  const orders = readData(ORDERS_FILE, []);
  const index = orders.findIndex((o: any) => o.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Sipariş bulunamadı.' });
  }

  orders[index].status = status;
  if (note) orders[index].notes = note;
  writeData(ORDERS_FILE, orders);

  // Add system message to chat
  const chats = readData<Record<string, any[]>>(CHATS_FILE, {});
  if (!chats[id]) chats[id] = [];
  let statusText = 'Durum güncellendi: ' + status;
  if (status === 'in_delivery') statusText = '🚀 Admin oyuna katılıyor! Lütfen Roblox sunucusunda bekleyin.';
  if (status === 'delivered') statusText = '✅ Sipariş başarıyla teslim edildi! İyi oyunlar dileriz! 👑';
  if (status === 'cancelled') statusText = '❌ Sipariş iptal edildi.';

  const systemMsg = {
    id: 'msg_status_' + Date.now(),
    orderId: id,
    senderId: 'system',
    senderName: 'CBBOSS Sistem',
    senderEmail: 'system@cbboss.com',
    senderRole: 'system',
    text: statusText,
    timestamp: new Date().toISOString()
  };
  chats[id].push(systemMsg);
  writeData(CHATS_FILE, chats);

  broadcastEvent('ORDER_UPDATED', orders[index]);
  broadcastEvent('CHAT_MESSAGE', { orderId: id, message: systemMsg });

  res.json(orders[index]);
});

// GET Orders
app.get('/api/orders', (req, res) => {
  const adminToken = req.headers.authorization?.replace('Bearer ', '');
  const userEmail = req.query.email as string;

  const orders = readData(ORDERS_FILE, []);

  if (adminToken === 'cbboss_admin_secret_token_2026') {
    return res.json(orders);
  }

  if (userEmail) {
    const userOrders = orders.filter((o: any) => o.userEmail?.toLowerCase() === userEmail.toLowerCase());
    return res.json(userOrders);
  }

  res.json([]);
});

// GET Chat Rooms (List of active chats)
app.get('/api/chats', (req, res) => {
  const adminToken = req.headers.authorization?.replace('Bearer ', '');
  const userEmail = req.query.email as string;

  const orders = readData(ORDERS_FILE, []);
  const chats = readData<Record<string, any[]>>(CHATS_FILE, {});

  const rooms = orders.map((order: any) => {
    const msgs = chats[order.id] || [];
    const lastMsg = msgs[msgs.length - 1];
    return {
      orderId: order.id,
      orderNumber: order.orderNumber,
      userId: order.userId,
      userName: order.userName,
      userEmail: order.userEmail,
      robloxUsername: order.robloxUsername,
      lastMessage: lastMsg ? lastMsg.text : 'Sohbet başladı...',
      lastMessageTime: lastMsg ? lastMsg.timestamp : order.createdAt,
      unreadCountAdmin: 0,
      unreadCountUser: 0,
      orderStatus: order.status,
      itemsSummary: order.items.map((it: any) => `${it.quantity}x ${it.item.title}`).join(', '),
      totalRobux: order.totalRobux
    };
  });

  if (adminToken === 'cbboss_admin_secret_token_2026') {
    return res.json(rooms);
  }

  if (userEmail) {
    const userRooms = rooms.filter((r: any) => r.userEmail?.toLowerCase() === userEmail.toLowerCase());
    return res.json(userRooms);
  }

  res.json(rooms.slice(0, 10));
});

// GET Messages for a specific order chat
app.get('/api/chats/:orderId/messages', (req, res) => {
  const { orderId } = req.params;
  const chats = readData<Record<string, any[]>>(CHATS_FILE, {});
  const messages = chats[orderId] || [];
  res.json(messages);
});

// POST Send Message
app.post('/api/chats/:orderId/messages', (req, res) => {
  const { orderId } = req.params;
  const { senderId, senderName, senderEmail, senderRole, text, robloxTradeInfo } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Mesaj boş olamaz.' });
  }

  const chats = readData<Record<string, any[]>>(CHATS_FILE, {});
  if (!chats[orderId]) {
    chats[orderId] = [];
  }

  const newMessage = {
    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    orderId,
    senderId: senderId || 'user',
    senderName: senderName || 'Kullanıcı',
    senderEmail: senderEmail || '',
    senderRole: senderRole || 'user',
    text: text.trim(),
    timestamp: new Date().toISOString(),
    isRead: false,
    robloxTradeInfo: robloxTradeInfo || null
  };

  chats[orderId].push(newMessage);
  writeData(CHATS_FILE, chats);

  broadcastEvent('CHAT_MESSAGE', { orderId, message: newMessage });
  res.status(201).json(newMessage);
});

// Vite middleware for development & static in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CBBOSS SHOP Server running on http://localhost:${PORT}`);
  });
}

startServer();
