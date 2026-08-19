export type RarityType = 'Godly' | 'Secret' | 'Mythic' | 'Legendary' | 'Epic' | 'Rare';

export type CategoryType = 'all' | 'brainrots' | 'pets' | 'secret' | 'gamepass' | 'cash' | 'bundles';

export interface Item {
  id: string;
  title: string;
  category: CategoryType;
  priceRobux: number;
  priceTL: number;
  rarity: RarityType;
  stats: string;
  description: string;
  imageUrl: string;
  stock: number;
  isFeatured?: boolean;
  badgeText?: string;
  createdAt: string;
}

export interface CartItem {
  item: Item;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string;
  robloxUsername?: string;
  role: 'admin' | 'user';
  isAdmin: boolean;
}

export type OrderStatus = 'pending_payment' | 'paid_verified' | 'in_delivery' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userEmail: string;
  userName: string;
  robloxUsername: string;
  items: CartItem[];
  totalRobux: number;
  totalTL: number;
  status: OrderStatus;
  gamepassLink: string;
  createdAt: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  orderId: string;
  senderId: string;
  senderName: string;
  senderEmail: string;
  senderRole: 'admin' | 'user' | 'system';
  text: string;
  timestamp: string;
  isRead?: boolean;
  robloxTradeInfo?: {
    robloxUsername?: string;
    serverLink?: string;
    items?: string[];
  };
}

export interface ChatRoom {
  orderId: string;
  orderNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  robloxUsername: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCountAdmin: number;
  unreadCountUser: number;
  orderStatus: OrderStatus;
  itemsSummary: string;
  totalRobux: number;
}
