import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-accent/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-8 text-[10px] font-bold tracking-[0.2em] uppercase bg-white/5 border border-white/10 rounded-full text-brand-secondary">
            Digital Experience Studio
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl mb-8 text-gradient font-bold leading-[0.9]">
            WE BUILD <br /> THE FUTURE<span className="text-brand-accent">.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-brand-secondary mb-12 font-light leading-relaxed">
            Crafting immersive digital products and high-end brand identities for forward-thinking companies.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="group relative px-8 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 cursor-pointer">
            <span className="relative z-10 flex items-center gap-2">
              View Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button className="flex items-center gap-3 text-sm font-bold tracking-widest uppercase text-white/70 hover:text-white transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white transition-colors">
              <Play size={16} fill="white" />
            </div>
            Play Showreel
          </button>
        </motion.div>
      </div>

      {/* Stats/Ticker Area */}
      <div className="absolute bottom-12 left-0 right-0 border-y border-white/5 py-8 mask-fade-bottom">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center opacity-30 text-[10px] font-mono tracking-[0.3em] uppercase overflow-hidden whitespace-nowrap">
          <div className="flex gap-20 animate-marquee">
            <span>Development • Design • Branding • Strategy • Motion • 3D Work</span>
            <span>Development • Design • Branding • Strategy • Motion • 3D Work</span>
          </div>
        </div>
      </div>
    </section>
  );
}
