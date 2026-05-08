import { motion } from 'motion/react';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-mono text-brand-accent tracking-[0.2em] uppercase mb-4 block">Get In Touch</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[0.9]">
              LET'S START <br /> A CONVERSATION.
            </h2>
            <p className="text-brand-secondary text-lg mb-12 max-w-md">
              Have a bold project in mind? We'd love to hear about it. Drop us a line and let's build something iconic together.
            </p>
          </motion.div>

          <div className="space-y-8">
            <div className="flex gap-6 items-center group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-accent group-hover:text-brand-accent transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono tracking-widest text-brand-secondary uppercase">Email Us</p>
                <p className="text-xl font-display">hello@novastudio.com</p>
              </div>
            </div>

            <div className="flex gap-6 items-center group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-accent group-hover:text-brand-accent transition-colors">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono tracking-widest text-brand-secondary uppercase">Call Us</p>
                <p className="text-xl font-display">+1 (555) 012-3456</p>
              </div>
            </div>

            <div className="flex gap-6 items-center group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-accent group-hover:text-brand-accent transition-colors">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono tracking-widest text-brand-secondary uppercase">Visit Us</p>
                <p className="text-xl font-display">7th Floor, Silicon Valley, CA</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="glass p-12 rounded-3xl"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-mono tracking-widest uppercase text-brand-secondary mb-2 block">Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 outline-none p-4 rounded-xl focus:border-brand-accent transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="text-[10px] font-mono tracking-widest uppercase text-brand-secondary mb-2 block">Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 outline-none p-4 rounded-xl focus:border-brand-accent transition-colors" placeholder="john@example.com" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-mono tracking-widest uppercase text-brand-secondary mb-2 block">Project Scope</label>
              <select className="w-full bg-white/5 border border-white/10 outline-none p-4 rounded-xl focus:border-brand-accent transition-colors">
                <option>Brand Identity</option>
                <option>Web Design</option>
                <option>App Development</option>
                <option>Motion Design</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono tracking-widest uppercase text-brand-secondary mb-2 block">Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 outline-none p-4 rounded-xl focus:border-brand-accent transition-colors" placeholder="Tell us about your project..."></textarea>
            </div>
            
            <button className="w-full group flex items-center justify-center gap-2 bg-white text-black py-5 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-brand-accent hover:text-white transition-all cursor-pointer">
              Send Proposal <ArrowUpRight size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
