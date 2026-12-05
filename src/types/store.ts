import type { MongoEntity } from "./common";

export type FaqItem = MongoEntity & {
  question: string;
  answer: string;
  category: string;
  order: number;
  isActive: boolean;
};

export type DeliveryFeeZone = MongoEntity & {
  country: string;
  states: {
    state: string;
    fee: number;
    estimatedDays: string;
  }[];
};

export type InquiryPayload = {
  fullName: string;
  email: string;
  phone?: string;
  whatsappNumber?: string;
  inquiryType:
    | "general"
    | "custom_order"
    | "wholesale"
    | "order_support"
    | "styling"
    | "other";
  subject?: string;
  message: string;
};

export type GiftCardPurchasePayload = {
  amount: number;
  currency?: string;
  cardType: "digital" | "physical";
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  senderEmail: string;
  message?: string;
  deliveryDate?: string;
  paymentMethod: "paystack";
  callbackUrl?: string;
};

export type GiftCardTier = MongoEntity & {
  amount: number;
  label: string;
  isActive: boolean;
};

export type UserGiftCard = MongoEntity & {
  code: string;
  amount: number;
  balance: number;
  currency: string;
  cardType: "digital" | "physical";
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  senderEmail: string;
  message: string;
  deliveryDate: string;
  status: "pending" | "active" | "redeemed" | "expired" | "cancelled";
  paymentStatus: "pending" | "completed";
  paystackReference?: string;
};

export type UserTransaction = {
  _id: string;
  kind: "order" | "gift_card";
  reference: string;
  description: string;
  amount: number;
  paidAmount: number;
  giftCardAmount: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: string;
  createdAt: string;
};

export type CollectionItem = MongoEntity & {
  name: string;
  slug: string;
  description: string;
  isActive: boolean;
};

export type ProductTypeItem = MongoEntity & {
  name: string;
  slug: string;
  isActive: boolean;
};

export type GiftCardResponse = {
  giftCard: {
    _id: string;
    code: string;
    amount: number;
    currency: string;
    cardType: "digital" | "physical";
    recipientName: string;
    status: string;
  };
  payment: {
    authorizationUrl?: string | null;
    status: string;
  } | null;
};

export type NotificationItem = MongoEntity & {
  title: string;
  description: string;
  type: string;
  onClick: string;
  read: boolean;
};

export type BlogPost = MongoEntity & {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  authorName: string;
  authorRole: string;
  readTime: string;
  tags: string[];
  published: boolean;
  featured: boolean;
  publishedAt: string;
};

export type CartItem = {
  id: string;
  productName: string;
  subtitle?: string;
  price: number;
  quantity: number;
  image: string;
  color?: string;
  size?: string;
  isGiftCard?: boolean;
};

