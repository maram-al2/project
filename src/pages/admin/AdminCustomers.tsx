import { useAdminProfiles } from '@/hooks/use-admin';
import { formatPrice } from '@/lib/format';
import { Mail, Phone, Calendar } from 'lucide-react';

export default function AdminCustomers() {
  const { data: profiles, isLoading } = useAdminProfiles();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium">Customers</h1>
        <p className="text-sm text-muted-foreground mt-1">{profiles?.length ?? 0} customers</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profiles?.map((p) => (
            <div key={p.id} className="p-5 rounded-2xl bg-background border border-border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center font-display text-xl text-accent">
                  {p.full_name?.[0] ?? p.email[0]}
                </div>
                <div className="min-w-0">
                  <p className="font-medium truncate">{p.full_name ?? 'Unnamed'}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${p.role === 'admin' ? 'bg-accent/20 text-accent' : 'bg-secondary text-muted-foreground'}`}>
                    {p.role}
                  </span>
                </div>
              </div>
              <div className="space-y-1.5 text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> <span className="truncate">{p.email}</span></div>
                {p.phone && <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> {p.phone}</div>}
                <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5" /> {new Date(p.created_at).toLocaleDateString()}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
