import { useQuery } from '@tanstack/react-query';
import {
  fetchCategories, fetchBrands, fetchProducts, fetchProductBySlug,
  fetchRelatedProducts, fetchProductReviews, fetchSiteSettings,
  fetchHomepageSections, fetchCategoryBySlug, fetchBrandBySlug,
  type ProductQuery,
} from '@/services/catalog';

export const queryKeys = {
  categories: ['categories'] as const,
  brands: ['brands'] as const,
  products: (q?: ProductQuery) => ['products', q ?? {}] as const,
  product: (slug: string) => ['product', slug] as const,
  related: (id: string) => ['related', id] as const,
  reviews: (productId: string) => ['reviews', productId] as const,
  settings: ['site-settings'] as const,
  homepage: ['homepage-sections'] as const,
  category: (slug: string) => ['category', slug] as const,
  brand: (slug: string) => ['brand', slug] as const,
};

export function useCategories() {
  return useQuery({ queryKey: queryKeys.categories, queryFn: fetchCategories });
}

export function useBrands() {
  return useQuery({ queryKey: queryKeys.brands, queryFn: fetchBrands });
}

export function useProducts(query: ProductQuery = {}) {
  return useQuery({ queryKey: queryKeys.products(query), queryFn: () => fetchProducts(query) });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: queryKeys.product(slug),
    queryFn: () => fetchProductBySlug(slug),
    enabled: !!slug,
  });
}

export function useRelatedProducts(productId: string, categoryId: string | null) {
  return useQuery({
    queryKey: queryKeys.related(productId),
    queryFn: () => fetchRelatedProducts(productId, categoryId),
    enabled: !!productId,
  });
}

export function useProductReviews(productId: string) {
  return useQuery({
    queryKey: queryKeys.reviews(productId),
    queryFn: () => fetchProductReviews(productId),
    enabled: !!productId,
  });
}

export function useSiteSettings() {
  return useQuery({ queryKey: queryKeys.settings, queryFn: fetchSiteSettings });
}

export function useHomepageSections() {
  return useQuery({ queryKey: queryKeys.homepage, queryFn: fetchHomepageSections });
}

export function useCategory(slug: string) {
  return useQuery({
    queryKey: queryKeys.category(slug),
    queryFn: () => fetchCategoryBySlug(slug),
    enabled: !!slug,
  });
}

export function useBrand(slug: string) {
  return useQuery({
    queryKey: queryKeys.brand(slug),
    queryFn: () => fetchBrandBySlug(slug),
    enabled: !!slug,
  });
}
