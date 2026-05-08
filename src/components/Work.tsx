import { motion } from 'motion/react';

const projects = [
  {
    title: 'AURA PLATFORM',
    category: 'SaaS / AI',
    image: 'https://picsum.photos/seed/aura/800/600',
    size: 'col-span-1 md:col-span-2'
  },
  {
    title: 'ZENITH LABS',
    category: 'Architecture',
    image: 'https://picsum.photos/seed/zenith/800/600',
    size: 'col-span-1'
  },
  {
    title: 'NEON WAVE',
    category: 'Lifestyle',
    image: 'https://picsum.photos/seed/wave/800/600',
    size: 'col-span-1'
  },
  {
    title: 'KINETIC STUDIO',
    category: 'Motion Design',
    image: 'https://picsum.photos/seed/kinetic/800/600',
    size: 'col-span-1 md:col-span-2'
  }
];

export default function Work() {
  return (
    <section id="work" className="py-32 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <span className="text-xs font-mono text-brand-accent tracking-[0.2em] uppercase mb-4 block">Selected Projects</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">CASE STUDIES.</h2>
          </motion.div>
          <motion.button 
             whileHover={{ scale: 1.05 }}
             className="text-xs font-bold tracking-widest uppercase border-b border-white/20 pb-2 mt-8 md:mt-2"
          >
            View All Work
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${p.size} group relative h-[500px] overflow-hidden rounded-2xl cursor-pointer`}
            >
              <img 
                src={p.image} 
                alt={p.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-accent mb-2 translate-y-4 group-hover:translate-y-0 transition-transform opacity-0 group-hover:opacity-100 duration-500">
                  {p.category}
                </span>
                <h3 className="text-3xl font-display font-medium tracking-tight">
                  {p.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
