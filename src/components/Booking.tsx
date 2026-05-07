import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import AuthModal from './AuthModal';

export default function Booking() {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Wedding Photography',
    date: '',
    time: '',
    location: ''
  });

  // Pre-fill user data when logged in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.displayName || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setAuthModalOpen(true);
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to Firestore
      const bookingData = {
        userId: user.uid,
        ...formData,
        status: 'pending',
        createdAt: serverTimestamp()
      };

      const path = 'bookings';
      await addDoc(collection(db, path), bookingData).catch(err => {
        handleFirestoreError(err, OperationType.WRITE, path);
      });

      setIsSuccess(true);
      
      // WhatsApp Integration
      const message = `*New Booking Request - Ali Studio*%0A%0A` +
        `*Name:* ${formData.name}%0A` +
        `*Phone:* ${formData.phone}%0A` +
        `*Service:* ${formData.service}%0A` +
        `*Date:* ${formData.date}%0A` +
        `*Time:* ${formData.time}%0A` +
        `*Location:* ${formData.location}`;
      
      const whatsappUrl = `https://wa.me/919625670089?text=${message}`;
      window.open(whatsappUrl, '_blank');

      // Reset success after 10 seconds
      setTimeout(() => setIsSuccess(false), 10000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="booking" className="py-24 bg-zinc-950 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full -ml-64 -mb-64" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h4 className="text-gold uppercase tracking-[0.4em] text-sm mb-4">Reservations</h4>
          <h2 className="text-4xl md:text-5xl font-serif">Secure Your <span className="italic text-gold">Date</span></h2>
        </motion.div>

        {!user ? (
          <motion.div
            className="glass-card rounded-3xl p-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="text-gold w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif mb-4">Exclusive Access</h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Please sign in or create an account to view our availability and book your personalized session.
            </p>
            <button
              onClick={() => setAuthModalOpen(true)}
              className="px-10 py-4 bg-gold text-black font-bold uppercase tracking-widest hover:bg-gold-light transition-all shadow-[0_4px_20px_rgba(212,175,55,0.2)]"
            >
              Sign In to Book
            </button>
          </motion.div>
        ) : (
          <motion.div
            className="glass-card rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            {isSuccess ? (
              <motion.div 
                className="flex flex-col items-center justify-center py-12 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle2 className="w-24 h-24 text-gold mb-6" />
                <h3 className="text-3xl font-serif mb-4">Request Received!</h3>
                <p className="text-gray-400 mb-8 max-w-md">
                  Your booking details have been saved and sent to our team via WhatsApp. We'll contact you shortly!
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="text-gold uppercase tracking-widest text-sm font-bold border-b border-gold pb-1"
                >
                  Book Another Session
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6 md:col-span-1">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                    <input
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Phone Number</label>
                    <input
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-white disabled:opacity-50"
                      disabled
                    />
                  </div>
                </div>

                <div className="space-y-6 md:col-span-1">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Service Type</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-white appearance-none"
                    >
                      <option>Wedding Photography</option>
                      <option>Pre-Wedding Shoot</option>
                      <option>Birthday & Event</option>
                      <option>Portrait Shoot</option>
                      <option>Video Shooting</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Date</label>
                      <input
                        required
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 focus:outline-none focus:border-gold transition-colors text-white [color-scheme:dark]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Time</label>
                      <input
                        required
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 focus:outline-none focus:border-gold transition-colors text-white [color-scheme:dark]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Location</label>
                    <input
                      required
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Shoot location"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-white"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 pt-6">
                  <button
                    disabled={isSubmitting}
                    className="w-full bg-gold text-black font-bold uppercase tracking-[0.2em] py-5 rounded-xl hover:bg-gold-light transition-all flex items-center justify-center gap-3 disabled:opacity-50 group shadow-[0_4px_20px_rgba(212,175,55,0.2)]"
                  >
                    {isSubmitting ? 'Processing...' : (
                      <>
                        Confirm Booking
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        )}
      </div>

      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
      />
    </section>
  );
}
