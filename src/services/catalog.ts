import { supabase } from '@/lib/supabase';
import type {
  Category, Brand, Product, ProductImage, Review, Coupon,
  SiteSettings, HomepageSection, NewsletterSubscriber, ContactMessage,
} from '@/types';

// ---------- Categories ----------
export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return data;
}

// ---------- Brands ----------
export async function fetchBrands(): Promise<Brand[]> {
  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .order('name', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchBrandBySlug(slug: string): Promise<Brand | null> {
  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return data;
}

// ---------- Products ----------
export interface ProductQuery {
  category?: string;
  brand?: string;
  search?: string;
  is_new?: boolean;
  is_best_seller?: boolean;
  on_sale?: boolean;
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'rating' | 'popular';
  limit?: number;
}

export async function fetchProducts(query: ProductQuery = {}): Promise<Product[]> {
  let q = supabase
    .from('products')
    .select('*, brand:brands(*), category:categories(*), product_images(*)')
    .eq('is_active', true);

  if (query.category) q = q.eq('category_id', query.category);
  if (query.brand) q = q.eq('brand_id', query.brand);
  if (query.is_new) q = q.eq('is_new', true);
  if (query.is_best_seller) q = q.eq('is_best_seller', true);
  if (query.search) {
    q = q.or(`name.ilike.%${query.search}%,description.ilike.%${query.search}%`);
  }
  if (query.on_sale) {
    q = q.not('discount_price', 'is', null);
  }

  switch (query.sort) {
    case 'price_asc': q = q.order('price', { ascending: true }); break;
    case 'price_desc': q = q.order('price', { ascending: false }); break;
    case 'rating': q = q.order('rating', { ascending: false }); break;
    case 'popular': q = q.order('review_count', { ascending: false }); break;
    default: q = q.order('created_at', { ascending: false });
  }

  if (query.limit) q = q.limit(query.limit);

  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*, brand:brands(*), category:categories(*), product_images(*)')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function fetchRelatedProducts(productId: string, categoryId: string | null, limit = 4): Promise<Product[]> {
  let q = supabase
    .from('products')
    .select('*, brand:brands(*), category:categories(*), product_images(*)')
    .eq('is_active', true)
    .neq('id', productId)
    .limit(limit);
  if (categoryId) q = q.eq('category_id', categoryId);
  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

// ---------- Reviews ----------
export async function fetchProductReviews(productId: string): Promise<Review[]> {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('product_id', productId)
    .eq('approved', true)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createReview(input: {
  product_id: string;
  user_id: string;
  rating: number;
  title?: string;
  body?: string;
}): Promise<Review | null> {
  const { data, error } = await supabase
    .from('reviews')
    .insert(input)
    .select('*')
    .maybeSingle();
  if (error) throw error;
  return data;
}

// ---------- Coupons ----------
export async function fetchCouponByCode(code: string): Promise<Coupon | null> {
  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .eq('code', code.toUpperCase())
    .eq('active', true)
    .maybeSingle();
  if (error) throw error;
  return data;
}

// ---------- Site Settings ----------
export async function fetchSiteSettings(): Promise<SiteSettings | null> {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

// ---------- Homepage Sections ----------
export async function fetchHomepageSections(): Promise<HomepageSection[]> {
  const { data, error } = await supabase
    .from('homepage_sections')
    .select('*')
    .eq('visible', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

// ---------- Newsletter ----------
export async function subscribeNewsletter(email: string): Promise<void> {
  const { error } = await supabase
    .from('newsletter')
    .insert({ email });
  if (error) throw error;
}

// ---------- Contact ----------
export async function submitContactMessage(input: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}): Promise<void> {
  const { error } = await supabase
    .from('contact_messages')
    .insert(input);
  if (error) throw error;
}
