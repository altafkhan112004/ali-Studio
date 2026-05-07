import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Trash2, 
  MoreVertical, 
  Plus, 
  X, 
  Filter, 
  Download,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { 
  collection, 
  query, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc, 
  addDoc, 
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { cn } from '../lib/utils';
// removed date-fns import

type Booking = {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  location: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: any;
  userId: string;
};

export default function AdminPortal() {
  const { isAdmin, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdmin || authLoading) return;

    setLoading(true);
    setError(null);

    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    
    let isSubscribed = true;

    const unsubscribe = onSnapshot(q, {
      next: (snapshot) => {
        if (!isSubscribed) return;
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
        setBookings(data);
        setLoading(false);
        setError(null);
      },
      error: (err: any) => {
        if (!isSubscribed) return;
        console.error('Admin Fetch Error Details:', err);
        
        // Handle specific permission error
        if (err.code === 'permission-denied') {
          setError('Access Denied: You do not have administrative permissions to view bookings. If this is an error, please try logging out and back in.');
        } else {
          setError(`Firestore Error: ${err.message || 'Unknown error occurred'}`);
        }
        setLoading(false);
        // Important: we don't throw here to avoid internal assertion failures
      }
    });

    return () => {
      isSubscribed = false;
      unsubscribe();
    };
  }, [isAdmin, authLoading]);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'bookings', id), { status: newStatus });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `bookings/${id}`);
    }
  };

  const deleteBooking = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      await deleteDoc(doc(db, 'bookings', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `bookings/${id}`);
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.phone.includes(searchTerm) ||
                          b.service.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 animate-pulse uppercase tracking-widest text-xs">Verifying Credentials...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gold mx-auto mb-6" />
          <h1 className="text-3xl font-serif mb-4">Access Denied</h1>
          <p className="text-gray-400">You do not have permission to view this page.</p>
          <button onClick={() => window.dispatchEvent(new CustomEvent('changeView', { detail: 'main' }))} className="inline-block mt-8 text-gold border-b border-gold pb-1 uppercase tracking-widest text-sm">Return Home</button>
        </div>
      </div>
    );
  }

  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-black pt-24 pb-20 px-6">
      <div className="container mx-auto">
        {user && !user.emailVerified && (
          <div className="mb-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex items-center gap-4 text-yellow-500">
            <AlertCircle size={24} />
            <div>
              <p className="font-bold">Email Not Verified</p>
              <p className="text-sm opacity-80">Please check your inbox to verify your email. Some administrative features may be restricted until verified.</p>
            </div>
          </div>
        )}
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif flex items-center gap-4">
              <LayoutDashboard className="text-gold w-10 h-10" />
              Admin Portal
            </h1>
            <p className="text-gray-500 mt-2">Manage all studio bookings and client schedules</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-gold text-black font-bold uppercase tracking-widest px-6 py-4 rounded-xl hover:bg-gold-light transition-all shadow-[0_4px_20px_rgba(212,175,55,0.2)]"
          >
            <Plus size={20} />
            Add New Booking
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-4 text-red-500">
            <AlertCircle size={24} />
            <p>{error}</p>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Bookings', value: bookings.length, icon: Calendar, color: 'text-gold' },
            { label: 'Pending Requests', value: bookings.filter(b => b.status === 'pending').length, icon: Clock, color: 'text-yellow-500' },
            { label: 'Confirmed', value: bookings.filter(b => b.status === 'confirmed').length, icon: CheckCircle2, color: 'text-green-500' },
            { label: 'Completed', value: bookings.filter(b => b.status === 'completed').length, icon: CheckCircle2, color: 'text-blue-500' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-2xl flex items-center justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">{stat.label}</p>
                <p className="text-3xl font-serif text-white">{stat.value}</p>
              </div>
              <stat.icon className={cn("w-10 h-10 opacity-20", stat.color)} />
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="glass-card p-4 rounded-2xl flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name, phone or service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors text-white"
            />
          </div>
          <div className="flex gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold text-white appearance-none min-w-[150px]"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Table/List */}
        <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white/5 text-left">
                  <th className="p-6 text-xs uppercase tracking-widest text-gray-500 font-bold">Client</th>
                  <th className="p-6 text-xs uppercase tracking-widest text-gray-500 font-bold">Service</th>
                  <th className="p-6 text-xs uppercase tracking-widest text-gray-500 font-bold">Schedule</th>
                  <th className="p-6 text-xs uppercase tracking-widest text-gray-500 font-bold">Status</th>
                  <th className="p-6 text-xs uppercase tracking-widest text-gray-500 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {filteredBookings.length > 0 ? (
                    filteredBookings.map((booking) => (
                      <motion.tr 
                        key={booking.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-t border-white/5 hover:bg-white/5 transition-colors group"
                      >
                        <td className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold">
                              {booking.name[0]}
                            </div>
                            <div>
                              <p className="text-white font-bold">{booking.name}</p>
                              <p className="text-gray-500 text-xs">{booking.phone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-6">
                          <span className="text-sm border border-white/10 rounded-full px-4 py-1 bg-white/5 inline-block text-gray-300">
                            {booking.service}
                          </span>
                        </td>
                        <td className="p-6">
                          <div className="text-sm">
                            <p className="text-white">{booking.date}</p>
                            <p className="text-gray-500">{booking.time} • {booking.location}</p>
                          </div>
                        </td>
                        <td className="p-6">
                          <select
                            value={booking.status}
                            onChange={(e) => updateStatus(booking.id, e.target.value)}
                            className={cn(
                              "text-xs font-bold uppercase tracking-widest rounded-full px-4 py-1 bg-zinc-900 border focus:outline-none appearance-none",
                              booking.status === 'confirmed' ? "text-green-500 border-green-500/30" : 
                              booking.status === 'pending' ? "text-yellow-500 border-yellow-500/30" :
                              booking.status === 'completed' ? "text-blue-500 border-blue-500/30" :
                              "text-red-500 border-red-500/30"
                            )}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="p-6 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button 
                              onClick={() => deleteBooking(booking.id)}
                              className="text-gray-500 hover:text-red-500 p-2 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-gray-500">
                        {loading ? 'Refreshing bookings...' : 'No bookings found matching your filters.'}
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isAddModalOpen && (
          <AdminAddBookingModal 
            onClose={() => setIsAddModalOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function AdminAddBookingModal({ onClose }: { onClose: () => void }) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Wedding Photography',
    date: '',
    time: '',
    location: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        userId: user?.uid || 'admin_manual',
        status: 'confirmed',
        createdAt: serverTimestamp()
      });
      onClose();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'bookings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-8"
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-serif">Add Manual Booking</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white"><X /></button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <input
              required
              placeholder="Name"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold text-white"
            />
            <input
              required
              placeholder="Phone"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold text-white"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold text-white"
            />
          </div>
          <div className="space-y-4">
            <select
              value={formData.service}
              onChange={e => setFormData({...formData, service: e.target.value})}
              className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold text-white"
            >
              <option>Wedding Photography</option>
              <option>Pre-Wedding Shoot</option>
              <option>Birthday & Event</option>
              <option>Portrait Shoot</option>
              <option>Video Shooting</option>
            </select>
            <div className="flex gap-4">
              <input
                required
                type="date"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-gold text-white [color-scheme:dark]"
              />
              <input
                required
                type="time"
                value={formData.time}
                onChange={e => setFormData({...formData, time: e.target.value})}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-gold text-white [color-scheme:dark]"
              />
            </div>
            <input
              required
              placeholder="Location"
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold text-white"
            />
          </div>
          <div className="md:col-span-2 mt-4">
            <button
              disabled={loading}
              className="w-full bg-gold text-black font-bold uppercase tracking-widest py-5 rounded-xl hover:bg-gold-light disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
