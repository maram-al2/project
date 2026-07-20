import { supabase } from '@/lib/supabase';
import type { CartItem, WishlistItem, Order, OrderItem, Profile } from '@/types';
import { generateOrderNumber } from '@/lib/format';

// ---------- Profile ----------
export async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function updateProfile(userId: string, updates: Partial<Profile>): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId);
  if (error) throw error;
}

// ---------- Cart ----------
export async function fetchCart(): Promise<CartItem[]> {
  const { data, error } = await supabase
    .from('cart')
    .select('*, product:products(*, brand:brands(*), category:categories(*), product_images(*))')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function addToCart(productId: string, quantity = 1, color: string | null = null): Promise<void> {
  const { data: existing } = await supabase
    .from('cart')
    .select('id, quantity')
    .eq('product_id', productId)
    .eq('color', color)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from('cart')
      .update({ quantity: existing.quantity + quantity })
      .eq('id', existing.id);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from('cart')
      .insert({ product_id: productId, quantity, color });
    if (error) throw error;
  }
}

export async function updateCartItem(id: string, quantity: number): Promise<void> {
  const { error } = await supabase
    .from('cart')
    .update({ quantity })
    .eq('id', id);
  if (error) throw error;
}

export async function removeFromCart(id: string): Promise<void> {
  const { error } = await supabase
    .from('cart')
    .delete()
    .eq('id', id);
  if (error) throw error;
}

export async function clearCart(): Promise<void> {
  const { error } = await supabase
    .from('cart')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (error) throw error;
}

// ---------- Wishlist ----------
export async function fetchWishlist(): Promise<WishlistItem[]> {
  const { data, error } = await supabase
    .from('wishlist')
    .select('*, product:products(*, brand:brands(*), category:categories(*), product_images(*))')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function addToWishlist(productId: string): Promise<void> {
  const { error } = await supabase
    .from('wishlist')
    .insert({ product_id: productId });
  if (error && error.code !== '23505') throw error;
}

export async function removeFromWishlist(productId: string): Promise<void> {
  const { error } = await supabase
    .from('wishlist')
    .delete()
    .eq('product_id', productId);
  if (error) throw error;
}

export async function isInWishlist(productId: string): Promise<boolean> {
  const { data } = await supabase
    .from('wishlist')
    .select('id')
    .eq('product_id', productId)
    .maybeSingle();
  return !!data;
}

// ---------- Orders ----------
export interface CheckoutInput {
  items: { product_id: string; name: string; image_url: string | null; price: number; quantity: number; color: string | null }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon_code?: string | null;
  shipping_name: string;
  shipping_email: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_state: string;
  shipping_zip: string;
  shipping_country: string;
  notes?: string | null;
}

export async function placeOrder(input: CheckoutInput): Promise<Order | null> {
  const orderNumber = generateOrderNumber();
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      order_number: orderNumber,
      status: 'pending',
      subtotal: input.subtotal,
      discount: input.discount,
      shipping: input.shipping,
      total: input.total,
      coupon_code: input.coupon_code ?? null,
      shipping_name: input.shipping_name,
      shipping_email: input.shipping_email,
      shipping_phone: input.shipping_phone,
      shipping_address: input.shipping_address,
      shipping_city: input.shipping_city,
      shipping_state: input.shipping_state,
      shipping_zip: input.shipping_zip,
      shipping_country: input.shipping_country,
      notes: input.notes ?? null,
    })
    .select('*')
    .maybeSingle();
  if (orderError) throw orderError;
  if (!order) throw new Error('Order creation failed');

  const orderItems = input.items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    name: item.name,
    image_url: item.image_url,
    price: item.price,
    quantity: item.quantity,
    color: item.color,
  }));
  const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
  if (itemsError) throw itemsError;

  return order;
}

export async function fetchOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchOrder(id: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function fetchOrderByNumber(orderNumber: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('order_number', orderNumber)
    .maybeSingle();
  if (error) throw error;
  return data;
}
