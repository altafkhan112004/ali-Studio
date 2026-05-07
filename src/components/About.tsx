import { motion } from 'motion/react';
import { Camera, Heart, Star, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border-8 border-white/5 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200" 
                alt="Photographer at work" 
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 border-t-2 border-l-2 border-gold/30 rounded-tl-3xl -z-0" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b-2 border-r-2 border-gold/30 rounded-br-3xl -z-0" />
          </motion.div>

          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h4 className="text-gold uppercase tracking-[0.4em] text-sm mb-4">Our Story</h4>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              Crafting <span className="text-gold italic">Visual</span> Poetry Since 2004
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              At Ali Studio, we believe every moment has a heartbeat. Located in the heart of Jagat Puri, Delhi, we've dedicated over two decades to freezing time and preserving the raw emotions of your most significant life events.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Our professional team blends artistic vision with technical precision to deliver storytelling that transcends the ordinary. Whether it's the nervous smile of a bride, the laughter of a birthday, or the cinematic allure of a pre-wedding shoot, we capture excellence.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-white/10">
              <div className="flex flex-col gap-2">
                <span className="text-4xl font-serif text-white">20+</span>
                <span className="text-gold uppercase tracking-widest text-xs">Years Experience</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-4xl font-serif text-white">1000+</span>
                <span className="text-gold uppercase tracking-widest text-xs">Stories Told</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
