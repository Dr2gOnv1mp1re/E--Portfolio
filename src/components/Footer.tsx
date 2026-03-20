import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 py-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <a href="/" className="text-2xl font-display font-bold tracking-tighter text-white mb-2 block">
            Harini<span className="text-indigo-500">.</span>
          </a>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Harini N S. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://github.com/Dr2gOnv1mp1re/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            <Github className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/posts/prathiksha-deena-k_artificialintelligence-organoidintelligence-ugcPost-7440757898911244288-3oe5?utm_source=share&utm_medium=member_android&rcm=ACoAAFLNryYBc5ycASd8wJv2CNJ284DSBUF6zak" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            <Linkedin className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="https://x.com/HariniNS16391" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            <Twitter className="w-5 h-5" />
            <span className="sr-only">Twitter</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
