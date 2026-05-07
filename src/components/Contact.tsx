import { motion } from 'motion/react';
import { Phone, Mail, Instagram, MapPin, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-black px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="text-gold uppercase tracking-[0.4em] text-sm mb-4">Connect</h4>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Get in <span className="italic text-gold">Touch</span></h2>
            <p className="text-gray-400 mb-12 text-lg">
              Ready to create something beautiful? Visit our studio or reach out to us directly. We're here to bring your vision to life.
            </p>

            <div className="space-y-8">
              <a 
                href="https://maps.app.goo.gl/YourGoogleMapLink" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-6 group"
              >
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                  <MapPin className="text-gold w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-serif mb-1 uppercase tracking-wider">Studio Location</h4>
                  <p className="text-gray-400">B-33, Jagat Puri, Delhi - 110051, India</p>
                </div>
              </a>

              <a 
                href="tel:+919625670089" 
                className="flex items-start gap-6 group"
              >
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                  <Phone className="text-gold w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-serif mb-1 uppercase tracking-wider">Call / WhatsApp</h4>
                  <p className="text-gray-400">+91 9625670089</p>
                </div>
              </a>

              <a 
                href="mailto:altafkhan112004@gmail.com" 
                className="flex items-start gap-6 group"
              >
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                  <Mail className="text-gold w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-serif mb-1 uppercase tracking-wider">Email Us</h4>
                  <p className="text-gray-400">altafkhan112004@gmail.com</p>
                </div>
              </a>

              <a 
                href="https://instagram.com/its.altaf.i" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-gradient-to-tr from-purple-600 via-pink-600 to-orange-500 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform"
              >
                <Instagram size={18} />
                Follow on Instagram
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative"
          >
            {/* Google Map Placeholder - In real world, use a better embed but this looks premium */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14006.123456789012!2d77.2941234!3d28.6412345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb2e00000001%3A0x0!2sJagat%20Puri%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1234567890"
              className="w-full h-full border-0 grayscale invert contrast-[1.1]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <p className="text-gold text-xs uppercase tracking-widest font-bold">Visit Us</p>
              <p className="text-white text-sm">Mon - Sat: 10:00 AM - 08:00 PM</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
