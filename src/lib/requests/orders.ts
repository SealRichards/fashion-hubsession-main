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
};

