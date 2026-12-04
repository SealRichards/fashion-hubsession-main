import { apiClient } from "@/lib/apiClient";
import type {
  ApiDataResponse,
  ApiResponse,
  BlogPost,
  DeliveryFeeZone,
  FaqItem,
  GiftCardPurchasePayload,
  GiftCardResponse,
  InquiryPayload,
  NotificationItem,
} from "@/types";

export const storeRequests = {
  getFaqs: () =>
    apiClient.get<ApiDataResponse<FaqItem[]>>("/faqs", "Failed to load FAQs"),

  getDeliveryZones: () =>
    apiClient.get<ApiDataResponse<DeliveryFeeZone[]>>(
      "/delivery-fees",
      "Failed to load delivery fees",
    ),

  calculateDeliveryFee: (country: string, state: string) =>
    apiClient.get<ApiDataResponse<{ fee: number; estimatedDays: string }>>(
      `/delivery-fees/calculate?country=${encodeURIComponent(country)}&state=${encodeURIComponent(state)}`,
      "Failed to calculate delivery fee",
    ),

  validateDiscount: (code: string) =>
    apiClient.post<
      ApiDataResponse<{ discountCode: string; discountPercentage: number }>,
      { code: string }
    >("/discounts/validate", { code }, "Invalid or expired discount code"),

  submitInquiry: (payload: InquiryPayload) =>
    apiClient.post<ApiResponse, InquiryPayload>(
      "/inquiries/submit",
      payload,
      "Failed to send inquiry",
    ),

  subscribeNewsletter: (payload: { email: string; name?: string; source?: string }) =>
    apiClient.post<ApiResponse, { email: string; name?: string; source?: string }>(
      "/newsletter/subscribe",
      payload,
      "Failed to subscribe",
    ),

  purchaseGiftCard: (payload: GiftCardPurchasePayload) =>
    apiClient.post<ApiDataResponse<GiftCardResponse>, GiftCardPurchasePayload>(
      "/gift-cards/purchase",
      payload,
      "Failed to purchase gift card",
    ),

  getMyNotifications: () =>
    apiClient.get<ApiDataResponse<NotificationItem[]>>(
      "/notifications/get-all-notifications",
      "Failed to load notifications",
    ),

  markAllNotificationsRead: () =>
    apiClient.post<ApiDataResponse<NotificationItem[]>, Record<string, never>>(
      "/notifications/mark-as-read",
      {},
      "Failed to mark notifications read",
    ),

  getBlogs: (category?: string) =>
    apiClient.get<ApiDataResponse<BlogPost[]>>(
      category && category !== "All"
        ? `/blogs?category=${encodeURIComponent(category)}`
        : "/blogs",
      "Failed to load journal articles",
    ),

  getBlogBySlug: (slugOrId: string) =>
    apiClient.get<ApiDataResponse<BlogPost>>(
      `/blogs/${encodeURIComponent(slugOrId)}`,
      "Article not found",
    ),
};

