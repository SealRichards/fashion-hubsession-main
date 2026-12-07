"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authRequests, orderRequests, productRequests, storeRequests } from "@/lib/requests";
import { clearAuth, getAuthToken, setAuthToken } from "@/utils/auth";
import { toast } from "sonner";
import type {
  ChangePasswordPayload,
  CreateOrderPayload,
  DeliveryFeeZone,
  ForgotPasswordPayload,
  GiftCardPurchasePayload,
  InquiryPayload,
  LoginPayload,
  ProductQueryParams,
  RegisterPayload,
  ResetPasswordPayload,
  UpdateProfilePayload,
  VerifyEmailPayload,
} from "@/types";

export const AUTH_KEY = ["fh-user"] as const;

export const useLoggedInUser = () =>
  useQuery({
    queryKey: AUTH_KEY,
    queryFn: async () => {
      const token = await getAuthToken();
      if (!token) return null;
      return (await authRequests.getLoggedInUser()).data;
    },
    retry: false,
  });

export const useRegisterUser = () =>
  useMutation({
    mutationFn: (payload: RegisterPayload) => authRequests.register(payload),
    onSuccess: (res) => toast.success(res.message),
  });

export const useVerifyEmail = () =>
  useMutation({
    mutationFn: (payload: VerifyEmailPayload) => authRequests.verifyEmail(payload),
    onSuccess: (res) => toast.success(res.message),
  });

export const useResendOtp = () =>
  useMutation({
    mutationFn: (email: string) => authRequests.resendOtp(email),
    onSuccess: (res) => toast.success(res.message),
  });

export const useLoginUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: LoginPayload) => authRequests.login(payload),
    onSuccess: async (res) => {
      if (res.data) setAuthToken(res.data);
      await qc.invalidateQueries({ queryKey: AUTH_KEY });
      await qc.refetchQueries({ queryKey: AUTH_KEY });
      toast.success("Welcome back to Fashion Hubsession!");
    },
  });
};

export const useForgotPassword = () =>
  useMutation({
    mutationFn: (payload: ForgotPasswordPayload) => authRequests.forgotPassword(payload),
    onSuccess: (res) => toast.success(res.message),
  });

export const useResetPassword = () =>
  useMutation({
    mutationFn: (payload: ResetPasswordPayload) => authRequests.resetPassword(payload),
    onSuccess: (res) => toast.success(res.message),
  });

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => authRequests.updateProfile(payload),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: AUTH_KEY });
      toast.success(res.message || "Profile updated");
    },
  });
};

export const useChangePassword = () =>
  useMutation({
    mutationFn: (payload: ChangePasswordPayload) => authRequests.changePassword(payload),
    onSuccess: (res) => toast.success(res.message),
  });

export const useLogoutUser = () => {
  const qc = useQueryClient();
  return () => {
    clearAuth();
    qc.clear();
    if (typeof window !== "undefined") window.location.href = "/login";
  };
};

// Products & Categories
export const useProducts = (params: ProductQueryParams = {}) =>
  useQuery({
    queryKey: ["fh-products", params],
    queryFn: async () => (await productRequests.getAllProducts(params)).data,
  });

export const useProductDetail = (id: string) =>
  useQuery({
    queryKey: ["fh-product", id],
    queryFn: async () => (await productRequests.getProductById(id)).data,
    enabled: Boolean(id),
  });

export const useCategories = () =>
  useQuery({
    queryKey: ["fh-categories"],
    queryFn: async () => (await productRequests.getCategories()).data,
  });

export const useWishlist = () =>
  useQuery({
    queryKey: ["fh-wishlist"],
    queryFn: async () => {
      const token = await getAuthToken();
      if (!token) return { products: [] };
      return (await productRequests.getWishlist()).data;
    },
  });

export const useToggleWishlist = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (productId: string) => productRequests.toggleWishlist(productId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fh-wishlist"] });
      toast.success("Wishlist updated");
    },
  });
};

export const useProductReviews = (productId: string) =>
  useQuery({
    queryKey: ["fh-reviews", productId],
    queryFn: async () => (await productRequests.getReviews(productId)).data,
    enabled: Boolean(productId),
  });

export const useAddReview = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { productId: string; rating: number; review: string }) =>
      productRequests.addReview(payload),
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["fh-reviews", vars.productId] });
      toast.success("Thank you for your review!");
    },
  });
};

// Orders & Tracking
export const useCreateOrder = () =>
  useMutation({
    mutationFn: (payload: CreateOrderPayload) => orderRequests.createOrder(payload),
  });

export const useMyOrders = () =>
  useQuery({
    queryKey: ["fh-my-orders"],
    queryFn: async () => (await orderRequests.getMyOrders()).data,
  });

export const useTrackOrder = (orderId: string) =>
  useQuery({
    queryKey: ["fh-track-order", orderId],
    queryFn: async () => (await orderRequests.trackOrderById(orderId)).data,
    enabled: Boolean(orderId.trim()),
    retry: false,
  });

// Storefront Helpers (FAQs, Delivery Fees, Inquiries, Newsletter, Gift Cards, Notifications)
export const useFaqs = () =>
  useQuery({
    queryKey: ["fh-faqs"],
    queryFn: async () => (await storeRequests.getFaqs()).data,
  });

function mergeDeliveryZones(zones: DeliveryFeeZone[] = []): DeliveryFeeZone[] {
  const countryMap = new Map<string, DeliveryFeeZone>();

  for (const zone of zones) {
    const countryKey = (zone.country || "").trim().toLowerCase();
    if (!countryKey) continue;

    const existing = countryMap.get(countryKey);
    const stateMap = new Map<string, DeliveryFeeZone["states"][number]>();

    for (const st of [...(existing?.states || []), ...(zone.states || [])]) {
      const stateKey = (st.state || "").trim().toLowerCase();
      if (!stateKey) continue;
      stateMap.set(stateKey, {
        ...st,
        state: stateKey,
      });
    }

    if (!existing) {
      countryMap.set(countryKey, {
        ...zone,
        country: countryKey,
        states: Array.from(stateMap.values()),
      });
    } else {
      existing.states = Array.from(stateMap.values());
    }
  }

  return Array.from(countryMap.values());
}

export const useDeliveryZones = () =>
  useQuery({
    queryKey: ["fh-delivery-zones"],
    queryFn: async () =>
      mergeDeliveryZones((await storeRequests.getDeliveryZones()).data),
  });

export const useSubmitInquiry = () =>
  useMutation({
    mutationFn: (payload: InquiryPayload) => storeRequests.submitInquiry(payload),
    onSuccess: (res) => toast.success(res.message),
  });

export const useSubscribeNewsletter = () =>
  useMutation({
    mutationFn: (payload: { email: string; name?: string; source?: string }) =>
      storeRequests.subscribeNewsletter(payload),
    onSuccess: (res) => toast.success(res.message),
  });

export const usePurchaseGiftCard = () =>
  useMutation({
    mutationFn: (payload: GiftCardPurchasePayload) =>
      storeRequests.purchaseGiftCard(payload),
    onSuccess: (res) => toast.success(res.message),
  });

export const useGiftCardTiers = () =>
  useQuery({
    queryKey: ["fh-gift-card-tiers"],
    queryFn: async () => (await storeRequests.getGiftCardTiers()).data,
  });

export const useMyGiftCards = () =>
  useQuery({
    queryKey: ["fh-my-gift-cards"],
    queryFn: async () => (await storeRequests.getMyGiftCards()).data,
  });

export const useMyTransactions = () =>
  useQuery({
    queryKey: ["fh-my-transactions"],
    queryFn: async () => (await storeRequests.getMyTransactions()).data,
  });

export const useCollections = () =>
  useQuery({
    queryKey: ["fh-collections"],
    queryFn: async () => (await storeRequests.getCollections()).data,
  });

export const useProductTypes = () =>
  useQuery({
    queryKey: ["fh-product-types"],
    queryFn: async () => (await storeRequests.getProductTypes()).data,
  });

export const useProductFilterOptions = (productType?: string) =>
  useQuery({
    queryKey: ["fh-product-filter-options", productType || "all"],
    queryFn: async () => (await productRequests.getFilterOptions(productType)).data,
  });

export const useMyNotifications = () =>
  useQuery({
    queryKey: ["fh-notifications"],
    queryFn: async () => (await storeRequests.getMyNotifications()).data,
  });

export const useMarkAllNotificationsRead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => storeRequests.markAllNotificationsRead(),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fh-notifications"] });
      toast.success("All alerts marked as read");
    },
  });
};

export const useDeleteNotification = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => storeRequests.deleteNotification(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fh-notifications"] });
      toast.success("Alert deleted");
    },
  });
};

export const useDeleteAllNotifications = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => storeRequests.deleteAllNotifications(),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fh-notifications"] });
      toast.success("All alerts cleared");
    },
  });
};

// Editorial Blog
export const useBlogs = (category?: string) =>
  useQuery({
    queryKey: ["fh-blogs", category || "All"],
    queryFn: async () => (await storeRequests.getBlogs(category)).data,
  });

export const useBlogBySlug = (slugOrId: string) =>
  useQuery({
    queryKey: ["fh-blog", slugOrId],
    queryFn: async () => (await storeRequests.getBlogBySlug(slugOrId)).data,
    enabled: Boolean(slugOrId),
  });

