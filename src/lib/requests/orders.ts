import { apiClient } from "@/lib/apiClient";
import type {
  ApiDataResponse,
  CreateOrderPayload,
  CreateOrderResponse,
  Order,
  TrackedOrder,
} from "@/types";

export const orderRequests = {
  createOrder: (payload: CreateOrderPayload) =>
    apiClient.post<ApiDataResponse<CreateOrderResponse>, CreateOrderPayload>(
      "/order/create-order",
      payload,
      "Failed to create order",
    ),

  getMyOrders: () =>
    apiClient.get<ApiDataResponse<Order[]>>(
      "/order/get-user-orders",
      "Failed to load your orders",
    ),

  trackOrderById: (orderId: string) =>
    apiClient.get<ApiDataResponse<TrackedOrder>>(
      `/order/track/${encodeURIComponent(orderId.trim())}`,
      "Order not found",
    ),

  verifyPaystack: (reference: string) =>
    apiClient.get<ApiDataResponse<Order>>(
      `/payment/paystack/verify/${encodeURIComponent(reference)}`,
      "Failed to verify payment",
    ),

  initializePaystack: (payload: {
    orderId: string;
    callbackUrl?: string;
    forceNewReference?: boolean;
  }) =>
    apiClient.post<
      ApiDataResponse<{
        provider: string;
        status: string;
        reference: string;
        accessCode: string;
        authorizationUrl: string;
        amount: number;
        currency: string;
      }>,
      { orderId: string; callbackUrl?: string; forceNewReference?: boolean }
    >("/payment/paystack/initialize", payload, "Failed to initialize Paystack"),
};

