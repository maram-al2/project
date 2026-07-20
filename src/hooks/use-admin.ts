import { useQuery } from '@tanstack/react-query';
import { adminFetchProducts, adminFetchOrders, adminFetchProfiles, adminFetchReviews, adminFetchCoupons, adminFetchNewsletter, adminFetchContactMessages } from '@/services/admin';

export function useAdminProducts() {
  return useQuery({ queryKey: ['admin-products'], queryFn: adminFetchProducts });
}
export function useAdminOrders() {
  return useQuery({ queryKey: ['admin-orders'], queryFn: adminFetchOrders });
}
export function useAdminProfiles() {
  return useQuery({ queryKey: ['admin-profiles'], queryFn: adminFetchProfiles });
}
export function useAdminReviews() {
  return useQuery({ queryKey: ['admin-reviews'], queryFn: adminFetchReviews });
}
export function useAdminCoupons() {
  return useQuery({ queryKey: ['admin-coupons'], queryFn: adminFetchCoupons });
}
export function useAdminNewsletter() {
  return useQuery({ queryKey: ['admin-newsletter'], queryFn: adminFetchNewsletter });
}
export function useAdminMessages() {
  return useQuery({ queryKey: ['admin-messages'], queryFn: adminFetchContactMessages });
}
