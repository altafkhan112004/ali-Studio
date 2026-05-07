import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000', // Wedding
    title: 'Capturing Your Precious Moments',
    subtitle: 'Exquisite Wedding Photography'
  },
  {
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=2000', // Studio
    title: 'Elegance in Every Frame',
    subtitle: 'Professional Studio Portraits'
  },
  {
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=2000', // Event
    title: 'Celebrating Life Together',
    subtitle: 'Vibrant Event Coverage'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[600px] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={slides[currentSlide].image}
            alt="Hero Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="cinematic-overlay" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
        <motion.p
          key={`sub-${currentSlide}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-gold font-serif italic text-xl md:text-2xl mb-4"
        >
          {slides[currentSlide].subtitle}
        </motion.p>
        
        <motion.h1
          key={`title-${currentSlide}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-white text-5xl md:text-7xl lg:text-8xl font-serif max-w-4xl tracking-tighter leading-tight"
        >
          Ali Studio – <span className="italic">Capturing</span> Your Precious Moments
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-6 mt-12"
        >
          <a
            href="#booking"
            className="px-10 py-4 bg-gold text-black font-bold uppercase tracking-widest hover:bg-gold-light transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            Book Now
          </a>
          <a
            href="#gallery"
            className="px-10 py-4 border border-white/30 text-white font-bold uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-sm"
          >
            View Gallery
          </a>
        </motion.div>
      </div>

      {/* Slide Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              currentSlide === i ? "w-10 bg-gold" : "bg-white/30"
            )}
          />
        ))}
      </div>

      <motion.div 
        className="absolute bottom-10 right-10 hidden md:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <p className="text-white/30 text-xs uppercase tracking-[0.5em] rotate-90 origin-right">
          Scroll
        </p>
      </motion.div>
    </section>
  );
}
