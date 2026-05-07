import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search } from 'lucide-react';
import { cn } from '../lib/utils';

const categories = ['All', 'Wedding', 'Portrait', 'Event', 'Creative'];

const galleryItems = [
  { id: 1, category: 'Wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800' },
  { id: 2, category: 'Portrait', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800' },
  { id: 3, category: 'Event', image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800' },
  { id: 4, category: 'Creative', image: 'https://images.unsplash.com/photo-1544333323-5374ac439263?auto=format&fit=crop&q=80&w=800' },
  { id: 5, category: 'Wedding', image: 'https://images.unsplash.com/photo-1519225495806-e75f7375a911?auto=format&fit=crop&q=80&w=800' },
  { id: 6, category: 'Portrait', image: 'https://images.unsplash.com/photo-1506794778202-cad8d91b1e43?auto=format&fit=crop&q=80&w=800' },
  { id: 7, category: 'Event', image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800' },
  { id: 8, category: 'Creative', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-black px-6">
      <div className="container mx-auto">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 text-center md:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div>
            <h4 className="text-gold uppercase tracking-[0.4em] text-sm mb-4">Portfolio</h4>
            <h2 className="text-4xl md:text-5xl font-serif">Visual <span className="italic text-gold">Masterpieces</span></h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 text-xs uppercase tracking-widest transition-all duration-300 border",
                  activeCategory === cat 
                    ? "bg-gold border-gold text-black font-bold" 
                    : "border-white/10 text-gray-400 hover:border-white/30"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-square overflow-hidden rounded-lg cursor-zoom-in"
                onClick={() => setSelectedImage(item.image)}
              >
                <img 
                  src={item.image} 
                  alt={`Gallery ${item.id}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Search className="text-gold mx-auto mb-2" />
                    <p className="text-white text-xs uppercase tracking-widest">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white hover:text-gold transition-colors">
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              className="max-w-full max-h-full object-contain shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
