import { useState } from 'react';
import { useBrands } from '@/hooks/use-queries';
import { adminUpsertBrand, adminDeleteBrand } from '@/services/admin';
import { useQueryClient } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { slugify } from '@/lib/format';
import type { Brand } from '@/types';

export default function AdminBrands() {
  const { data: brands, isLoading } = useBrands();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Brand | null>(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '', logo_url: '' });
  const [saving, setSaving] = useState(false);

  function openNew() { setEditing(null); setForm({ name: '', slug: '', description: '', logo_url: '' }); setOpen(true); }
  function openEdit(b: Brand) { setEditing(b); setForm({ name: b.name, slug: b.slug, description: b.description ?? '', logo_url: b.logo_url ?? '' }); setOpen(true); }

  async function handleSave() {
    setSaving(true);
    try {
      const payload = { name: form.name, slug: form.slug || slugify(form.name), description: form.description || null, logo_url: form.logo_url || null };
      await adminUpsertBrand(editing ? { ...payload, id: editing.id } : payload);
      qc.invalidateQueries({ queryKey: ['brands'] });
      toast.success(editing ? 'Brand updated' : 'Brand created');
      setOpen(false);
    } catch (err: any) {
      toast.error(err?.message ?? 'Could not save');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this brand?')) return;
    try {
      await adminDeleteBrand(id);
      qc.invalidateQueries({ queryKey: ['brands'] });
      toast.success('Brand deleted');
    } catch (err: any) {
      toast.error(err?.message ?? 'Could not delete');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium">Brands</h1>
          <p className="text-sm text-muted-foreground mt-1">{brands?.length ?? 0} brands</p>
        </div>
        <Button onClick={openNew} className="rounded-full"><Plus className="h-4 w-4 mr-1" /> Add Brand</Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {brands?.map((b) => (
            <div key={b.id} className="p-5 rounded-2xl bg-background border border-border">
              <div className="flex items-start gap-3">
                {b.logo_url ? (
                  <img src={b.logo_url} alt="" className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center font-display text-2xl text-accent">{b.name[0]}</div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium">{b.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{b.description}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" onClick={() => openEdit(b)}><Pencil className="h-3.5 w-3.5 mr-1" /> Edit</Button>
                <Button size="sm" variant="ghost" onClick={() => handleDelete(b.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? 'Edit Brand' : 'New Brand'}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5" /></div>
            <div><Label>Slug (auto)</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder={slugify(form.name)} className="mt-1.5" /></div>
            <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="mt-1.5" /></div>
            <div><Label>Logo URL</Label><Input value={form.logo_url} onChange={(e) => setForm({ ...form, logo_url: e.target.value })} placeholder="https://..." className="mt-1.5" /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving}>{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : editing ? 'Save' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
