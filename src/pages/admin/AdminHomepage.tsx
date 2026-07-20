import { useState, useEffect } from 'react';
import { useHomepageSections } from '@/hooks/use-queries';
import { adminFetchHomepageSections, adminUpdateHomepageSection } from '@/services/admin';
import { useQueryClient } from '@tanstack/react-query';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import type { HomepageSection } from '@/types';

export default function AdminHomepage() {
  const { data: sections, isLoading } = useHomepageSections();
  const qc = useQueryClient();
  const [localSections, setLocalSections] = useState<HomepageSection[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    if (sections) setLocalSections(sections);
  }, [sections]);

  function updateLocal(id: string, updates: Partial<HomepageSection>) {
    setLocalSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  }

  async function saveSection(s: HomepageSection) {
    setSavingId(s.id);
    try {
      await adminUpdateHomepageSection(s.id, { title: s.title, subtitle: s.subtitle, visible: s.visible });
      qc.invalidateQueries({ queryKey: ['homepage-sections'] });
      toast.success('Section updated');
    } catch {
      toast.error('Could not save');
    } finally {
      setSavingId(null);
    }
  }

  if (isLoading) return <div className="text-center py-12 text-muted-foreground">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium">Homepage Sections</h1>
        <p className="text-sm text-muted-foreground mt-1">Toggle visibility and edit titles for homepage sections.</p>
      </div>

      <div className="space-y-4">
        {localSections.map((s) => (
          <div key={s.id} className="p-5 rounded-2xl bg-background border border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-medium">{s.section_key}</h3>
                <p className="text-xs text-muted-foreground">Order: {s.sort_order}</p>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={s.visible} onCheckedChange={(v) => updateLocal(s.id, { visible: v })} />
                <Label className="text-sm">{s.visible ? 'Visible' : 'Hidden'}</Label>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Title</Label>
                <Input value={s.title ?? ''} onChange={(e) => updateLocal(s.id, { title: e.target.value })} className="mt-1.5" />
              </div>
              <div>
                <Label>Subtitle</Label>
                <Input value={s.subtitle ?? ''} onChange={(e) => updateLocal(s.id, { subtitle: e.target.value })} className="mt-1.5" />
              </div>
            </div>
            <div className="mt-4">
              <button
                onClick={() => saveSection(s)}
                disabled={savingId === s.id}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm hover:bg-accent transition-colors disabled:opacity-50"
              >
                {savingId === s.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
