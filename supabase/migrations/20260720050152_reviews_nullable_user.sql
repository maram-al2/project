/*
# Make reviews.user_id nullable for seed data

Allows seeding customer reviews without a real auth user. The column
becomes nullable and the FK is dropped so seed reviews can carry a
null user_id. Authenticated users submitting reviews still get their
uid written by the client.
*/

ALTER TABLE public.reviews DROP CONSTRAINT IF EXISTS reviews_user_id_fkey;
ALTER TABLE public.reviews ALTER COLUMN user_id DROP NOT NULL;
