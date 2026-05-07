import { motion } from 'motion/react';
import { Camera } from 'lucide-react';

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        <Camera className="w-16 h-16 text-gold" />
      </motion.div>
      <motion.div 
        className="mt-6 overflow-hidden"
        initial={{ width: 0 }}
        animate={{ width: "200px" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        <div className="h-0.5 bg-gold w-full" />
      </motion.div>
      <motion.p
        className="mt-4 font-serif text-gold tracking-[0.2em] uppercase text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Ali Studio
      </motion.p>
    </motion.div>
  );
}
