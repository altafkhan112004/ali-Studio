import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Preloader from './components/Preloader';
import AdminPortal from './components/AdminPortal';

function AppContent() {
  const [appLoading, setAppLoading] = useState(true);
  const [view, setView] = useState<'main' | 'admin'>('main');
  const { loading: authLoading, isAdmin } = useAuth();

  useEffect(() => {
    const handleViewChange = (e: any) => {
      setView(e.detail);
      window.scrollTo(0, 0);
    };

    window.addEventListener('changeView' as any, handleViewChange);
    return () => window.removeEventListener('changeView' as any, handleViewChange);
  }, []);

  useEffect(() => {
    // If user is not admin and was in admin view, switch back
    if (!isAdmin && view === 'admin') setView('main');
  }, [isAdmin, view]);

  useEffect(() => {
    // Wait for auth to initialize and simulated preloader
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const showPreloader = appLoading || authLoading;

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans">
      <AnimatePresence>
        {showPreloader && <Preloader />}
      </AnimatePresence>

      {!showPreloader && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          {view === 'admin' ? (
            <AdminPortal />
          ) : (
            <>
              <main>
                <Hero />
                <About />
                <Services />
                <Gallery />
                <Booking />
                <Contact />
              </main>
              <Footer />
            </>
          )}
          <FloatingWhatsApp />
        </motion.div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
