import { useAdminReviews } from '@/hooks/use-admin';
import { adminUpdateReview, adminDeleteReview } from '@/services/admin';
import { useQueryClient } from '@tanstack/react-query';
import { Star, Check, X, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function AdminReviews() {
  const { data: reviews, isLoading } = useAdminReviews();
  const qc = useQueryClient();

  async function toggleApprove(id: string, current: boolean) {
    try {
      await adminUpdateReview(id, { approved: !current });
      qc.invalidateQueries({ queryKey: ['admin-reviews'] });
      toast.success(current ? 'Review unapproved' : 'Review approved');
    } catch {
      toast.error('Could not update review');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this review?')) return;
    try {
      await adminDeleteReview(id);
      qc.invalidateQueries({ queryKey: ['admin-reviews'] });
      toast.success('Review deleted');
    } catch {
      toast.error('Could not delete');
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium">Reviews</h1>
        <p className="text-sm text-muted-foreground mt-1">{reviews?.length ?? 0} reviews</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : reviews?.length === 0 ? (
        <div className="p-12 rounded-2xl bg-background border border-border text-center text-muted-foreground">No reviews yet.</div>
      ) : (
        <div className="space-y-3">
          {reviews?.map((r) => (
            <div key={r.id} className="p-5 rounded-2xl bg-background border border-border">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn('h-3.5 w-3.5', i < r.rating ? 'fill-accent text-accent' : 'text-muted-foreground/30')} />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${r.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {r.approved ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                  {r.title && <h4 className="font-medium mb-1">{r.title}</h4>}
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.body}</p>
                  {(r as any).product && (
                    <p className="text-xs text-muted-foreground mt-2">on {(r as any).product.name}</p>
                  )}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => toggleApprove(r.id, r.approved)} className="p-2 rounded-lg hover:bg-secondary transition-colors" title={r.approved ? 'Unapprove' : 'Approve'}>
                    {r.approved ? <X className="h-4 w-4" /> : <Check className="h-4 w-4 text-green-600" />}
                  </button>
                  <button onClick={() => handleDelete(r.id)} className="p-2 rounded-lg hover:bg-secondary transition-colors">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
