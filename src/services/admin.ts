import { supabase } from '@/lib/supabase';
import type { Product, Category, Brand, Order, Review, Coupon, HomepageSection, SiteSettings, Profile } from '@/types';

// ---------- Admin Products ----------
export async function adminFetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, brand:brands(*), category:categories(*), product_images(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminUpsertProduct(p: Partial<Product> & { id?: string }): Promise<Product | null> {
  const { id, ...rest } = p;
  if (id) {
    const { data, error } = await supabase.from('products').update(rest).eq('id', id).select('*').maybeSingle();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('products').insert(rest).select('*').maybeSingle();
  if (error) throw error;
  return data;
}

export async function adminDeleteProduct(id: string): Promise<void> {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
}

export async function adminAddProductImage(productId: string, imageUrl: string, altText?: string): Promise<void> {
  const { error } = await supabase.from('product_images').insert({ product_id: productId, image_url: imageUrl, alt_text: altText });
  if (error) throw error;
}

export async function adminDeleteProductImage(id: string): Promise<void> {
  const { error } = await supabase.from('product_images').delete().eq('id', id);
  if (error) throw error;
}

// ---------- Admin Categories ----------
export async function adminUpsertCategory(c: Partial<Category> & { id?: string }): Promise<Category | null> {
  const { id, ...rest } = c;
  if (id) {
    const { data, error } = await supabase.from('categories').update(rest).eq('id', id).select('*').maybeSingle();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('categories').insert(rest).select('*').maybeSingle();
  if (error) throw error;
  return data;
}

export async function adminDeleteCategory(id: string): Promise<void> {
  const { error } = await supabase.from('categories').delete().eq('id', id);
  if (error) throw error;
}

// ---------- Admin Brands ----------
export async function adminUpsertBrand(b: Partial<Brand> & { id?: string }): Promise<Brand | null> {
  const { id, ...rest } = b;
  if (id) {
    const { data, error } = await supabase.from('brands').update(rest).eq('id', id).select('*').maybeSingle();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('brands').insert(rest).select('*').maybeSingle();
  if (error) throw error;
  return data;
}

export async function adminDeleteBrand(id: string): Promise<void> {
  const { error } = await supabase.from('brands').delete().eq('id', id);
  if (error) throw error;
}

// ---------- Admin Orders ----------
export async function adminFetchOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminUpdateOrderStatus(id: string, status: string, trackingNumber?: string): Promise<void> {
  const updates: any = { status };
  if (trackingNumber !== undefined) updates.tracking_number = trackingNumber;
  const { error } = await supabase.from('orders').update(updates).eq('id', id);
  if (error) throw error;
}

// ---------- Admin Customers ----------
export async function adminFetchProfiles(): Promise<Profile[]> {
  const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

// ---------- Admin Reviews ----------
export async function adminFetchReviews(): Promise<(Review & { product?: Product })[]> {
  const { data, error } = await supabase
    .from('reviews')
    .select('*, product:products(name, slug)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminUpdateReview(id: string, updates: Partial<Review>): Promise<void> {
  const { error } = await supabase.from('reviews').update(updates).eq('id', id);
  if (error) throw error;
}

export async function adminDeleteReview(id: string): Promise<void> {
  const { error } = await supabase.from('reviews').delete().eq('id', id);
  if (error) throw error;
}

// ---------- Admin Coupons ----------
export async function adminFetchCoupons(): Promise<Coupon[]> {
  const { data, error } = await supabase.from('coupons').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminUpsertCoupon(c: Partial<Coupon> & { id?: string }): Promise<Coupon | null> {
  const { id, ...rest } = c;
  if (id) {
    const { data, error } = await supabase.from('coupons').update(rest).eq('id', id).select('*').maybeSingle();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('coupons').insert(rest).select('*').maybeSingle();
  if (error) throw error;
  return data;
}

export async function adminDeleteCoupon(id: string): Promise<void> {
  const { error } = await supabase.from('coupons').delete().eq('id', id);
  if (error) throw error;
}

// ---------- Admin Homepage ----------
export async function adminFetchHomepageSections(): Promise<HomepageSection[]> {
  const { data, error } = await supabase.from('homepage_sections').select('*').order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function adminUpdateHomepageSection(id: string, updates: Partial<HomepageSection>): Promise<void> {
  const { error } = await supabase.from('homepage_sections').update({ ...updates, updated_at: new Date().toISOString() }).eq('id', id);
  if (error) throw error;
}

// ---------- Admin Settings ----------
export async function adminUpdateSettings(updates: Partial<SiteSettings>): Promise<void> {
  const { error } = await supabase.from('site_settings').update({ ...updates, updated_at: new Date().toISOString() }).eq('id', 1);
  if (error) throw error;
}

// ---------- Admin Newsletter ----------
export async function adminFetchNewsletter() {
  const { data, error } = await supabase.from('newsletter').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

// ---------- Admin Contact Messages ----------
export async function adminFetchContactMessages() {
  const { data, error } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}
