import { apiClient } from "@/lib/apiClient";
import type {
  ApiDataResponse,
  ApiResponse,
  Category,
  Product,
  ProductFilterOptions,
  ProductQueryParams,
  Review,
} from "@/types";

export const productRequests = {
  getAllProducts: (params: ProductQueryParams = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== "" && v !== "all") {
        query.set(k, String(v));
      }
    });
    const qs = query.toString();
    return apiClient.get<ApiDataResponse<Product[]>>(
      `/products/get-all-products${qs ? `?${qs}` : ""}`,
      "Failed to load products",
    );
  },

  getFilterOptions: (productType?: string) => {
    const qs = productType && productType !== "all" ? `?productType=${productType}` : "";
    return apiClient.get<ApiDataResponse<ProductFilterOptions>>(
      `/products/filter-options${qs}`,
      "Failed to load filter options",
    );
  },

  getProductById: (id: string) =>
    apiClient.get<ApiDataResponse<Product>>(
      `/products/get-product/${id}`,
      "Product not found",
    ),

  getCategories: () =>
    apiClient.get<ApiDataResponse<Category[]>>(
      "/categories/get-all-categories",
      "Failed to load categories",
    ),

  getReviews: (productId: string) =>
    apiClient.get<ApiDataResponse<Review[]>>(
      `/users/get-reviews?productId=${productId}`,
      "Failed to load reviews",
    ),

  addReview: (payload: { productId: string; rating: number; review: string }) =>
    apiClient.post<ApiResponse, { productId: string; rating: number; review: string }>(
      "/users/add-review",
      payload,
      "Failed to submit review",
    ),

  getWishlist: () =>
    apiClient.get<ApiDataResponse<{ products: Product[] }>>(
      "/wishlists",
      "Failed to load wishlist",
    ),

  toggleWishlist: (productId: string) =>
    apiClient.post<ApiDataResponse<{ products: Product[] }>, { productId: string }>(
      "/wishlists/toggle",
      { productId },
      "Failed to update wishlist",
    ),
};

