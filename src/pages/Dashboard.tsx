import { useOrders } from '@/hooks/use-orders';
import { useAuth } from '@/contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { formatPrice } from '@/lib/format';
import { PageHero } from '@/components/common/PageHero';
import { Package, Heart, LogOut, User, ShoppingBag, Truck, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { updateProfile } from '@/services/commerce';
import { toast } from 'sonner';

export default function Dashboard() {
  const { profile, signOut, refreshProfile } = useAuth();
  const { data: orders } = useOrders();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');

  async function handleSave() {
    try {
      await updateProfile(profile!.id, { full_name: fullName, phone });
      await refreshProfile();
      toast.success('Profile updated');
      setEditing(false);
    } catch {
      toast.error('Could not update profile');
    }
  }

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  const statusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'shipped': return <Truck className="h-4 w-4 text-accent" />;
      case 'paid': return <Package className="h-4 w-4 text-accent" />;
      default: return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <>
      <PageHero title="My Account" breadcrumb="Account" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="space-y-2">
            <div className="p-5 rounded-2xl bg-secondary/30 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center font-display text-xl text-accent">
                  {profile?.full_name?.[0] ?? profile?.email?.[0] ?? 'U'}
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">{profile?.full_name ?? 'Member'}</p>
                  <p className="text-xs text-muted-foreground truncate">{profile?.email}</p>
                </div>
              </div>
            </div>
            <nav className="space-y-1">
              <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary/50 text-sm font-medium">
                <User className="h-4 w-4" /> Profile
              </Link>
              <Link to="/dashboard#orders" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/30 text-sm transition-colors">
                <Package className="h-4 w-4" /> Orders
              </Link>
              <Link to="/wishlist" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/30 text-sm transition-colors">
                <Heart className="h-4 w-4" /> Wishlist
              </Link>
              <Link to="/cart" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/30 text-sm transition-colors">
                <ShoppingBag className="h-4 w-4" /> Cart
              </Link>
              {profile?.role === 'admin' && (
                <Link to="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/30 text-sm transition-colors text-accent">
                  <Package className="h-4 w-4" /> Admin Panel
                </Link>
              )}
              <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/30 text-sm transition-colors text-destructive">
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </nav>
          </aside>

          {/* Main */}
          <div className="space-y-10">
            {/* Profile */}
            <div id="profile" className="p-6 rounded-2xl bg-secondary/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-medium">Profile Details</h3>
                {!editing && <button onClick={() => setEditing(true)} className="text-sm text-accent hover:underline">Edit</button>}
              </div>
              {editing ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1.5 block">Full Name</label>
                    <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="input" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1.5 block">Phone</label>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} className="input" />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleSave} className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm hover:bg-accent transition-colors">Save</button>
                    <button onClick={() => setEditing(false)} className="border border-border px-5 py-2.5 rounded-full text-sm hover:border-accent transition-colors">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Name</p>
                    <p className="font-medium">{profile?.full_name ?? '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Email</p>
                    <p className="font-medium">{profile?.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Phone</p>
                    <p className="font-medium">{profile?.phone ?? '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Role</p>
                    <p className="font-medium capitalize">{profile?.role}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Orders */}
            <div id="orders">
              <h3 className="font-display text-xl font-medium mb-4">Order History</h3>
              {!orders || orders.length === 0 ? (
                <div className="p-8 rounded-2xl bg-secondary/30 text-center">
                  <Package className="h-10 w-10 mx-auto text-muted-foreground/40 mb-3" />
                  <p className="text-sm text-muted-foreground">No orders yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 rounded-2xl bg-secondary/30"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div>
                          <p className="font-medium text-sm">{order.order_number}</p>
                          <p className="text-xs text-muted-foreground">{new Date(order.created_at).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {statusIcon(order.status)}
                          <span className="text-sm font-medium capitalize">{order.status}</span>
                        </div>
                        <span className="font-semibold">{formatPrice(order.total)}</span>
                      </div>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar">
                        {order.order_items?.map((item) => (
                          <div key={item.id} className="flex items-center gap-2 flex-shrink-0 text-xs">
                            {item.image_url && <img src={item.image_url} alt="" className="w-10 h-10 rounded-lg object-cover" />}
                            <span>{item.name} × {item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      {order.tracking_number && (
                        <p className="text-xs text-muted-foreground mt-3">Tracking: {order.tracking_number}</p>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
