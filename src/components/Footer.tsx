import { motion } from 'motion/react';
import { Instagram, Camera } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/5 py-16 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center">
          <motion.div 
            className="flex items-center gap-2 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <Camera className="w-8 h-8 text-gold" />
            <span className="font-serif text-3xl tracking-tighter text-white">
              Ali <span className="text-gold italic">Studio</span>
            </span>
          </motion.div>

          <p className="text-gray-500 max-w-md mb-12 leading-relaxed">
            Preserving life's most beautiful chapters through the lens of artistry and professional excellence.
          </p>

          <div className="flex gap-8 mb-12">
            {[
              { icon: Instagram, href: 'https://instagram.com/its.altaf.i' }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>

          <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-4xl text-xs uppercase tracking-widest text-gray-600 gap-4">
            <p>© {currentYear} Ali Studio. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            </div>
            <p className="text-gold font-bold">Made with Excellence</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
