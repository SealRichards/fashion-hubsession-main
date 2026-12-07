import type { MongoEntity } from "./common";

export type OrderStatus =
  | "Processing"
  | "Payment Confirmed"
  | "Handcrafting"
  | "On the way"
  | "Delivered"
  | "Cancelled";

export type OrderItem = {
  _id: string;
  productName: string;
  productType?: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
  attachments?: string[];
};

export type Order = MongoEntity & {
  products: OrderItem[];
  orderChannel: "online" | "whatsapp";
  paymentMethod:
    | "paystack"
    | "whatsapp"
    | "bank_transfer"
    | "manual"
    | "gift_card"
    | "gift_card_and_paystack";
  paymentStatus: "pending" | "completed" | "failed" | "refunded";
  currency: string;
  subtotal: number;
  deliveryFee: number;
  discountCode: string;
  discountAmount: number;
  giftCardCode?: string;
  giftCardAmount?: number;
  amount: number;
  paidAmount: number;
  customerName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  trackingNumber?: string;
  status: OrderStatus;
  transactionRef?: string;
  paystackAuthorizationUrl?: string;
};

export type TrackedOrder = {
  _id: string;
  shortId: string;
  status: OrderStatus;
  paymentStatus: string;
  orderChannel: string;
  trackingNumber: string;
  currency: string;
  amount: number;
  state: string;
  country: string;
  createdAt: string;
  updatedAt: string;
  products: {
    productName: string;
    quantity: number;
    color: string;
    size: string;
    attachments: string[];
  }[];
};

export type CreateOrderPayload = {
  products: {
    _id: string;
    quantity: number;
    color?: string;
    size?: string;
  }[];
  customerName: string;
  email: string;
  phone: string;
  whatsappNumber?: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
  additionalInfo?: string;
  discountCode?: string;
  giftCardCode?: string;
  paymentMethod: "paystack" | "whatsapp" | "gift_card";
  orderChannel: "online" | "whatsapp";
  callbackUrl?: string;
};

export type CreateOrderResponse = {
  order: Order;
  payment: {
    provider: string;
    status: string;
    reference?: string;
    authorizationUrl?: string | null;
    whatsappOrderUrl?: string | null;
  };
  whatsappOrderUrl: string | null;
};

