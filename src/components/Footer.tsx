import { Instagram, Twitter, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-20 mb-20">
          <div className="max-w-sm">
            <h2 className="text-3xl font-display font-bold mb-6">NOVA.</h2>
            <p className="text-brand-secondary text-sm leading-relaxed mb-6">
              Pushing boundaries of digital craft since 2024. We are a collective of thinkers and makers dedicated to building the next generation of web products.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-secondary hover:text-white hover:border-white transition-all cursor-pointer">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-20">
            <div>
              <p className="text-[10px] font-mono tracking-widest text-brand-accent uppercase mb-6">Links</p>
              <ul className="space-y-4 text-sm font-medium text-brand-secondary">
                {['Work', 'Expertise', 'About', 'Contact'].map(item => (
                  <li key={item}><a href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest text-brand-accent uppercase mb-6">Social</p>
              <ul className="space-y-4 text-sm font-medium text-brand-secondary">
                {['Dribbble', 'Behance', 'Twitter', 'LinkedIn'].map(item => (
                  <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div className="hidden sm:block">
              <p className="text-[10px] font-mono tracking-widest text-brand-accent uppercase mb-6">Legal</p>
              <ul className="space-y-4 text-sm font-medium text-brand-secondary">
                {['Privacy', 'Terms', 'Cookies'].map(item => (
                  <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/5 opacity-50 text-[10px] font-mono tracking-[0.2em] uppercase">
          <p>© 2024 NOVA STUDIO. ALL RIGHTS RESERVED.</p>
          <button 
            onClick={scrollToTop} 
            className="flex items-center gap-2 mt-4 sm:mt-0 hover:text-white transition-colors cursor-pointer"
          >
            Back to Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
