import type { MongoEntity } from "./common";

export type ProductType = string;

export type Subcategory = {
  _id?: string;
  subcategoryName: string;
  slug?: string;
};

export type Category = MongoEntity & {
  categoryName: string;
  slug: string;
  description: string;
  categoryType: "bags" | "shoes_accessories" | "general";
  subcategories: Subcategory[];
};

export type Product = MongoEntity & {
  productName: string;
  slug: string;
  sku: string;
  productType: ProductType;
  collectionName: string;
  collectionRef?: string;
  availabilityStatus?: "in_store" | "pre_order";
  material: string;
  description: string;
  careInstructions: string;
  dimensions: string;
  price: number;
  compareAtPrice: number | null;
  categories: Category[] | string[];
  quantity: number;
  color: string[];
  size: string[];
  shipping: boolean;
  isHandcrafted: boolean;
  isNewArrival: boolean;
  isBestseller: boolean;
  sold: number;
  attachments: string[];
  isFeatured: boolean;
  isActive: boolean;
};

export type ProductQueryParams = {
  productType?: string;
  category?: string;
  material?: string;
  collectionName?: string;
  featured?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  color?: string;
  size?: string;
  sort?: string;
};

export type ProductFilterOptions = {
  minPrice: number;
  maxPrice: number;
  colors: string[];
  sizes: string[];
  materials: string[];
  collections: string[];
  productTypes: string[];
};

export type Review = MongoEntity & {
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    avatar?: { url?: string };
  };
  product: string;
  review: string;
  rating: number;
};

