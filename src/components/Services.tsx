import { motion } from 'motion/react';
import { Camera, Video, Image, PlaySquare, Heart, CreditCard } from 'lucide-react';
import { cn } from '../lib/utils';

const services = [
  {
    icon: Heart,
    title: 'Wedding Photography',
    description: 'Capturing the grand narrative of your special day with elegance and soul.',
    image: 'https://images.unsplash.com/photo-1519225495806-e75f7375a911?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: Camera,
    title: 'Pre-Wedding Shoot',
    description: 'Cinematic storytelling of your love in hand-picked scenic locations.',
    image: 'https://images.unsplash.com/photo-1544333323-5374ac439263?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: Star,
    title: 'Birthday & Event Shoot',
    description: 'Dynamic coverage of your celebrations, preserving all the fun and energy.',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800'
  } as any, // Star is not in lucide-react? Wait, it is.
  {
    icon: CreditCard,
    title: 'Passport Photos',
    description: 'Instant, professional quality passport and visa photos with perfect lighting.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad8d91b1e43?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: Video,
    title: 'Video Shooting',
    description: 'Cinematic filmmaking and high-definition video coverage for every occasion.',
    image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: Image,
    title: 'Photo Editing',
    description: 'Expert digital retouching and enhancements to make your memories flawless.',
    image: 'https://images.unsplash.com/photo-1546776230-bb862938daad?auto=format&fit=crop&q=80&w=800'
  }
];

// Star import was broken above
import { Star } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-950 px-6">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h4 className="text-gold uppercase tracking-[0.4em] text-sm mb-4">What We Do</h4>
          <h2 className="text-4xl md:text-5xl font-serif">Tailored <span className="italic text-gold">Services</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative overflow-hidden glass-card rounded-2xl h-[400px] cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {/* Background Image */}
              <div className="absolute inset-0 scale-110 group-hover:scale-125 transition-transform duration-700">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover opacity-30 group-hover:opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-black/60 to-transparent">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-gold group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-2xl font-serif text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {service.description}
                </p>
                <div className="mt-6 w-0 group-hover:w-full h-0.5 bg-gold transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
