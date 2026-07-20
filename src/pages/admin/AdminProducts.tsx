import { useState } from 'react';
import { useAdminProducts } from '@/hooks/use-admin';
import { useCategories, useBrands } from '@/hooks/use-queries';
import { adminUpsertProduct, adminDeleteProduct, adminAddProductImage, adminDeleteProductImage } from '@/services/admin';
import { formatPrice, slugify } from '@/lib/format';
import { useQueryClient } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Pencil, Trash2, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '@/types';

const empty = {
  name: '', slug: '', description: '', brand_id: '', category_id: '', price: '', discount_price: '',
  stock: '', sku: '', is_new: false, is_best_seller: false, is_active: true, colors: '',
  frame_material: '', lens_material: '', uv_protection: true, polarized: false, gender: 'unisex',
};

export default function AdminProducts() {
  const { data: products, isLoading } = useAdminProducts();
  const { data: categories } = useCategories();
  const { data: brands } = useBrands();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<any>(empty);
  const [saving, setSaving] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  function openNew() {
    setEditing(null);
    setForm(empty);
    setOpen(true);
  }

  function openEdit(p: Product) {
    setEditing(p);
    setForm({
      name: p.name, slug: p.slug, description: p.description ?? '', brand_id: p.brand_id ?? '', category_id: p.category_id ?? '',
      price: String(p.price), discount_price: p.discount_price ? String(p.discount_price) : '', stock: String(p.stock),
      sku: p.sku ?? '', is_new: p.is_new, is_best_seller: p.is_best_seller, is_active: p.is_active,
      colors: p.colors.join(', '), frame_material: p.frame_material ?? '', lens_material: p.lens_material ?? '',
      uv_protection: p.uv_protection, polarized: p.polarized, gender: p.gender,
    });
    setOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        slug: form.slug || slugify(form.name),
        description: form.description || null,
        brand_id: form.brand_id || null,
        category_id: form.category_id || null,
        price: parseFloat(form.price) || 0,
        discount_price: form.discount_price ? parseFloat(form.discount_price) : null,
        stock: parseInt(form.stock) || 0,
        sku: form.sku || null,
        is_new: form.is_new,
        is_best_seller: form.is_best_seller,
        is_active: form.is_active,
        colors: form.colors ? form.colors.split(',').map((c: string) => c.trim()).filter(Boolean) : [],
        frame_material: form.frame_material || null,
        lens_material: form.lens_material || null,
        uv_protection: form.uv_protection,
        polarized: form.polarized,
        gender: form.gender,
      };
      const result = await adminUpsertProduct(editing ? { ...payload, id: editing.id } : payload);
      if (imageUrl && result?.id) {
        await adminAddProductImage(result.id, imageUrl);
      }
      qc.invalidateQueries({ queryKey: ['admin-products'] });
      qc.invalidateQueries({ queryKey: ['products'] });
      toast.success(editing ? 'Product updated' : 'Product created');
      setOpen(false);
      setImageUrl('');
    } catch (err: any) {
      toast.error(err?.message ?? 'Could not save product');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this product? This cannot be undone.')) return;
    try {
      await adminDeleteProduct(id);
      qc.invalidateQueries({ queryKey: ['admin-products'] });
      toast.success('Product deleted');
    } catch (err: any) {
      toast.error(err?.message ?? 'Could not delete');
    }
  }

  async function handleDeleteImage(imgId: string, productId: string) {
    try {
      await adminDeleteProductImage(imgId);
      qc.invalidateQueries({ queryKey: ['admin-products'] });
      toast.success('Image removed');
    } catch {
      toast.error('Could not remove image');
    }
  }

  async function handleAddImage(productId: string) {
    if (!imageUrl) return;
    try {
      await adminAddProductImage(productId, imageUrl);
      qc.invalidateQueries({ queryKey: ['admin-products'] });
      toast.success('Image added');
      setImageUrl('');
    } catch {
      toast.error('Could not add image');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium">Products</h1>
          <p className="text-sm text-muted-foreground mt-1">{products?.length ?? 0} products</p>
        </div>
        <Button onClick={openNew} className="rounded-full"><Plus className="h-4 w-4 mr-1" /> Add Product</Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : (
        <div className="rounded-2xl bg-background border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-muted-foreground uppercase tracking-wide border-b border-border bg-secondary/30">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Brand</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products?.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-secondary/20">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {p.product_images?.[0]?.image_url && (
                          <img src={p.product_images[0].image_url} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        )}
                        <div>
                          <p className="font-medium">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.brand?.name ?? '—'}</td>
                    <td className="px-4 py-3">
                      {p.discount_price ? (
                        <div>
                          <span className="text-accent font-medium">{formatPrice(p.discount_price)}</span>
                          <span className="text-xs text-muted-foreground line-through ml-1">{formatPrice(p.price)}</span>
                        </div>
                      ) : formatPrice(p.price)}
                    </td>
                    <td className="px-4 py-3">
                      <span className={p.stock < 10 ? 'text-destructive font-medium' : ''}>{p.stock}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${p.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                        {p.is_active ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => openEdit(p)} className="p-2 hover:text-accent transition-colors"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 hover:text-destructive transition-colors"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit/Create dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Product' : 'New Product'}</DialogTitle>
          </DialogHeader>
          <div className="grid sm:grid-cols-2 gap-4 py-2">
            <Field label="Name"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Slug (auto)"><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder={slugify(form.name)} /></Field>
            <Field label="Brand">
              <Select value={form.brand_id} onValueChange={(v) => setForm({ ...form, brand_id: v })}>
                <SelectTrigger><SelectValue placeholder="Select brand" /></SelectTrigger>
                <SelectContent>{brands?.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Category">
              <Select value={form.category_id} onValueChange={(v) => setForm({ ...form, category_id: v })}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>{categories?.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Price ($)"><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></Field>
            <Field label="Discount Price ($)"><Input type="number" value={form.discount_price} onChange={(e) => setForm({ ...form, discount_price: e.target.value })} /></Field>
            <Field label="Stock"><Input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></Field>
            <Field label="SKU"><Input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} /></Field>
            <Field label="Colors (comma-separated)"><Input value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} placeholder="Black, Gold" /></Field>
            <Field label="Gender">
              <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="unisex">Unisex</SelectItem>
                  <SelectItem value="men">Men</SelectItem>
                  <SelectItem value="women">Women</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Frame Material"><Input value={form.frame_material} onChange={(e) => setForm({ ...form, frame_material: e.target.value })} /></Field>
            <Field label="Lens Material"><Input value={form.lens_material} onChange={(e) => setForm({ ...form, lens_material: e.target.value })} /></Field>
            <div className="sm:col-span-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="mt-1.5" />
            </div>
            <div className="flex items-center gap-6 pt-2">
              <Toggle label="New" checked={form.is_new} onChange={(v) => setForm({ ...form, is_new: v })} />
              <Toggle label="Best Seller" checked={form.is_best_seller} onChange={(v) => setForm({ ...form, is_best_seller: v })} />
              <Toggle label="Active" checked={form.is_active} onChange={(v) => setForm({ ...form, is_active: v })} />
              <Toggle label="Polarized" checked={form.polarized} onChange={(v) => setForm({ ...form, polarized: v })} />
            </div>
          </div>

          {/* Images */}
          {editing && (
            <div className="space-y-3 pt-4 border-t border-border">
              <Label>Product Images</Label>
              <div className="flex gap-2 flex-wrap">
                {editing.product_images?.map((img) => (
                  <div key={img.id} className="relative w-20 h-20 rounded-lg overflow-hidden group">
                    <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                    <button onClick={() => handleDeleteImage(img.id, editing.id)} className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Image URL" />
                <Button type="button" variant="outline" onClick={() => handleAddImage(editing.id)}>Add</Button>
              </div>
            </div>
          )}
          {!editing && (
            <div className="pt-4 border-t border-border">
              <Label>Image URL (optional)</Label>
              <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." className="mt-1.5" />
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : null}
              {editing ? 'Save Changes' : 'Create Product'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center gap-2">
      <Switch checked={checked} onCheckedChange={onChange} />
      <Label className="text-sm font-normal">{label}</Label>
    </div>
  );
}
