import { motion } from 'motion/react';
import { Layout, Radio, Zap, Layers } from 'lucide-react';

const services = [
  {
    icon: Zap,
    title: 'Brand Identity',
    desc: 'Creating visual languages that resonate and endure in the digital age.',
    tag: '01'
  },
  {
    icon: Layout,
    title: 'UI/UX Design',
    desc: 'User-centric interfaces balanced with experimental aesthetics.',
    tag: '02'
  },
  {
    icon: Radio,
    title: 'Live Experiences',
    desc: 'Connecting brands with audiences through real-time technology.',
    tag: '03'
  },
  {
    icon: Layers,
    title: 'Development',
    desc: 'Scalable full-stack solutions built with modern architecture.',
    tag: '04'
  }
];

export default function Services() {
  return (
    <section id="expertise" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20 lg:mb-32">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-mono text-brand-accent tracking-[0.2em] uppercase mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            SOLVING COMPLEX <br /> PROBLEMS WITH <br /> SIMPLE BEAUTY.
          </h2>
        </motion.div>
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="flex items-end"
        >
          <p className="text-lg text-brand-secondary leading-relaxed max-w-md">
            We are a small team with big capabilities. We don't just build websites; we design ecosystems that drive growth and emotion.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-1 px-1 bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-brand-bg p-12 hover:bg-white/[0.02] transition-colors relative h-[320px] flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <div className="p-3 bg-white/5 rounded-xl text-brand-accent group-hover:scale-110 transition-transform">
                <s.icon size={24} />
              </div>
              <span className="font-mono text-xs text-white/20">{s.tag}</span>
            </div>
            
            <div>
              <h3 className="text-2xl font-display font-medium mb-3 group-hover:text-brand-accent transition-colors">
                {s.title}
              </h3>
              <p className="text-brand-secondary text-sm leading-relaxed max-w-xs">
                {s.desc}
              </p>
            </div>
            
            <div className="absolute bottom-0 right-0 p-8 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">
              <Zap size={20} className="text-brand-accent" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
