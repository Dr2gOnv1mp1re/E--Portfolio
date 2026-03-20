import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '/#about' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Experience', href: '/#experience' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="/" className="text-2xl font-display font-bold tracking-tighter text-neutral-900">
          Harini<span className="text-indigo-600">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 ml-4 border-l border-neutral-200 pl-4">
            <a href="https://github.com/Dr2gOnv1mp1re/" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-neutral-900 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/posts/prathiksha-deena-k_artificialintelligence-organoidintelligence-ugcPost-7440757898911244288-3oe5?utm_source=share&utm_medium=member_android&rcm=ACoAAFLNryYBc5ycASd8wJv2CNJ284DSBUF6zak" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-neutral-900 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-neutral-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-neutral-800 hover:text-indigo-600"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-neutral-100">
              <a href="https://github.com/Dr2gOnv1mp1re/" target="_blank" rel="noreferrer" className="text-neutral-600">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/posts/prathiksha-deena-k_artificialintelligence-organoidintelligence-ugcPost-7440757898911244288-3oe5?utm_source=share&utm_medium=member_android&rcm=ACoAAFLNryYBc5ycASd8wJv2CNJ284DSBUF6zak" target="_blank" rel="noreferrer" className="text-neutral-600">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:nsharini2006@gmail.com" className="text-neutral-600">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
